import { test, expect } from '@playwright/test'
import { RequestHandler } from '../../utils/RequestHandler'
import { getRegisterUserData, getLoginUserData, getProduct } from '../../utils/getUserData'
import fs from 'fs'


let baseURL = 'https://api.practicesoftwaretesting.com/'

test.only('Validate cart Sync - Hybrid', async ({ request, page }) => {
  const req = new RequestHandler(request, baseURL)
  const response = await req
    .path('users/register')
    .headers({})
    .body(getRegisterUserData())
    .postRequest()

  const registerJsonResponse = await response.json()
  expect(response.status()).toEqual(201)
  expect(registerJsonResponse.first_name).toEqual('Maya')

  // login Request
  const loginResponse = await req
    .path('users/login')
    .body(getLoginUserData())
    .postRequest()

  const token = (await loginResponse.json()).access_token
  fs.writeFileSync(
    './data/auth-token.json',
    JSON.stringify({ token: `${token}` }),
  )

  // Ui

  //to retrieve cart id (unique cart id)
  const config = JSON.parse(fs.readFileSync('./data/auth-token.json', 'utf-8'))
  const access_token = `${config.token}`

  // 1. Create cart
  const cartIDResponse = await req
    .path('carts')
    .headers({ Authorization: access_token })
    .postRequest()

  const cartIDText = await cartIDResponse.text()
  console.log('POST /carts status:', cartIDResponse.status(), cartIDText)
  if (!cartIDResponse.ok()) {
    throw new Error(
      `Failed to create cart: ${cartIDResponse.status()} ${cartIDText}`,
    )
  }

  const cartIDJsonResponse = JSON.parse(cartIDText)
  const cartId = cartIDJsonResponse.id

  await page.goto('http://practicesoftwaretesting.com/checkout')

  await page.evaluate(
    ([myToken, myCartID]) => {
      window.localStorage.setItem('auth-token', myToken)
      window.sessionStorage.setItem('cart_id', myCartID)
      window.sessionStorage.setItem('cart_quantity', '1')
    },
    [access_token, cartId],
  )


  // 2. Add product to cart
  const addToCartApiResponse = await req
    .path(`carts/${cartId}`)
    .headers({ Authorization: access_token })
    .body(getProduct())
    .postRequest()

  const addToCartText = await addToCartApiResponse.text()
  console.log(
    'POST /carts/:id status:',
    addToCartApiResponse.status(),
    addToCartText,
  )
  await page.reload()

  const itemName = await page.locator("//span[@data-test='product-title']").textContent()
  const itemQuantity = await page.locator("//input[@data-test='product-quantity']").inputValue()
  const cartQuantity = await page.locator("//span[@data-test='cart-quantity']").textContent()

  expect(itemName).toContain('Pliers')
  expect(cartQuantity).toEqual('1')
  expect(itemQuantity).toEqual('1')
  await page.close()

  console.log(itemName)
})

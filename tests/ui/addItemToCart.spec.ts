import { test, expect } from '@playwright/test'

test.describe.serial('Purchase a product', () => {

 test('Add items to cart', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/')
  await page.locator('[data-test="nav-sign-in"]').click()
  await page.locator('[data-test="email"]').fill('admin@practicesoftwaretesting.com')
  await page.locator('[data-test="password"]').click()
  await page.locator('[data-test="password"]').fill('welcome01')
  await page.locator('[data-test="login-submit"]').click()
  await expect(page).toHaveURL(/\/admin\/dashboard$/)

  await page.locator('[data-test="nav-home"]').click()
  await page.locator('[data-test="search-query"]').fill('hammer')
  const itemToSelect = page.getByRole('heading', { name: 'Claw Hammer with Shock Reduction Grip' })
  await expect(itemToSelect).toBeVisible()
  const itemName = await itemToSelect.innerText()
  expect(itemName).toContain('Hammer')
  await itemToSelect.locator('xpath=../..').click()

  const productName = page.locator('[data-test="product-name"]')
  await expect(productName).toBeVisible()
  const selectedProductName = await productName.innerText()
  expect(selectedProductName).toBe(itemName)
  await page.locator('[data-test="add-to-cart"]').click()
  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.')

  await page.locator('[data-test="nav-cart"]').click()
  const cartProductName = page.locator('[data-test="product-title"]')
  await expect(cartProductName).toHaveText(selectedProductName)
  await page.locator('[data-test="proceed-1"]').click();
  await expect(page.locator('p:has-text("you are already logged in. You can proceed to checkout.")')).toBeVisible()
  await page.locator('[data-test="proceed-2"]').click()
  const country = page.locator('[data-test="country"]')
  await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible()
  await expect(country.locator('option[value="AU"]')).toBeAttached({timeout: 15000})
  await country.selectOption('AU')
  await expect(country).toHaveValue('AU')
  await page.locator('[data-test="postal_code"]').fill('2185')
  await page.locator('[data-test="house_number"]').fill('85')

  await expect(page.locator('[data-test="street"]')).not.toBeEmpty()
  await expect(page.locator('[data-test="city"]')).not.toBeEmpty()
  await expect(page.locator('[data-test="state"]')).not.toBeEmpty()
  await page.locator('[data-test="proceed-3"]').click()


  await expect(page.getByRole('heading')).toContainText('Payment')
  await page.locator('[data-test="payment-method"]').selectOption('credit-card')

  await page.locator('[data-test="credit_card_number"]').fill('1414-1414-1414-1512')
  await page.locator('[data-test="expiration_date"]').fill('01/2029')
  await page.locator('[data-test="cvv"]').fill('852')
  await page.locator('[data-test="card_holder_name"]').fill('Test name')
  await page.locator('[data-test="finish"]').click()
  await expect(page.locator('[data-test="payment-success-message"]')).toContainText('Payment was successful')

  await expect(page.locator('#order-confirmation')).toContainText('Thanks for your order!')

  const confirmationText = await page.locator('#order-confirmation').innerText()
  expect(confirmationText).toMatch(/INV-\d+/)

 })

 
})




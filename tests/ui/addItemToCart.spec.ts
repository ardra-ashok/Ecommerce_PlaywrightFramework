import { test, expect } from '@playwright/test'

test.describe.serial.only('Purchase a product', () => {

 test.only('Add items to cart', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/')
  await page.locator('[data-test="nav-sign-in"]').click()
  await page.locator('[data-test="email"]').fill('admin@practicesoftwaretesting.com')
  await page.locator('[data-test="password"]').click()
  await page.locator('[data-test="password"]').fill('welcome01')
  await page.locator('[data-test="login-submit"]').click()
  await page.waitForURL('https://practicesoftwaretesting.com/admin/dashboard')

  const access_token = await page.evaluate(() => {
    return localStorage.getItem('auth-token')
  })
  await page.locator('[data-test="nav-home"]').click()
  await page.locator('[data-test="search-query"]').fill('hammer')
  const itemToSelect = await page.locator('//h5[contains(text(), "Claw Hammer with Shock Reduction Grip")]').textContent()
  expect(itemToSelect).toContain('Hammer');
  await page.locator('//h5[contains(text(), "Claw Hammer with Shock Reduction Grip")]/parent::div/parent::a').click();
 
  const productName = await page.locator('[data-test="product-name"]').textContent();
  expect(productName).toBe(itemToSelect);
  await page.locator('[data-test="add-to-cart"]').click();
  const alertText = await page.getByRole('alert', { name: 'Product added to shopping' }).textContent();
  await page.getByRole('alert').waitFor({ state: 'hidden' })
  expect(alertText.trim()).toEqual('Product added to shopping cart.');


  await page.evaluate((token) => {
    localStorage.setItem('auth-token', token)
  }, access_token)
  await page.locator('[data-test="nav-cart"]').click()
  const cartProductName = await page.locator('[data-test="product-title"]').textContent();
  expect(cartProductName.trim()).toBe(productName.trim());
  await page.locator('[data-test="proceed-1"]').click();
  await page.locator('p:has-text("you are already logged in. You can proceed to checkout.")').isVisible()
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

  await page.locator('[data-test="payment-method"]').selectOption('credit-card')
  await page.locator('[data-test="credit_card_number"]').fill('1414-1414-1414-1512')
  await page.locator('[data-test="expiration_date"]').fill('01/2029')
  await page.locator('[data-test="cvv"]').fill('852')
  await page.locator('[data-test="card_holder_name"]').fill('Test name')
  const finishButton = page.locator('[data-test="finish"]')
  await finishButton.click()
  await expect(page.locator('[data-test="payment-success-message"]')).toContainText('Payment was successful')
  await finishButton.click()

  await expect(page.locator('#order-confirmation')).toContainText('Thanks for your order!')

  const confirmationText = await page.locator('#order-confirmation').textContent();
  const orderId: string = confirmationText.match(/INV-\d+/)?.[0];

  console.log(orderId)

 })

 
})




import { test, expect } from '@playwright/test'
import * as fs from 'fs'

test('test', async ({ page }) => {
 await page.goto('https://practicesoftwaretesting.com/')
  const config = JSON.parse(fs.readFileSync('./data/auth-token.json', 'utf-8'));
 const access_token = `${config.token}`;
 await page.evaluate((token) => {
   localStorage.setItem('auth-token', token)
 }, access_token)
 await page.goto('https://practicesoftwaretesting.com/account')
 expect(await page.locator('[data-test="page-title"]').textContent()).toEqual('My account')
})

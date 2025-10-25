const { test, expect } = require('@playwright/test');

test('login, add iPhone X to cart and checkout', async ({ page }) => {
  // Go to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill credentials and login
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');

  // Click sign in - the form uses a button with id "signInBtn"
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'load' }),
    page.click('#signInBtn')
  ]);

  // Now on shop page - wait for products to load
  await page.waitForSelector('.card');

  // Find product card with text 'iphone X' and click Add
  const products = await page.$$('.card');
  let found = false;
  for (const product of products) {
    const title = await product.$eval('.card-title a', el => el.textContent.trim().toLowerCase());
    if (title.includes('iphone x') || title.includes('iphone')) {
      // click Add to cart button within this product
      const addBtn = await product.$('button');
      await addBtn.click();
      found = true;
      break;
    }
  }

  expect(found).toBeTruthy();

  // Go to cart
  await page.click('a[class*="nav-link"]:has-text("Checkout")');

  // Wait for checkout table
  await page.waitForSelector('tr');

  // Assert product is present in cart table - product name is in the first cell
  let productNames = await page.$$eval('tr td:nth-child(1) h4', els => els.map(e => e.textContent.trim().toLowerCase()));
  if (!productNames.length) {
    // fallback: read the whole first cell text if there isn't an h4
    productNames = await page.$$eval('tr td:nth-child(1)', els => els.map(e => e.textContent.trim().toLowerCase()));
  }
  const hasIphone = productNames.some(n => n.includes('iphone'));
  expect(hasIphone).toBeTruthy();
});

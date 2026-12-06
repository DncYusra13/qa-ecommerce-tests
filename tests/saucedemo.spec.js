import { test, expect } from '@playwright/test';

test('Başarılı giriş sonrası ürünler sayfası açılmalı', async ({ page }) => {
  // 1. Hazırlık: Siteye git
  await page.goto('https://www.saucedemo.com/');

  // 2. Aksiyon: Kullanıcı adı ve şifreyi yaz, giriş butonuna bas
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Doğrulama: Ürünler (Products) başlığının göründüğünü kontrol et
  await expect(page.getByText('Products')).toBeVisible();
});
test('Kilitli kullanıcı giriş yapamamalı ve hata mesajı görmeli', async ({ page }) => {
  // 1. Hazırlık: Siteye git
  await page.goto('https://www.saucedemo.com/');

  // 2. Aksiyon: Kilitli kullanıcı bilgilerini gir ve girişe bas
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Doğrulama: Kırmızı hata uyarısının göründüğünü kontrol et
  await expect(page.getByText(/locked out/i)).toBeVisible();
});
test('Kullanıcı ürün seçip siparişi başarıyla tamamlayabilmeli', async ({ page }) => {
  // 1. Hazırlık: Siteye git ve giriş yap
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Aksiyon: İlk ürünü sepete ekle ve sepete git
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  // 3. Aksiyon: Ödeme (Checkout) adımına geç ve bilgileri doldur
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Yusra');
  await page.getByPlaceholder('Last Name').fill('Dinc');
  await page.getByPlaceholder('Zip/Postal Code').fill('78000');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 4. Aksiyon ve Doğrulama: Siparişi bitir ve onay mesajını kontrol et
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

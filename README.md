# E-Ticaret Uçtan Uca (E2E) Test Otomasyonu

Bu proje, [SauceDemo](https://www.saucedemo.com/) demo e-ticaret uygulaması üzerinde **Playwright** ve **JavaScript** kullanılarak geliştirilmiş uçtan uca (E2E) test otomasyonu senaryolarını içerir.

## Test Senaryoları

| Test Adı | Tür | Açıklama |
| :--- | :--- | :--- |
| **Başarılı Giriş (Login)** | Pozitif | Geçerli kullanıcı bilgileri (`standard_user`) ile giriş yapıldığını ve ürünler sayfasının açıldığını doğrular. |
| **Kilitli Kullanıcı Kontrolü** | Negatif | Kilitli hesap (`locked_out_user`) ile giriş engellendiğini ve hata mesajının görüntülendiğini doğrular. |
| **E2E Sipariş Tamamlama** | Uçtan Uca | Giriş yapma, sepete ürün ekleme, teslimat bilgilerini doldurma ve sipariş onay mesajını doğrular. |

## Kurulum ve Çalıştırma

```bash
npm install
npx playwright install
npx playwright test
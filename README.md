[README.md](https://github.com/user-attachments/files/31413321/README.md)
# Dars yozib olish platformasi

Mentorlar uchun brauzer orqali video + ekran + audio yozib olish, avtomatik serverga saqlash va yuklab olish tizimi.

## Tarkibi

- `public/index.html` — mentor ochadigan sahifa (yozib olish interfeysi)
- `server.js` — server, yozuvlarni qabul qilib `recordings/` papkasiga saqlaydi
- `package.json` — kerakli kutubxonalar ro'yxati
- `recordings/` — barcha yozuvlar avtomatik shu yerga tushadi (birinchi ishga tushirishda o'zi yaratiladi)

## O'rnatish (birinchi marta)

Kompyuteringizda [Node.js](https://nodejs.org) o'rnatilgan bo'lishi kerak (18-versiya yoki undan yuqori).

```bash
cd beeinfo-recording-platform
npm install
```

## Ishga tushirish

```bash
npm start
```

Terminalda quyidagicha xabar chiqadi:

```
Server ishga tushdi: http://localhost:3000
Yozuvlar shu papkaga saqlanadi: .../recordings
```

Endi brauzerda `http://localhost:3000` manzilini oching — mentor paneli ochiladi.

## Tashqi serverga joylash (production)

Boshqa kompyuterlar/operatorlar ham foydalanishi uchun, buni tashqi serverga (VPS, Render, Railway, yoki kompaniyangizning ichki serveriga) joylashtirish kerak:

1. Loyihaning barcha fayllarini serverga yuklang
2. Serverda `npm install` va `npm start` ni ishga tushiring (yoki `pm2` kabi vosita bilan doimiy ishlaydigan qilib sozlang)
3. Domenni yoki server IP-manzilini mentorlar bilan bo'lishing (masalan `http://192.168.1.50:3000` yoki `https://record.beeinfo.uz`)
4. **Muhim:** ekran yozib olish (`getDisplayMedia`) brauzer talabiga ko'ra faqat **HTTPS** yoki `localhost` orqali ishlaydi. Production serverga SSL sertifikat (masalan Let's Encrypt orqali bepul) o'rnatish shart.

## Qanday ishlaydi

1. Mentor ismi va dars nomini kiritadi
2. "Darsni boshlash" bosilganda brauzer ekran, kamera va mikrofonga ruxsat so'raydi
3. Ekran to'liq, kamera esa kichik oynacha (pastki o'ng burchakda) sifatida bitta videoga birlashtiriladi, audio ham mikrofon+tizim ovozidan birlashtiriladi
4. "Darsni tugatish" bosilganda yozuv avtomatik serverga yuklanadi va `recordings/` papkasiga saqlanadi
5. Sahifa pastida barcha yozuvlar ro'yxati chiqadi — istalgan birini bosib yuklab olish mumkin
6. Yozuv shuningdek darhol operator kompyuteriga ham yuklab olinishi mumkin ("Kompyuterga yuklab olish" tugmasi)

## Vaqt chegarasi

Yozib olish vaqti hech qanday tarzda cheklanmagan — brauzer xotirasi yetguncha davom etishi mumkin (odatda bir necha soatlik darslar uchun ham muammosiz ishlaydi).

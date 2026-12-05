# CENTER

เกมจำลองเส้นทางไอดอลเกาหลีแบบเล่นเป็นเทิร์นบนเว็บ (มือถือ / iPad / PC) สองภาษา อังกฤษ + ไทย
เริ่มเป็นเด็กฝึก เลือกกิจกรรมฤดูละ 2 อย่าง ไต่ 9 ขั้นใน 48 เทิร์น (12 ปี) มีคู่แข่ง 5 คน เหตุการณ์ 85 เรื่อง และฉากจบ 26 แบบ
ภาพประกอบและเพลงสร้างด้วย Gemini ([systems/art.md](systems/art.md) · [systems/audio.md](systems/audio.md)) ค่าย วง และตัวละครแต่งขึ้นทั้งหมด ไม่มีขั้นตอน build และไม่มี dependency

## เปิดเล่น
เว็บจริง: https://codewithcloude.github.io/center-idol/ (GitHub Pages จาก branch `main` อัปเดตเองทุกครั้งที่ push)

บนเครื่อง:
```
python -m http.server 8768
```
แล้วเปิด http://localhost:8768 (ต้องเปิดผ่านเซิร์ฟเวอร์ เพราะใช้ ES module)

## ตรวจก่อนจบงาน
| คำสั่ง | ตรวจอะไร |
|---|---|
| `node tools/check-i18n.mjs` | ข้อความสองภาษาครบทุกคีย์และตัวแปรตรงกัน |
| `node tools/sim.mjs 3000 smart` | สมดุล: สัดส่วนฉากจบจากการเล่นจำลอง (`random`, เติม `hard` ได้) |

## เอกสาร
เริ่มที่ [systems/INDEX.md](systems/INDEX.md)

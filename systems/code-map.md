# แผนที่โค้ด

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` · `css/style.css` | หน้าเดียว และหน้าตาทั้งหมด |
| `src/main.js` | หน้าจอ (แรก ตั้งค่า เกม สมุดฉากจบ) หน้าต่างเหตุการณ์ และการกด |
| `src/engine.js` | กติกา: `newGame` `doAction` `endTurn` `chooseEvent` `dismiss` รับ rng ได้ ไม่แตะหน้าจอ |
| `src/data/core.js` | ที่มา ขั้น รายได้ คู่แข่ง แผนร้าย ค่าคงที่ |
| `src/data/actions.js` | กิจกรรม 14 อย่าง (`can` เงื่อนไข · `run` ผล) |
| `src/data/events.js` | เหตุการณ์และรายชื่อฉากจบ |
| `src/i18n.js` · `src/lang/en.js` · `src/lang/th.js` | ข้อความ `t(key, params)` ค่าที่ขึ้นต้นด้วย `@` คือคีย์ที่แปลต่อ |
| `src/store.js` | เซฟในเบราว์เซอร์: `center.prefs` `center.save` `center.endings` |
| `tools/check-i18n.mjs` · `tools/sim.mjs` | ตรวจข้อความสองภาษา · จำลองสมดุล |

- state: `{ turn, ap, rank, stats, money, evidence, shield, song, rivals, flags, seen, log, pending, ending }`
- `pending` คือคิวหน้าต่าง: `intro` `rank` `contest` `event` `result` `ending`
- บันทึกเก็บเป็น `{ t, k, p }` (คีย์ข้อความ) จึงสลับภาษากลางเกมได้
- เพิ่มเหตุการณ์: เพิ่มแถวใน `events.js` แล้วเพิ่มคีย์ `ev.<id>.*` ทั้งสองภาษา

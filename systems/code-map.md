# แผนที่โค้ด

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` · `css/style.css` | หน้าเดียว และหน้าตาทั้งหมด |
| `src/main.js` | หน้าจอ (แรก ตั้งค่า เกม สมุดฉากจบ) หน้าต่างเหตุการณ์ และการกด |
| `src/engine.js` | กติกา: `newGame` `doAction` `endTurn` `chooseEvent` `dismiss` รับ rng ได้ ไม่แตะหน้าจอ |
| `src/data/core.js` | ที่มา ขั้น รายได้ คู่แข่ง แผนร้าย ค่าคงที่ |
| `src/data/actions.js` | กิจกรรม 18 อย่าง (`can` เงื่อนไข · `run` ผล) · `ACTION_GROUPS` กลุ่มที่แสดงบนจอ (กิจกรรมใหม่ต้องใส่กลุ่ม) |
| `src/data/events.js` | เหตุการณ์พื้นฐาน ตัวประกอบชุดเหตุการณ์ (`build`) และรายชื่อฉากจบ |
| `src/data/talk.js` | การ์ดคำพูด: ใครพูดหลังกิจกรรมไหน บทพูดสองภาษา โอกาสผลยอดเยี่ยม |
| `src/data/packs/*.js` | ชุดเหตุการณ์ ชุดละ 17 เรื่อง ไทยกับอังกฤษอยู่คู่กันในแถวเดียว (`trainee` `rookie` `fame` `people`) |
| `src/i18n.js` · `src/lang/en.js` · `th.js` · `en-more.js` · `th-more.js` | ข้อความ `t(key, params)` ค่าที่ขึ้นต้นด้วย `@` คือคีย์ที่แปลต่อ |
| `src/store.js` | เซฟในเบราว์เซอร์: `center.prefs` `center.save` `center.endings` |
| `tools/art/prompts.mjs` · `gen.mjs` · `pack.py` | พรอมป์ภาพ · สั่ง Gemini · ย่อเป็น `assets/img/` ([art.md](art.md)) |
| `src/audio.js` | เล่นเพลงประกอบตามอารมณ์หน้าจอ ([audio.md](audio.md)) |
| `tools/audio/gen.mjs` · `pack.mjs` | สั่ง Gemini แต่งเพลง · ย่อเป็น `assets/audio/` |
| `tools/check-i18n.mjs` · `tools/sim.mjs` | ตรวจข้อความสองภาษา · จำลองสมดุล |

- state: `{ turn, ap, rank, stats, money, evidence, shield, song, rivals, flags, seen, log, pending, ending }`
- `pending` คือคิวหน้าต่าง: `intro` `talk` `rank` `contest` `event` `result` `ending`
- บันทึกเก็บเป็น `{ t, k, p }` (คีย์ข้อความ) จึงสลับภาษากลางเกมได้
- ภาพ: `art(id)` ใน `main.js` ชี้ `assets/img/<id>.jpg`
- เพิ่มเหตุการณ์: เพิ่มแถวในชุดใต้ `packs/` (`r` ช่วงขั้น · `t` ช่วงเทิร์น · `rival` ต้องยังอยู่ · `need` เงื่อนไขอื่น) แล้วเพิ่มพรอมป์ `ev-<id>` ใน `tools/art/prompts.mjs` ชุดใหม่ต้อง import ใน `events.js`
- เซฟรุ่น `v: 2` (เซฟรุ่นเก่าถูกทิ้ง)

# Tuvshin-Ochir — Portfolio

Next.js 16 · React 19 · Three.js (React Three Fiber + drei + postprocessing) · GSAP (ScrollTrigger, SplitText) · Lenis · Tailwind CSS 4.
Хоёр хэлтэй (EN / MN) — баруун дээд буланд сэлгэнэ, сонголт хадгалагдана.

## Ажиллуулах

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy — GitHub Pages

Сайт бүрэн static (`output: "export"` → `out/`). `main` руу push хийх бүрт
`.github/workflows/deploy.yml` build хийгээд **https://tuvshin-ochir.github.io** руу байршуулна.

- Open Graph зураг: `src/app/opengraph-image.png` (static файл — Pages өргөтгөлгүй файлыг зураг гэж танихгүй тул).
  Текстийг нь өөрчлөх бол зургийг шинэчилнэ (хуучин генератор: `~/Desktop/portfolio-backup-vertical/opengraph-image.generator.tsx`).
- Өөр домэйн дээр бол workflow дахь `NEXT_PUBLIC_SITE_URL`-г солино.

## Агуулга засах

**Бүх текст `src/data/content.ts` дотор** — `{ en, mn }` хэлбэрээр:

| Юу | Хаана |
| --- | --- |
| Нэр, имэйл, утас, GitHub | `profile` |
| Зураг нэмэх | `public/me.jpg` хийгээд `profile.photo = "/me.jpg"` |
| Туршлага | `experience` |
| Онцлох бүтээгдэхүүн (Ангараг) | `products` |
| Мэргэжлийн ажлууд (Бархасбадь) | `professional` |
| Ур чадвар, хэл, сонирхол | `skills`, `languages`, `interests` |

Төсөл бүрийн `cover` нь CSS-ээр зурсан "концепц mock" (chat, phone, map, dashboard, booking …),
`palette` нь түүний өнгө. Шинэ төрөл нэмэх бол `src/components/ui/Cover.tsx`.

## Концепц — Нараас Плутон хүртэл хажуу тийш аялал

Компьютер дээр хулганы дугуйг доош гүйлгэхэд хуудас **хажуу тийш** явж, Нараас Плутон хүртэл гараг бүр дээр нэг хэсгийг танилцуулна.
Утсан дээр (босоо дэлгэц) энгийн босоо хуудас болно — гараг бүр контентынхоо дээр.

| # | Гараг | Хэсэг | Файл |
| --- | --- | --- | --- |
| 00 | Нар | Нэр, танилцуулга | `stops/Sun.tsx` |
| 01 | Буд | Миний тухай, тоонууд | `stops/Mercury.tsx` |
| 02 | Сугар | Зарчим | `stops/Venus.tsx` |
| 03 | Дэлхий | Туршлага (хэвтээ timeline; Улаанбаатар дээр алтан тэмдэг) | `stops/Earth.tsx` |
| 04 | Ангараг | Бүтээгдэхүүн — 8 карт хажуу тийш үргэлжилнэ | `stops/Mars.tsx` |
| 05 | Бархасбадь | Мэргэжлийн ажлууд (аварга гараг) | `stops/Jupiter.tsx` |
| 06 | Санчир | Ур чадвар (цагираг + сүүдэр) | `stops/Saturn.tsx` |
| 07 | Тэнгэрийн ван | Дэлгэцнээс гадуур | `stops/Uranus.tsx` |
| 08 | Далайн ван | Нэр — алмаз бороо, Очир = алмаз | `stops/Neptune.tsx` |
| 09 | Плутон | Холбоо барих | `stops/Pluto.tsx` |

- Дээд талын хэмжүүр: Нарнаас хэдэн AU, нарны гэрэл хэдэн минутад хүрдэг (`voyage/Ruler.tsx`). Гарагийн нэр дээр дарж нисэж очно.
- Доод мөр: явц, ← → товчоор гарагаас гараг руу үсэрнэ. Цэс (Menu) — бүх зогсоол.
- Гарагийн нэр, зай, баримт: `content.ts` → `journey`. Харагдах байдал (агаар мандал, хазайлт, цагираг): `three/config.ts` → `PLANETS`.
- Текстурууд `public/textures/planets/{2k,1k}` (утсанд 1k) — [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0 (footer-т заасан). Плутоны газрын зургийг кодоор зурдаг.

## Хэрхэн ажилладаг

**Layout нь CSS, гарагууд нь WebGL.** Зогсоол бүрт хоосон `PlanetSlot` (`data-anchor="earth"` гэх мэт) байна —
`voyage/Voyage.tsx` тэдгээрийн байрлалыг хэмжиж (`lib/voyage.ts`), `three/` дахь гарагууд яг тэр хайрцаг дээр зурагдана.
Тиймээс гарагийн хэмжээ, байрлалыг өөрчлөх бол зөвхөн stop файл дахь `PlanetSlot`-ийн `d` (компьютер, vh) / `m` (утас, vw)-г засна.

- Компьютер: `#voyage` нь sticky; гүйлгэлтийг track-ийн `translateX` болгоно (`hz:` Tailwind variant = хэвтээ горим).
- Гарч ирэх анимэйшн: `data-r` (элемент), `Lines` (мөр мөрөөр) — зогсоол дэлгэцэнд ороход `data-in` авна.
- `data-focus="end"` — дэлгэцээс өргөн зогсоолыг (Бархасбадь, Санчир) цэснээс очиход төгсгөлөөр нь харуулна.

## 3D хэсэг

- `three/Scene.tsx` — Canvas, bloom, гүйлгэх хурдаар өнгө салгах эффект
- `three/Planets.tsx` — гарагууд (Нарны зүгээс гэрэлтэнэ, агаар мандал, үүл, шөнийн гэрэл, цагираг, алмаз бороо) + Нар
- `three/Diamond.tsx` — **Очир = алмаз**: Далайн вангийн өмнө (харагдахгүй үед хугарлын рендер унтарна)
- `three/Particles.tsx` — одот тэнгэр + Сүүн замын тууз; гүйлгэлтэд параллаксаар хөдөлж, хурдан үед шугам болж сунана

### Гүйцэтгэл

- Track дотор `translate3d` бүү ашигла (`data-r`/`data-line` 2D transform) — хүлээж буй элемент бүр тусдаа GPU давхарга болдог.
- Track дотор `position: fixed` ажиллахгүй (transform-той эцэг) — portal ашигла (Бархасбадийн preview шиг).
- Хөдөлж буй canvas дээр `backdrop-filter` болон бүтэн дэлгэцийн overlay бүү тавь.
- DPR ≤ 1.5, PerformanceMonitor бага багаар бууруулна; project modal нээлттэй үед 3D зогсоно.

Хуучин босоо хувилбар: `~/Desktop/portfolio-backup-vertical/`.

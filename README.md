# Business website templates

Five ready-made websites for small businesses, plus a gallery page to show clients.
Live preview: https://frankyf2.github.io/business-website-templates/

| Folder | Made for | What it does | Language |
|---|---|---|---|
| `aircond` | Aircond, plumbing, electrical, cleaning | Price calculator that writes a WhatsApp booking | Bahasa Melayu |
| `kopitiam` | Kopitiam, cafe, warung, catering | The page is the menu. Customers add dishes and send the order on WhatsApp | Bahasa Melayu, English dish notes |
| `klinik` | Clinic, dental, physio, pharmacy | Shows "open now" from the opening hours. Also has a dark version | Simple English |
| `salon` | Salon, spa, bridal, boutique | Big photos, price list, one-sentence booking | Bahasa Melayu |
| `firma` | Accountant, lawyer, secretary, agent | Filing-date planner, fees, enquiry form | Simple English |

Each folder works by itself. For a new client, copy one folder and change that copy.

## Before you share the gallery

Open `details.js` in the main folder and fill in your own name and WhatsApp number.
The "Saya nak yang ini" buttons stay hidden until the number is there.

## Change a template for a client

1. **Name, phone, WhatsApp, address, hours:** edit `details.js` in the template folder. It updates the whole page.
   Write the WhatsApp number like `60123456789`. While it is empty, WhatsApp opens and asks who to send to.
   For the clinic, opening hours are in `index.html`. Search for `OPENING HOURS`.
2. **Page title and description** (what Google and WhatsApp show): the `<title>` and `description` lines at the top of `index.html`.
3. **Prices, menu, services, questions:** in `index.html`, under the notes in CAPITALS such as `TUKAR HARGA DI SINI`.
   The calculator, order slip and booking forms read their prices and choices from the page, so change them only once.
4. **Colours:** the list at the top of `style.css`.
5. **Photos:** put the new photo in `images/` with the same file name, or change the name in `index.html`.
   Use WebP or JPG, about 1400 pixels wide. Change the `alt` text to describe the new photo.

To see your changes, double-click `index.html`.

All names, prices, hours, areas and promises in the templates are samples. Replace or remove each one before a client goes live.
The filing dates in `firma` are the usual dates. Check them every year with LHDN (hasil.gov.my) and SSM (ssm.com.my).
Forms only open WhatsApp or email with the message written. Nothing is saved on a server.

## Photos

All photos are from Pexels, under the [Pexels License](https://www.pexels.com/license/): free for commercial use, no credit needed.
They must not suggest that the people shown endorse a business, so use the client's own photos when you can.

`aircond/zamara-sample/` is a design sample for one business. It uses the same Pexels photos as `aircond/`. The logos belong to that business and its customers, and are not free to use or copy.

| File | Photographer | Source |
|---|---|---|
| `aircond/images/hero.webp` | Nevtuğ Yalçın | https://www.pexels.com/photo/39318564/ |
| `aircond/images/unit-dalam.webp` | NEOSiAM 18+ | https://www.pexels.com/photo/38788452/ |
| `aircond/images/juruteknik.webp` | José Andrés Pacheco Cortes | https://www.pexels.com/photo/5463575/ |
| `aircond/images/periksa.webp` | José Andrés Pacheco Cortes | https://www.pexels.com/photo/5463580/ |
| `aircond/images/ruang-tamu.webp` | Aleks Michajlowicz | https://www.pexels.com/photo/6914713/ |
| `kopitiam/images/kopi-roti-bakar.webp` | Arief Setiawan | https://www.pexels.com/photo/10066816/ |
| `kopitiam/images/nasi-lemak.webp` | Kent Ng | https://www.pexels.com/photo/5963875/ |
| `kopitiam/images/mi.webp` | ouqiao | https://www.pexels.com/photo/19838147/ |
| `kopitiam/images/roti-canai.webp` | Gerald Enright | https://www.pexels.com/photo/40845111/ |
| `kopitiam/images/kari-mi.webp` | Romawi Namaasli | https://www.pexels.com/photo/39411911/ |
| `klinik/images/bilik-rawatan.webp` | Ivan Babydov | https://www.pexels.com/photo/7789620/ |
| `klinik/images/doctor.webp` (cropped) | Ab Pixels | https://www.pexels.com/photo/38250872/ |
| `klinik/images/child-check.webp` | cottonbro studio | https://www.pexels.com/photo/5867701/ |
| `salon/images/hero.webp` | RDNE Stock project | https://www.pexels.com/photo/7755482/ |
| `salon/images/cuci-rambut.webp` | RDNE Stock project | https://www.pexels.com/photo/7755473/ |
| `salon/images/warna.webp` | Maria Geller | https://www.pexels.com/photo/2799605/ |
| `salon/images/rawatan.webp` | Maria Geller | https://www.pexels.com/photo/4981460/ |
| `salon/images/ruang.webp` | Max Vakhtbovych | https://www.pexels.com/photo/7195796/ |
| `salon/images/kerusi.webp` | Max Vakhtbovych | https://www.pexels.com/photo/7750144/ |
| `firma/images/building.webp` | Alesia Kozik | https://www.pexels.com/photo/6016684/ |
| `firma/images/paperwork.webp` | Mikhail Nilov | https://www.pexels.com/photo/8296977/ |

The `icon.svg` files were drawn for this project. The pictures in `gallery/` are screenshots of these templates.

## Fonts

All from [Google Fonts](https://fonts.google.com), under the [SIL Open Font License 1.1](https://openfontlicense.org): free for commercial use.
The font files are kept in each folder, so visitors' browsers do not contact Google.

| Template | Fonts |
|---|---|
| `aircond` | Archivo |
| `kopitiam` | Caprasimo, Karla |
| `klinik` | Atkinson Hyperlegible Next |
| `salon` | Bodoni Moda, Jost |
| `firma` | Source Serif 4, Libre Franklin |
| Gallery | Bricolage Grotesque |

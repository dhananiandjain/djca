# djca.in: website ma shu automatic chhe ane shu jate karvanu

## Automatic (kai karvanu nathi)

| What | How it updates | File |
|---|---|---|
| Official news: GST, Income Tax, TDS, ROC / MCA, RBI, FEMA, SEBI | GitHub Action every 3 hours reads the official websites | `data/news.js` (auto, do not edit) |
| Due date calendar: GST, TDS / TCS, Income Tax, ROC, FEMA, PF / ESIC | Worked out in the browser every day from the statutory dates | `assets/duedates.js` |
| Due date **extensions** | The same GitHub Action looks for extensions in official announcements (or the same date reported by at least 3 known publishers) and changes the calendar and Updates page by itself | `data/extensions.js` (auto, do not edit) |
| Blog: "Weekly Regulatory Update" post every week | Built automatically from the official news of that week (last 8 weeks shown) | `assets/layout.js` (`weeklyDigests`) |
| "Total visits" counter in the footer | Free Abacus counter (key `djca-in/site-visits`), each browser counted once a day; check the number at https://abacus.jasoncameron.dev/get/djca-in/site-visits | `assets/layout.js` |
| "NEW" tag, ticker on home page, Knowledge Centre boxes | Pick the latest items by themselves | - |

Sources used by the news robot (`scripts/fetch-updates.mjs`):
- GST: gst.gov.in "News and Updates"
- Income Tax and TDS: incometax.gov.in "Latest News"
- RBI and FEMA: rbi.org.in notifications RSS (foreign exchange items are tagged FEMA)
- SEBI: sebi.gov.in RSS (circulars, regulations and press releases only)
- ROC / MCA: mca.gov.in blocks robots, so MCA news is read through Google News / PIB

### First-time setup on GitHub (one time only)
1. Upload all files, including the `.github` and `scripts` folders.
2. GitHub repo > **Settings > Actions > General** > Workflow permissions > select **Read and write permissions** > Save.
3. GitHub repo > **Actions** > "Update official news" > **Run workflow**. After that it runs every 3 hours by itself.

If a government site is down, the older news stays on the website; nothing breaks.

## Jate karvanu (manual)

- **Govt. extends a due date**: normally automatic. Extensions for some districts or states only, or not clearly worded, are left out on purpose. To add one yourself, open `data/updates.js` and add a line in `DUE_DATES` with the same law, item and period as shown on the website and the new date.
- **Automatic extension is wrong**: add the same line with the correct date and `lock: true`. It then overrules the robot.
- **Firm news** (e.g. new office, new service): add to `UPDATES` in `data/updates.js`.
- **Blog article**: add to `POSTS` in `data/blog.js`. The newest article shows on the home page by itself.
- **Sharing an article**: within 1-2 minutes of adding it to `data/blog.js`, GitHub makes a page of its own, `article-<slug>.html`. Share that link on WhatsApp, so the preview shows the article's own title.
- **New form / checklist**: add to `DOWNLOADS` in `data/downloads.js`.

## Appointment form and payment
- Appointment requests come to the same Formspree form as the Contact form (email to you). Subject: "New appointment request".
- UPI ID for the QR code is in `appointment.html` (`UPI_ID`). No amount is shown on the website (ICAI: fees cannot be displayed).

## WhatsApp button
The green button opens a short menu. To change the numbers, the list of services or the ready-made messages, open `assets/layout.js` and look for "WhatsApp button" (`OFFICE`, `DOCS`, `SERVICES`).

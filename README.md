# JejakOrder web app

Files: index.html, manifest.webmanifest, icon*.png, icon.svg, apple-touch-icon.png (and Code.gs for option B).
The app reads the "JejakOrder Database" sheet live every time it opens (or on "Muat ulang").
The sheet must stay shared as "Anyone with the link: Viewer".

## Live app
https://spvgudangptkpi-blip.github.io/jejakorder/ (GitHub Pages from the main branch). Open it on the phone, then "Add to Home screen".

## Fallback: Google Apps Script
If the app shows "Gagal memuat data": in the sheet open Extensions > Apps Script, paste Code.gs, add an HTML file named "index" with all of index.html, then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).

## Status rules
- No DO, SO Ditutup: Dibatalkan
- No DO, SO Menunggu diproses: Menunggu diproses
- No DO, SO Terproses / Sebagian diproses: shows the SO status as is
- DO, no INV: Dalam Rencana Pengantaran
- INV + Status Pengiriman filled: that status (Diterima, Reschedule, ...)
- INV + batch, status blank: Dalam Pengantaran
- INV, no batch, status blank: Dalam Rencana Pengantaran
- Same SO many times in DO Db: the row whose tgl kirim (column A) is closest to today; blank dates count last.

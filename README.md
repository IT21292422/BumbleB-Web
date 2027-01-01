# ROVAFORGE Marketing Website

A responsive Next.js website for ROVAFORGE (PRIVATE) LIMITED.

## Stack
- Next.js 16.5.0
- React 19.3.1
- TypeScript
- Lucide React

## Run locally
Requires Node.js 20.9.0 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel
1. Import or upload this project.
2. Select **Next.js** as the framework (normally detected automatically).
3. Use `npm run build` as the build command.
4. Leave **Output Directory** blank / use the framework default. Do not set it to `out`.
5. Set Node.js to 22.x (or another supported version >=20.9.0).

This is a standard Next.js deployment. `next.config.ts` intentionally does not set `output: "export"`, and `vercel.json` does not override the output directory.

The ZIP intentionally omits `node_modules`, `.next`, and `out`. Run `npm install` after extracting to install dependencies.


## Dynamic accent colour
The website includes a hidden accent-colour customizer. Visitors can open it with
**Ctrl + Shift + K** (Windows/Linux) or **Command + Shift + K** (macOS), or by
clicking the RovaForge home-page wordmark five times quickly. The chosen accent
is stored in browser local storage.

The customizer recolours the accent details in all website logo placements
(header/footer wordmarks, homepage emblem, company emblem and contact-page
emblem) while preserving the logos' black, white and transparent artwork.
The original red details are separated into transparent mask PNGs under
`public/images/*-accent-mask.png`; CSS applies the current `--red` accent colour.


### Automatic accent cycling
Inside the hidden Appearance panel, enable **Automatically cycle colours** to
slowly transition through the six accent presets. The site advances to the next
palette colour every 8 seconds, with a 3.2-second CSS colour transition.
Unchecking the option stops cycling and leaves the current colour in place.
The cycling preference and current accent are saved locally in the visitor's
browser. Cycling can continue after the panel is closed; reopen the panel to
turn it off.

## Enterprise applications and scheduling
- The homepage now includes an Enterprise Application Development & Maintenance section.
- The contact page links to `/schedule`, an introductory-call page.
- The schedule page uses a Google Calendar appointment-schedule link configured through `NEXT_PUBLIC_GOOGLE_BOOKING_URL`.

### Connect Google Calendar appointment scheduling
1. In the Google account that will host RovaForge meetings, open Google Calendar.
2. Create an **Appointment schedule** and set the duration to **15 minutes**.
3. Configure availability, timezone, booking form fields, meeting location/Google Meet, and any buffer or booking limits.
4. Save the schedule and copy its public booking page link.
5. In Vercel, open the project → Settings → Environment Variables.
6. Add `NEXT_PUBLIC_GOOGLE_BOOKING_URL` with the copied URL for Production (and Preview if desired).
7. Redeploy the project. The Schedule page will then show a button to the real availability page.

Until the Google Calendar URL is configured, `/schedule` clearly indicates that online booking is not yet connected and offers an email fallback. No fake availability or booking confirmation is shown.

The ARF emblem is also installed as the Next.js app icon and Apple touch icon (512 × 512 PNG). Google may take time to refresh its search-result favicon after recrawling; favicon display is not guaranteed.

To deploy to vercel

```
rm -rf .next out  
```

Zip the folder

```
zip -r rovaforge-deploy.zip . \                                                                                                    ──(Sat,Dec19)─┘
  -x "node_modules/*" \
  -x ".git/*" \
  -x ".next/*" \
  -x "out/*"
```
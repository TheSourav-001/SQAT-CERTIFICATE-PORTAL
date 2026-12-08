# SQAT Certificate Portal

Central certificate portal for Software Quality Assurance & Testing Club (SQAT) events at Daffodil International University. Visitors can search and download certificates from event-specific archives or generate a personalized SQAT Summit 2026 certificate.

The portal provides searchable workshop certificate archives, including name-and-student-ID verification for AI-Driven QA Bootcamp and Empowering Future Testers, and a separate Summit certificate generator.

## Contents

- [Overview](#overview)
- [Features](#features)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Requirements](#requirements)
- [Run locally](#run-locally)
- [How to use](#how-to-use)
- [How certificate search works](#how-certificate-search-works)
- [Managing certificates](#managing-certificates)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Privacy and security](#privacy-and-security)
- [Accessibility and compatibility](#accessibility-and-compatibility)
- [Credits](#credits)
- [License](#license)

## Overview

This is a static, responsive web application with no server-side application, database, API, authentication layer, package manager, or build step. The home page lists event workspaces. The AI Augmented Software Testing archive loads certificate metadata from `certificate-data.js` and PDFs from the event's certificate folders. AI-Driven QA Bootcamp and Empowering Future Testers verify participants against `event-certificate-data.js`, then render and export personalized certificates in the browser. The SQAT Summit 2026 page generates certificates from its JPG templates.

The current distribution contains **409 deployable AI Augmented Software Testing certificates**:

- `EVENT/AI Augmented Software Testing/1. CERTIFICATE/`: 152 source certificates
- `EVENT/AI Augmented Software Testing/2. CERTIFICATE/`: 147 source certificates
- `EVENT/AI Augmented Software Testing/3. CERTIFICATE/`: 110 source certificates
- The searchable archive references all 409 PDFs directly from those three folders.

`EVENT/SQAT SUMMIT 2026/` contains the JPG templates used by the role-based certificate generator. The Summit page currently generates certificates for participants, judges, organizers, and volunteers; it does not yet provide registry-based certificate lookup.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Central home page with an event selector and event-specific certificate archive
- Full-width animated SQA testing story in the home-page hero, with reduced-motion and off-screen pause support
- Participant-name certificate lookup
- Case-insensitive name matching
- Normalisation of extra spaces and `.`, `_`, and `-` separators
- Full-name and student-ID verification for AI-Driven QA Bootcamp and Empowering Future Testers
- Responsive certificate previews and personalized PDF downloads for verified workshop participants
- Inline PDF certificate preview
- Open-in-new-tab certificate viewing
- Direct certificate download
- Role-based SQAT Summit certificate previews for participants, judges, organizers, and volunteers
- Participant and judge event selection, with names and applicable event details rendered over JPG templates
- Personalized SQAT Summit certificates exported as PDF in the browser
- One central official-verification page and QR code shared across events and certificate categories
- Clear empty-input, loading, and not-found states
- Keyboard-focus styles and semantic labels
- Reduced-motion support for users who prefer less animation
- Contact information for certificate-related support

## Technology

- HTML5
- CSS3 with responsive media queries and custom properties
- Vanilla JavaScript using standard browser APIs
- Canvas 2D API to draw JPG templates and render names and width-wrapped certificate text without changing source images
- jsPDF, loaded from a CDN, to export certificate canvases as PDFs
- PDF.js, loaded from a CDN, to render searchable archive PDFs in the browser
- A plain JavaScript file for the decorative hero animation
- Static PDF files for the searchable archive and JPG templates for Summit certificate generation
- Static registration data and optimized JPG templates for the two name-and-ID verified workshop archives
- Google Fonts: DM Sans, Space Grotesk, and Playfair Display
- No external JavaScript framework or build step; PDF.js, jsPDF, and Google Fonts are loaded from CDNs

## Project structure

```text
SQAT PORTAL/
├── index.html                 # Central home page and event selector
├── ai-augmented-software-testing.html # Event-specific certificate search and downloads
├── event-certificate.html     # Name-and-ID lookup for two workshop certificate archives
├── sqat-summit-2026.html      # Role-based Summit certificate generator and PDF export
├── style.css                  # Layout, visual design, and responsive styles
├── sqat-hero-loop.js          # SVG/CSS hero animation and responsive fill mount
├── script.js                  # Search, result states, preview, and download links
├── certificate-data.js        # Search index for participant names and PDF paths
├── event-certificate-data.js  # Registration name and student-ID records for two events
├── event-certificate.js       # Workshop registration matching, preview, and PDF export
├── certificate-verification-<token>.html # Central official SQAT verification page (QR target)
├── assets/
│   ├── event-certificates/    # Optimized certificate templates
│   └── sqat-logo.png          # Logo used by the deployed portal
├── Workshop/                  # Source registration workbooks and certificate templates
├── QR CODE/                   # Central verification QR image for certificates
├── EVENT/
│   ├── AI Augmented Software Testing/
│   │   ├── 1. CERTIFICATE/    # Workshop certificate PDFs
│   │   ├── 2. CERTIFICATE/    # Workshop certificate PDFs
│   │   └── 3. CERTIFICATE/    # Workshop certificate PDFs
│   └── SQAT SUMMIT 2026/       # JPG templates for the Summit certificate generator
├── ORGANIZATION LOGO/         # Source organisation logo asset
├── LICENSE                    # Project licensing terms
└── README.md                  # Project documentation
```

## Requirements

For local development, install one of the following:

- Python 3.x, or
- Any static-file HTTP server

No `npm install`, local dependency installation, compilation, or environment variable is required. An internet connection is needed to load CDN-hosted PDF.js, jsPDF, and Google Fonts.

## Run locally

Open PowerShell in the project root and run:

```powershell
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

Use an HTTP server instead of opening `index.html` directly with a `file://` URL. Serving the project over HTTP ensures that the browser can load the JavaScript files and certificate resources consistently. Keep an internet connection available for CDN-hosted libraries and fonts.

To stop the server, return to PowerShell and press `Ctrl+C`.

## How to use

1. Open the portal home page and select the event shown on the certificate.
2. For AI Augmented Software Testing, enter the participant's full name and review the matching PDF preview.
3. For AI-Driven QA Bootcamp or Empowering Future Testers, enter the full name and student ID used during registration. Name matching ignores letter case; both details must match the registration record.
4. For SQAT Summit 2026, select a role, choose an event if prompted, enter the full name, and review the live certificate preview.
5. Select **View certificate** or **Download certificate** for an archived PDF, **Download PDF** for a verified workshop certificate, or **Download High-Quality PDF** to export a Summit certificate.

For archive lookup, use the spelling shown on the certificate; letter case and repeated spaces do not affect matching. The Summit generator renders the entered name and does not search a participant registry.

## How certificate search works

The name-search workflow is for the AI Augmented Software Testing archive. At page load, `certificate-data.js` creates `window.certificateIndex`. Each record contains:

```javascript
{
	name: "Participant Name",
	normalizedName: "participant name",
	file: "EVENT/AI%20Augmented%20Software%20Testing/1.%20CERTIFICATE/1_Participant%20Name.pdf"
}
```

When a participant submits a name, `script.js`:

1. Applies Unicode NFKC normalisation.
2. Converts the input to lowercase.
3. Converts `.`, `_`, and `-` to spaces.
4. Removes unsupported punctuation.
5. Collapses repeated whitespace.
6. Compares the result with `normalizedName`.

The search is performed in the browser against the locally loaded index. No participant name is sent to a server by this project. If more than one record has the same normalised name, the current implementation displays the first matching record in the index. The SQAT Summit page is a separate generator: it draws entered names and selected event details onto a certificate template and does not perform registry lookup.

### Name-and-ID workshop archives

The AI-Driven QA Bootcamp and Empowering Future Testers cards open `event-certificate.html` with an event-specific query value. Visitors must scroll through and acknowledge the instructions before the name and student-ID form is revealed. `event-certificate-data.js` contains each event's registration names and student IDs, sourced from the corresponding Excel workbook under `Workshop/`. The page matches the complete name and student ID together; name and ID matching ignore letter case and surrounding whitespace. After a match, `event-certificate.js` draws the participant name in a simple sans-serif font onto the cleaned event template, shows a preview, and exports an A4 landscape PDF in the browser.

## Managing certificates

### Add an event

1. Create the event's source folder under `EVENT/`.
2. Add its certificate PDFs and a matching participant registry for a searchable archive. For a browser-based generator, add the JPG templates and implement the corresponding event page.
3. Add an event card to `index.html` and link it to an event-specific page.
4. Keep each event's certificate files and metadata separate. The central verification QR stays the same between events.

The AI Augmented Software Testing event is connected to the searchable PDF archive. The SQAT Summit 2026 page currently generates certificates from role-specific JPG templates; registry-based lookup for Summit certificates is not implemented.

### Add a certificate

These steps apply to certificates in the searchable PDF archive. Summit certificates are generated from JPG templates on the Summit page and are not added to `certificate-data.js` by this workflow.

1. Copy the PDF into the appropriate `1. CERTIFICATE/`, `2. CERTIFICATE/`, or `3. CERTIFICATE/` folder under `EVENT/AI Augmented Software Testing/`.
2. Give the file a unique filename. A numeric prefix is recommended for consistency, for example:

	 ```text
	 410_Participant Name.pdf
	 ```

3. Add a corresponding record to `certificate-data.js`:

	 ```javascript
	 {
		 "name": "Participant Name",
		 "normalizedName": "participant name",
		 "file": "EVENT/AI%20Augmented%20Software%20Testing/1.%20CERTIFICATE/410_Participant%20Name.pdf",
		 "certificateId": "SQAT-2026-0410",
		 "eventName": "Event or programme name",
		 "organizer": "Organizing club or institution"
	 }
	 ```

4. URL-encode spaces and special characters in the `file` value. The path must match the real PDF filename exactly.
5. Use a unique `certificateId` and include it on the certificate when possible. The central QR is shared across certificates; verifiers can enter either the printed participant name or this registry reference.
6. Set `eventName` and `organizer` for certificates from other events. Existing records without these fields continue to use the current workshop's details.
7. Test the record using the central QR page before deployment.

### Replace or remove a certificate

- Replace the PDF while preserving its path, or update the `file` value in `certificate-data.js`.
- When removing a certificate, remove both the PDF and its matching data record.
- Avoid duplicate records unless multiple certificate files intentionally belong to the same participant.
- Preserve valid JavaScript syntax and the surrounding array structure.

### Data quality checklist

Before publishing an updated collection, confirm that:

- Every `file` path points to an existing PDF.
- Every participant has a `name` and `normalizedName`.
- `normalizedName` follows the same normalisation rules used by `script.js`.
- Filenames are unique and URL-safe.
- A sample of new and existing names returns the expected certificate.
- The total PDF count and index count are consistent.

This repository does not currently include an automatic certificate-index generator. If certificate volume changes frequently, adding a small generation script would reduce manual data-entry errors.

## Deployment

This project can be deployed as-is from the repository root because it is a static site.

### GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings > Pages**.
3. Select **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the site.

### Netlify or Vercel

Use the repository root as the publish directory. Leave the build command empty because this project has no build step. The deployed root must contain:

```text
index.html
ai-augmented-software-testing.html
sqat-summit-2026.html
certificate-verification-<token>.html
style.css
script.js
certificate-data.js
event-certificate.html
event-certificate.js
event-certificate-data.js
assets/
  event-certificates/
EVENT/
  AI Augmented Software Testing/
    1. CERTIFICATE/
    2. CERTIFICATE/
    3. CERTIFICATE/
QR CODE/
```

### Deployment checklist

- Confirm that `index.html` is at the published root.
- Confirm that `certificate-data.js` loads before `script.js`.
- Confirm that `event-certificate-data.js` loads before `event-certificate.js`.
- Confirm that the `assets/`, `assets/event-certificates/`, `EVENT/`, and `QR CODE/` directories, including all certificate templates and PDFs, are included in the deployment.
- Test a known participant name on the deployed URL.
- Test a correct name/ID pair and a mismatched pair for each new workshop archive.
- Test archive PDF preview and download, plus Summit certificate preview and PDF export, on desktop and mobile browsers.
- Verify that the support email and telephone links are current.

## Troubleshooting

### The page is blank or the search does nothing

Make sure the project is running through an HTTP server. The home page does not load certificate data; check that `certificate-data.js` and `script.js` load on `ai-augmented-software-testing.html`.

### A certificate cannot be found

Check the spelling, then compare the submitted name with the `name` and `normalizedName` fields in `certificate-data.js`. Also confirm that the PDF path is correct and URL-encoded.

For AI-Driven QA Bootcamp or Empowering Future Testers, check the full registered name and student ID together and confirm that the event link has the correct `event` query value.

### The preview does not load

For an archive certificate, check that the PDF exists under one of the three `EVENT/AI Augmented Software Testing/` certificate folders, that its filename and folder match the index entry, and that the hosting provider serves PDF files. For a Summit certificate, check that the selected role's JPG template exists at the path used by `sqat-summit-2026.html`. Some browser privacy settings or extensions may also block embedded PDF viewers; use **View certificate** as a fallback for archive PDFs.

### Download opens instead of saving

The `download` attribute is controlled by the browser and hosting environment. If an archive PDF opens in a new tab, use the browser's built-in download control. If Summit PDF export does not start, check the browser console and confirm that the jsPDF CDN resource loaded.

## Privacy and security

This is a public static certificate portal. Certificate PDFs placed in the event folders are publicly accessible to anyone who knows or discovers their URL. Registration names and student IDs in `event-certificate-data.js` are also delivered to every browser that opens the new workshop archive pages. Source Excel files under `Workshop/` are not needed at runtime; exclude them from the published site unless they are intended to be public.

The portal performs archive name and ID matching locally in the browser; Summit names are also rendered locally onto the selected certificate template. These workflows include no analytics, authentication, or backend service. Review certificate content and contact details before every public deployment.

The same central QR code can be used on certificates for every event and category. It opens the official SQAT verification page, which confirms the QR points to SQAT's portal; it does not independently identify or validate a specific certificate. The page is not linked from site navigation, but the static site cannot prevent direct access to its URL.

## Accessibility and compatibility

The interface uses semantic headings, form labels, descriptive image text, live result messaging, visible keyboard-focus states, and a reduced-motion media query. Current browsers with JavaScript enabled are required. Archive PDF preview and Summit PDF export use CDN-hosted libraries and therefore require access to those resources; the archive also requires a browser that supports the embedded PDF viewer.

## Credits

- **Organisation:** Software Quality Assurance & Testing Club (SQAT)
- **Department:** Department of Software Engineering
- **Institution:** Daffodil International University
- **Programme:** AI Augmented Software Testing: A Hands on Workshop with Industry Expert
- **Developer:** Sourav Dipto Apu ([GitHub](https://github.com/TheSourav-001))
- **Support:** `sqatclub@diu.edu.bd`
- **Phone:** `+880 1714 403230`
- **Alternate phone:** `+880 1560 068361`

## License

Refer to [LICENSE](LICENSE) for the applicable licensing terms.

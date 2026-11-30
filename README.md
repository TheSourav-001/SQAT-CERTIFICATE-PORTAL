# SQAT Certificate Portal

Central certificate portal for Software Quality Assurance & Testing Club (SQAT) events at Daffodil International University. Visitors choose an event from the home page and access that event's certificate archive.

The portal allows participants to search the official participant list by name, preview their participation certificate, open the original PDF, and download it for their records.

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

This is a static, responsive web application. It has no server-side application, database, API, authentication layer, package manager, or build step. The home page lists event workspaces; the AI Augmented Software Testing event loads its certificate metadata from `certificate-data.js` and documents from the `certificates/` directory.

The current distribution contains **409 deployable AI Augmented Software Testing certificates**:

- `EVENT/AI Augmented Software Testing/1. CERTIFICATE/`: 152 source certificates
- `EVENT/AI Augmented Software Testing/2. CERTIFICATE/`: 147 source certificates
- `EVENT/AI Augmented Software Testing/3. CERTIFICATE/`: 110 source certificates
- `certificates/`: 409 deployable certificate PDFs

`EVENT/SQAT SUMMIT 2026/` contains the event's certificate-category folders. Its certificate archive will become available when certificate files and registry data are added.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Central home page with an event selector and event-specific certificate archive
- Full-width animated SQA testing story in the home-page hero, with reduced-motion and off-screen pause support
- Participant-name certificate lookup
- Case-insensitive name matching
- Normalisation of extra spaces and `.`, `_`, and `-` separators
- Inline PDF certificate preview
- Open-in-new-tab certificate viewing
- Direct certificate download
- One central official-verification page and QR code shared across events and certificate categories
- Clear empty-input, loading, and not-found states
- Keyboard-focus styles and semantic labels
- Reduced-motion support for users who prefer less animation
- Contact information for certificate-related support

## Technology

- HTML5
- CSS3 with responsive media queries and custom properties
- Vanilla JavaScript using standard browser APIs
- A plain JavaScript file for the decorative hero animation
- Static PDF files
- Google Fonts: DM Sans and Space Grotesk
- No external JavaScript framework or runtime dependency

## Project structure

```text
SQAT PORTAL/
├── index.html                 # Central home page and event selector
├── ai-augmented-software-testing.html # Event-specific certificate search and downloads
├── sqat-summit-2026.html      # Summit event page and archive status
├── style.css                  # Layout, visual design, and responsive styles
├── sqat-hero-loop.js          # SVG/CSS hero animation and responsive fill mount
├── script.js                  # Search, result states, preview, and download links
├── certificate-data.js        # Search index for participant names and PDF paths
├── certificate-verification-<token>.html # Central official SQAT verification page (QR target)
├── assets/
│   └── sqat-logo.png          # Logo used by the deployed portal
├── certificates/              # Deployable certificate PDFs
├── QR CODE/                   # Central verification QR image for certificates
├── EVENT/
│   ├── AI Augmented Software Testing/ # Workshop source certificates
│   └── SQAT SUMMIT 2026/       # Summit certificate-category folders
├── ORGANIZATION LOGO/         # Source organisation logo asset
├── LICENSE                    # Project licensing terms
└── README.md                  # Project documentation
```

## Requirements

For local development, install one of the following:

- Python 3.x, or
- Any static-file HTTP server

No `npm install`, dependency installation, compilation, or environment variable is required.

## Run locally

Open PowerShell in the project root and run:

```powershell
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

Use an HTTP server instead of opening `index.html` directly with a `file://` URL. Serving the project over HTTP ensures that the browser can load the JavaScript files and embedded PDF resources consistently.

To stop the server, return to PowerShell and press `Ctrl+C`.

## How to use

1. Open the portal home page.
2. Select the event shown on the certificate.
3. Enter the participant's full name on the event's certificate page.
4. Review the certificate in the embedded preview.
5. Select **View certificate** to open the PDF or **Download certificate** to save it.

For the best result, use the spelling shown on the certificate. Letter case and repeated spaces do not affect matching.

## How certificate search works

At page load, `certificate-data.js` creates `window.certificateIndex`. Each record contains:

```javascript
{
	name: "Participant Name",
	normalizedName: "participant name",
	file: "certificates/1_Participant%20Name.pdf"
}
```

When a participant submits a name, `script.js`:

1. Applies Unicode NFKC normalisation.
2. Converts the input to lowercase.
3. Converts `.`, `_`, and `-` to spaces.
4. Removes unsupported punctuation.
5. Collapses repeated whitespace.
6. Compares the result with `normalizedName`.

The search is performed in the browser against the locally loaded index. No participant name is sent to a server by this project. If more than one record has the same normalised name, the current implementation displays the first matching record in the index.

## Managing certificates

### Add an event

1. Create the event's source folder under `EVENT/`.
2. Add its certificate PDFs and a matching participant registry.
3. Add an event card to `index.html` and link it to an event-specific page.
4. Keep each event's certificate files and metadata separate. The central verification QR stays the same between events.

The AI Augmented Software Testing event is currently connected to the search page. The SQAT Summit 2026 folder is present, but its certificate categories are empty; add its certificate data before enabling its archive link.

### Add a certificate

1. Copy the PDF into `certificates/`.
2. Give the file a unique filename. A numeric prefix is recommended for consistency, for example:

	 ```text
	 410_Participant Name.pdf
	 ```

3. Add a corresponding record to `certificate-data.js`:

	 ```javascript
	 {
		 "name": "Participant Name",
		 "normalizedName": "participant name",
		 "file": "certificates/410_Participant%20Name.pdf",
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
assets/
certificates/
EVENT/
QR CODE/
```

### Deployment checklist

- Confirm that `index.html` is at the published root.
- Confirm that `certificate-data.js` loads before `script.js`.
- Confirm that the `assets/` and `certificates/` directories are included in the deployment.
- Test a known participant name on the deployed URL.
- Test both PDF preview and download on desktop and mobile browsers.
- Verify that the support email and telephone links are current.

## Troubleshooting

### The page is blank or the search does nothing

Make sure the project is running through an HTTP server. The home page does not load certificate data; check that `certificate-data.js` and `script.js` load on `ai-augmented-software-testing.html`.

### A certificate cannot be found

Check the spelling, then compare the submitted name with the `name` and `normalizedName` fields in `certificate-data.js`. Also confirm that the PDF path is correct and URL-encoded.

### The preview does not load

Check that the PDF exists under `certificates/`, that its filename matches the index entry, and that the hosting provider serves PDF files. Some browser privacy settings or extensions may also block embedded PDF viewers; use **View certificate** as a fallback.

### Download opens instead of saving

The `download` attribute is controlled by the browser and hosting environment. If the PDF opens in a new tab, use the browser's built-in download control.

## Privacy and security

This is a public static certificate portal. Certificate PDFs placed in `certificates/` are publicly accessible to anyone who knows or discovers their URL. Do not upload confidential documents or personal information that is not intended for public distribution.

The portal performs name matching locally in the browser and does not include analytics, authentication, or a backend service. Review certificate content and contact details before every public deployment.

The same central QR code can be used on certificates for every event and category. It opens the official SQAT verification page, which confirms the QR points to SQAT's portal; it does not independently identify or validate a specific certificate. The page is not linked from site navigation, but the static site cannot prevent direct access to its URL.

## Accessibility and compatibility

The interface uses semantic headings, form labels, descriptive image text, live result messaging, visible keyboard-focus states, and a reduced-motion media query. PDF preview support depends on the browser's built-in PDF viewer. Current browsers with JavaScript enabled are required for certificate lookup.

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

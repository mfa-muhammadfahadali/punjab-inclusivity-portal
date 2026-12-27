# Punjab Inclusivity Portal

An accessible, bilingual, static GitHub Pages demonstration prototype.

## Important status

This is an unofficial demonstration prototype. It is not an authorized government service and is not connected to Punjab Inclusivity Program records or systems. All names, numbers, announcements and activity records are fictional sample data.

Do not add real member information, personal data, official documents, credentials or confidential information to this static demo.

## Version 0.2 additions

- Administration workspace with sample member entry.
- Local announcement draft preview.
- Demo-only interactions that do not connect to a server or persist records.

## Files

- `index.html` — page structure and sample content
- `style.css` — responsive styling, RTL layout and accessibility focus states
- `app.js` — navigation, English/Urdu switching and directory search

## Run locally

Open `index.html` in a modern browser. No build tools or dependencies are required.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `punjab-inclusivity-portal`.
2. Upload `index.html`, `style.css`, `app.js` and `README.md` to the repository root.
3. Open repository Settings, then Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select the `main` branch and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Accessibility checks before wider demonstration

- Navigate all links and controls using only the keyboard.
- Test with NVDA and at least one mobile screen reader.
- Check contrast and zoom at 200%.
- Review Urdu text with a fluent Urdu editor.
- Test RTL layout on mobile and desktop.
- Check all page headings and form labels.

## Before production development

GitHub Pages hosts static files only. It does not provide secure login, a database, private member records, server-side permissions, certificate workflows or protected file storage.

A production system will need an approved backend, database, hosting environment, security review, data governance approval and maintenance owner. Keep the public portal and authenticated internal system separated by permissions and data access controls.


## Version 0.3 additions

- Unified fictional member directory for Cabinet Members, Ambassadors, District Coordinators and Volunteers.
- Demonstration member IDs in the PIP-0001 format. These are not official identifiers.
- Search by member ID, name, category, role or district.
- Filters by category and status (Active, Pending, Inactive).
- Accessible member profile preview.
- Admin demo form now adds a member to the directory for the current page session.

All data remains in browser memory only. No database, authentication, persistence or official program records are connected.


## Version 0.4 additions

- Member directory switches to readable stacked cards on small screens.
- Visible filtered sample records can be exported as CSV.
- Member profile preview is formatted for narrow screens.
- All member data remains fictional and browser-session-only; CSV export is for demo testing only.


## Version 0.5 additions

- Fixed bilingual member-search placeholder selection for English and Urdu.
- Added language-aware labels to mobile member cards.
- Applied the same translated mobile labels to member records added during the current session.
- Preserved the v0.4 directory, filtering, profile preview and CSV export behavior.

### v0.5 verification status

- JavaScript syntax check: passed.
- ZIP integrity check: passed.
- Source inspection confirms both placeholder keys match the HTML data attributes.
- Browser, mobile-device and screen-reader regression tests: pending user testing.

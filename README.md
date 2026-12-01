# Campus Lost & Found Portal

A responsive front-end web development project that helps campus students report lost belongings, list found items, search listings, contact reporters, and mark items as returned.

## Technology
- HTML5 for page structure
- CSS3 for responsive styling
- Vanilla JavaScript for form handling, filtering, rendering, and browser storage
- LocalStorage for persistence in the current browser

## Run the project
1. Download and extract `Campus_Lost_and_Found_Portal.zip`.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension and click **Go Live**.
4. Try the sample listings, search/filter controls, and report forms.

No package installation or build step is required.

## Project files
- `index.html` — layout, dashboard, report dialog
- `style.css` — visual design and responsive breakpoints
- `script.js` — sample data, LocalStorage, search, filters, actions

## Demo notes
- The initial sample reports are included to make the portal demonstrable.
- New listings are saved in LocalStorage on the same browser/device.
- Contact buttons open the user's default email application using a `mailto:` link.
- This is a front-end demonstration, not a multi-user production service. A real deployment needs authentication, server-side validation, a database, image upload storage, and moderation.

## Suggested future enhancements
- Backend API and database (for example, Node.js + Express + MongoDB)
- Student login and university email verification
- Image upload and item photo gallery
- Admin moderation and duplicate report detection
- Claim verification and in-app notifications

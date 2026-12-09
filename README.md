# SharePlate

**Food Donation and Surplus Sharing Platform** — a web-based platform that connects people with surplus food (restaurants, households, events) to NGOs and individuals who can use it. The initial demonstration focuses on Dhaka, Bangladesh.


## Overview

Donors publish food listings, recipients search and request food, moderators review reports, and administrators manage users, roles, listings and announcements. Access is controlled by role (RBAC): the role of the logged-in account decides which menu and dashboard a person sees.

This version is a **front-end prototype** built with plain HTML, CSS and JavaScript. There is no server yet: data lives in `js/data.js` and is saved between pages in the browser's `localStorage`. A PHP and MySQL back end is planned to replace it.

## Features

### Common (all roles)
- Register (donor or recipient only), log in, log out
- View and edit profile, change password, delete own account (the last administrator cannot be deleted)
- Role-based dashboard with announcements
- Browse food: search by name or area, filter by category, view listing details (the donor's contact number is shown to recipients only)

### Donor
- Create, view, update and delete own food listings (a listing with an approved request cannot be deleted)
- View incoming requests, read the recipient's message, approve or reject

### Recipient
- Request food (quantity and pickup date validated against the listing)
- View and delete own requests (approved requests cannot be deleted)
- Save and unsave listings
- Report a listing

### Moderator
- View, resolve or dismiss reports
- Send a delete request for a listing to the administrator (moderators cannot delete listings)
- Search users, suspend or reactivate donor and recipient accounts

### Administrator
- Create, search, change the role of, suspend and delete user accounts
- Create and delete custom roles with chosen permissions (built-in roles are protected)
- View and delete any listing; approve or reject moderators' delete requests
- Publish and delete announcements

## Tech Stack

| Layer | Now (prototype) | Planned |
|---|---|---|
| Structure | HTML5 (semantic layout) | same |
| Styling | One external CSS file | same |
| Logic | JavaScript (DOM, events, form validation) | same |
| Data | Mock data + `localStorage` | MySQL |
| Server | none | PHP |

## Project Structure

```
SharePlate/
├── index.html                 # Home
├── foods.html                 # Find Food (search + filter)
├── food-detail.html           # Listing details, request, save, report
├── login.html / register.html / terms.html / profile.html
├── donor-dashboard.html, donor-listings.html, add-listing.html
├── recipient-dashboard.html, recipient-requests.html, recipient-saved.html
├── moderator-dashboard.html, moderator-reports.html, moderator-users.html
├── admin-dashboard.html, admin-users.html, admin-roles.html,
│   admin-listings.html, admin-announcements.html
├── form-handler.html          # Target page for forms when demo_mode is off
├── css/style.css
└── js/
    ├── data.js                # Mock data, menus, localStorage save/load
    ├── validation.js          # Form validation and form actions
    └── main.js                # Rendering pages (DOM) and button actions
```


### Demo accounts

Password for all accounts: `demo1234`

| Role | Email |
|---|---|
| Donor | donor@demo.com |
| Recipient | recipient@demo.com |
| Moderator | mod@demo.com |
| Administrator | admin@demo.com |

To reset the demo data, clear the site's `localStorage` in your browser's developer tools.

## Known Limitations

- Mock data only; there is no real database or server-side validation.
- The role is passed in the page address (`?role=...`) for demo purposes. A real system must keep the role in a server session.
- Passwords are stored in plain text in the demo data. A real system must hash them.
- Photo uploads are validated, but only the file name is kept.
- Custom roles created by an administrator do not have a dashboard yet.
- Changing the password only validates the form in this prototype.
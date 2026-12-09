/* ==========================================================================
   data.js : MOCK DATA (no page logic here, only data)
   --------------------------------------------------------------------------
   WHY THIS FILE EXISTS: there is no database yet. Arrays of objects hold the
   same kind of rows a database would return later, so when a server side is
   added only this file is replaced and the other files stay the same.
   REFERENCE: Lab 4 (variables with let, arrays, objects, functions).
   NAMING: variable names use snake_case (valid_roles, current_donor_id),
   function names use camelCase (daysFromToday), the same as in Lab 4 and Lab 6.
   ========================================================================== */

// The four roles (RBAC = role based access control). The role decides which
// menu and which dashboard a person sees.
let valid_roles = ["donor", "recipient", "moderator", "administrator"];

// Menu for visitors who are not logged in (an array of objects: label + file)
let public_menu = [
	{ label: "Home", file: "index.html" },
	{ label: "Find Food", file: "foods.html" },
	{ label: "Log in", file: "login.html" },
	{ label: "Register", file: "register.html" }
];

// One side menu per role (an object that holds arrays of objects).
// The FIRST item of every menu is that role's dashboard.
let menus = {
	donor: [
		{ label: "Dashboard", file: "donor-dashboard.html" },
		{ label: "My Listings", file: "donor-listings.html" },
		{ label: "Add Listing", file: "add-listing.html" },
		{ label: "Profile", file: "profile.html" }
	],
	recipient: [
		{ label: "Dashboard", file: "recipient-dashboard.html" },
		{ label: "Find Food", file: "foods.html" },
		{ label: "My Requests", file: "recipient-requests.html" },
		{ label: "Saved", file: "recipient-saved.html" },
		{ label: "Profile", file: "profile.html" }
	],
	moderator: [
		{ label: "Dashboard", file: "moderator-dashboard.html" },
		{ label: "Reports", file: "moderator-reports.html" },
		{ label: "Users", file: "moderator-users.html" },
		{ label: "Profile", file: "profile.html" }
	],
	administrator: [
		{ label: "Dashboard", file: "admin-dashboard.html" },
		{ label: "Users and Roles", file: "admin-users.html" },
		{ label: "Roles", file: "admin-roles.html" },
		{ label: "Listings", file: "admin-listings.html" },
		{ label: "Announcements", file: "admin-announcements.html" },
		{ label: "Profile", file: "profile.html" }
	]
};

// Demo accounts used by login.html. A server side would replace this list.
let users = [
	{ email: "donor@demo.com", password: "demo1234", role: "donor" },
	{ email: "recipient@demo.com", password: "demo1234", role: "recipient" },
	{ email: "mod@demo.com", password: "demo1234", role: "moderator" },
	{ email: "admin@demo.com", password: "demo1234", role: "administrator" }
];

// The donor who is "logged in" in this demo (Star Kitchen)
let current_donor_id = 1;

// Returns a date text "YYYY-MM-DD" for today + n days (n = 0 means today).
// The demo foods use it, so their expiry dates never go out of date, however
// late the project is presented. (The Date object is a built-in JavaScript object.)
function daysFromToday(n) {
	let d = new Date();
	d.setDate(d.getDate() + n);
	let month = d.getMonth() + 1; // months start at 0 in JavaScript, so add 1
	let day = d.getDate();
	// add a leading zero so the text has the same shape as the date input: 2026-03-05
	if (month < 10) {
		month = "0" + month;
	}
	if (day < 10) {
		day = "0" + day;
	}
	return d.getFullYear() + "-" + month + "-" + day;
}

// Food listings. status: available | reserved | expired.
// saved = true if the recipient saved it. contact = the donor's phone number
// (typed on the Add Listing form, shown to recipients only).
let foods = [
	{
		id: 1,
		donor_id: 1,
		title: "Chicken Biryani",
		category: "Cooked Meals",
		quantity: 25,
		unit: "portions",
		area: "Dhanmondi",
		expiry: daysFromToday(1),
		status: "available",
		icon: "🍛",
		saved: true,
		contact: "01711223344",
		description: "Freshly cooked for a corporate lunch, packed in boxes."
	},
	{
		id: 2,
		donor_id: 1,
		title: "Bread and Buns",
		category: "Bakery",
		quantity: 40,
		unit: "pieces",
		area: "Gulshan",
		expiry: daysFromToday(2),
		status: "available",
		icon: "🍞",
		saved: false,
		contact: "01711223344",
		description: "Unsold end-of-day bread, baked this morning."
	},
	{
		id: 3,
		donor_id: 2,
		title: "Seasonal Vegetables",
		category: "Fruits & Vegetables",
		quantity: 15,
		unit: "kg",
		area: "Mirpur",
		expiry: daysFromToday(3),
		status: "available",
		icon: "🥬",
		saved: false,
		contact: "01822334455",
		description: "Cauliflower, tomatoes and potatoes. Clean and fresh."
	},
	{
		id: 4,
		donor_id: 1,
		title: "Vegetable Khichuri",
		category: "Cooked Meals",
		quantity: 12,
		unit: "portions",
		area: "Uttara",
		expiry: daysFromToday(0),
		status: "reserved",
		icon: "🍲",
		saved: false,
		contact: "01711223344",
		description: "Warm khichuri in sealed containers."
	},
	{
		id: 5,
		donor_id: 3,
		title: "Biscuits and Juice",
		category: "Packaged Food",
		quantity: 60,
		unit: "packs",
		area: "Banani",
		expiry: daysFromToday(7),
		status: "available",
		icon: "🧃",
		saved: true,
		contact: "01933445566",
		description: "Sealed packs left after a seminar."
	}
];

// Requests made for foods. They are used by the "cannot delete" rule, by the
// donor's View button and by the recipient's upcoming pickups.
// message = what the recipient wrote in the request form ("" if nothing).
let requests = [
	{
		id: 1,
		food_id: 1,
		recipient: "Amina Begum",
		quantity: 5,
		status: "pending",
		message: "Hello! I will collect the food at 6 PM with my own boxes. Thank you."
	},
	{
		id: 2,
		food_id: 4,
		recipient: "Hope Foundation",
		quantity: 12,
		status: "approved",
		message: "This is for our shelter residents. Please keep it warm until we arrive."
	},
	{
		id: 3,
		food_id: 2,
		recipient: "Amina Begum",
		quantity: 10,
		status: "rejected",
		message: ""
	}
];

// Everybody who has an account, used by the user search on the moderator and
// administrator pages. (users, above, is only the list of demo LOGIN accounts.)
// status: active | suspended. phone and address are shown (and can be changed) in the Profile page.
let members = [
	{ id: 1, name: "Star Kitchen", email: "donor@demo.com", role: "donor", status: "active", phone: "01711223344", address: "House 12, Road 5, Dhanmondi, Dhaka" },
	{ id: 2, name: "Daily Oven Bakery", email: "oven@demo.com", role: "donor", status: "active", phone: "01822334455", address: "Plot 7, Gulshan Avenue, Dhaka" },
	{ id: 3, name: "Metro Events", email: "events@demo.com", role: "donor", status: "active", phone: "01933445566", address: "Level 4, Banani Tower, Dhaka" },
	{ id: 4, name: "Amina Begum", email: "recipient@demo.com", role: "recipient", status: "active", phone: "01712345678", address: "Flat 3B, Mirpur 10, Dhaka" },
	{ id: 5, name: "Hope Foundation", email: "hope@demo.com", role: "recipient", status: "active", phone: "01755667788", address: "12 Uttara Sector 7, Dhaka" },
	{ id: 6, name: "Nasrin Akter", email: "nasrin@demo.com", role: "recipient", status: "suspended", phone: "01644556677", address: "House 9, Mohammadpur, Dhaka" },
	{ id: 7, name: "Moderator Rafi", email: "mod@demo.com", role: "moderator", status: "active", phone: "01788990011", address: "SharePlate Office, Dhaka" },
	{ id: 8, name: "Admin Nusrat", email: "admin@demo.com", role: "administrator", status: "active", phone: "01799887766", address: "SharePlate Office, Dhaka" }
];

// The recipient who is "logged in" in this demo (the same account as recipient@demo.com)
let current_recipient_name = "Amina Begum";

// The moderator who is "logged in" in this demo
let current_moderator_name = "Moderator Rafi";

// Reports about food listings. A recipient creates them (Report button on the food page),
// a moderator reads and resolves them. status: pending | resolved | dismissed
let reports = [
	{ id: 1, food_id: 2, reason: "Looks old in the photo", status: "pending", reported_by: "Amina Begum" },
	{ id: 2, food_id: 1, reason: "Wrong pickup area", status: "pending", reported_by: "Hope Foundation" },
	{ id: 3, food_id: 3, reason: "Duplicate listing", status: "resolved", reported_by: "Nasrin Akter" }
];

// Requests from a moderator to the administrator: "please delete this listing".
// A moderator can only ask. The administrator deletes. status: pending | approved | rejected
let delete_requests = [];

// Announcements written by the administrator. Every user sees them on the dashboard.
let announcements = [
	{ id: 1, title: "Welcome to SharePlate", message: "SharePlate is now open in Dhaka. Thank you for sharing food.", date: daysFromToday(-1) }
];

// Roles. The first four are built in (custom: false) and can never be deleted.
// The administrator can add more (custom: true) and choose their permissions.
let roles = [
	{ id: 1, name: "donor", permissions: "Create listings", custom: false },
	{ id: 2, name: "recipient", permissions: "Request food, Report listings", custom: false },
	{ id: 3, name: "moderator", permissions: "Review reports", custom: false },
	{ id: 4, name: "administrator", permissions: "Manage users, Delete listings, Post announcements", custom: false }
];

/* ---------- SAVING THE DATA BETWEEN PAGES ----------
   Every page loads this file again, so normal variables start from zero on each
   page. The roles need to share data (a recipient reports, the moderator sees it),
   so the data is kept in localStorage. localStorage is a small storage inside the
   browser. It keeps TEXT, so JSON.stringify changes the data to text and
   JSON.parse changes it back. A database on a server would replace this later. */

let storage_key = "shareplate_data"; // the name under which we store everything

// Saves all the data. Called after every change (delete, update, create ...).
function saveData() {
	// try/catch: if the browser blocks storage, the pages still work, they just forget
	try {
		let all = {
			foods: foods,
			requests: requests,
			users: users,
			members: members,
			reports: reports,
			delete_requests: delete_requests,
			announcements: announcements,
			roles: roles
		};
		localStorage.setItem(storage_key, JSON.stringify(all));
	} catch (error) {
		// nothing to do
	}
}

// Loads the saved data (if there is any). It runs once, when this file is loaded.
function loadData() {
	try {
		let text = localStorage.getItem(storage_key);
		if (text === null) {
			return; // nothing saved yet: keep the demo data above
		}
		let all = JSON.parse(text);
		if (all.foods !== undefined) {
			foods = all.foods;
		}
		if (all.requests !== undefined) {
			requests = all.requests;
		}
		if (all.users !== undefined) {
			users = all.users;
		}
		if (all.members !== undefined) {
			members = all.members;
		}
		if (all.reports !== undefined) {
			reports = all.reports;
		}
		if (all.delete_requests !== undefined) {
			delete_requests = all.delete_requests;
		}
		if (all.announcements !== undefined) {
			announcements = all.announcements;
		}
		if (all.roles !== undefined) {
			roles = all.roles;
		}
	} catch (error) {
		// the saved text could not be read: keep the demo data
	}
}
loadData();

/* ---------- WHO IS LOGGED IN ----------
   The pages only know the ROLE (from the address, ?role=donor). The Profile page
   needs to know WHICH account it is, so the login page remembers the email of the
   account that logged in. It is kept in localStorage, like the rest of the data. */

let user_key = "shareplate_user"; // the name under which we store the email

// Remembers the email of the logged in account (an empty text means "nobody")
function setLoggedInEmail(email) {
	try {
		localStorage.setItem(user_key, email);
	} catch (error) {
		// nothing to do
	}
}

// Returns the email of the logged in account, or "" if there is none
function getLoggedInEmail() {
	try {
		let email = localStorage.getItem(user_key);
		if (email === null) {
			return "";
		}
		return email;
	} catch (error) {
		return "";
	}
}

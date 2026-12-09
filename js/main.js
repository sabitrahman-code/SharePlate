/* ==========================================================================
   main.js : SHOWS DATA ON THE PAGES by changing the DOM
   --------------------------------------------------------------------------
   THE PATTERN USED IN EVERY FUNCTION (Lab 4: getElementById, innerHTML, loops):
     1. loop through an array of data (from data.js)
     2. build a text of HTML with  html = html + "..."   (or  html += "...")
     3. put the text on the page with  element.innerHTML = html
   Every function is started by an HTML event attribute (Lab 6):
     onload   = the page was opened        onclick = a button was clicked
     onchange = a select box was changed   onkeyup = a key was released in a text box
   NOTE: the data is mock data. A real server must clean text typed by users
   before it is placed in a page.
   ========================================================================== */

// Two variables that many functions share (they are "global" variables)
let current_role = ""; // the role of the person using the page ("" = visitor). Set by showMenus().
let current_food = null; // the food shown on food-detail.html (null = none). Set by showFoodDetail().

// Text typed by users (titles, reasons, names ...) is written into the page with innerHTML.
// A "<" in it could be read as HTML, so this function changes every "<" to "&lt;".
// split("<") cuts the text at every "<" and join("&lt;") glues the pieces back.
function safeText(text) {
	return String(text).split("<").join("&lt;");
}

// The next free id of a list = the biggest id + 1. Used when a new item is added.
function nextId(list) {
	let biggest = 0;
	for (let i = 0; i < list.length; i++) {
		if (list[i].id > biggest) {
			biggest = list[i].id;
		}
	}
	return biggest + 1;
}

// The food with this id, or null if there is none (for example it was deleted).
function findFood(id) {
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id === id) {
			return foods[i];
		}
	}
	return null;
}

// The title of a food, ready to write into the page.
function getFoodTitle(id) {
	let food = findFood(id);
	if (food === null) {
		return "(deleted listing)";
	}
	return safeText(food.title);
}

/* ---------- 1. READING THE ROLE FROM THE ADDRESS ---------- */

// Reads one value from the address of the page.
// Example: for the address  foods.html?role=donor&id=2
//          getParam("role") gives "donor"  and  getParam("id") gives "2"
function getParam(name) {
	let query = location.search; // the part of the address from the "?", like "?role=donor&id=2"
	if (query === "") {
		return ""; // there is no "?" part
	}
	query = query.slice(1); // remove the "?" so we have "role=donor&id=2"
	let pairs = query.split("&"); // cut at every "&" -> ["role=donor", "id=2"]
	for (let i = 0; i < pairs.length; i++) {
		let parts = pairs[i].split("="); // "role=donor" -> ["role", "donor"]
		if (parts[0] === name && parts.length > 1) {
			return parts[1];
		}
	}
	return ""; // the name was not found
}

/* ---------- 2. MENUS (top menu + side menu) BY ROLE ---------- */

// Builds the HTML of the links of one menu.
// items     = the list of menu items from data.js
// role      = if it is not "", "?role=..." is added to every link, so the role
//             is not lost when the user goes to another page
// css_class = the CSS class written on every link (nav-link or side-link)
function linkList(items, role, css_class) {
	let html = "";
	for (let i = 0; i < items.length; i++) {
		let url = items[i].file;
		if (role !== "") {
			url = url + "?role=" + role;
		}
		html = html + '<a class="' + css_class + '" href="' + url + '">' + items[i].label + "</a>";
	}
	return html;
}

// Some links are written directly in the HTML (the logo, the big buttons on the Home page).
// This function adds the role to ONE of them. It finds the link by its id.
// If the page does not have that link, getElementById gives null and we do nothing.
function keepRoleOnLink(id, file) {
	let link = document.getElementById(id);
	if (link === null) {
		return;
	}
	if (current_role === "") {
		return; // a visitor has no role to keep
	}
	link.href = file + "?role=" + current_role;
}

// Called by every page from <body onload="...">:
//   showMenus('donor')            for a page that belongs to one role
//   showMenus(getParam('role'))   for a page that several roles use
// The menus are written only once, in data.js.
// DEMO ONLY: anybody can type ?role=administrator in the address. A real system
// must keep the role on the server (in a session) and never in the address.
function showMenus(role) {
	let sidebar = document.getElementById("sidebar");
	let topnav = document.getElementById("topnav");

	// If the role is not one of our four roles, the person is a visitor.
	if (valid_roles.indexOf(role) === -1) {
		current_role = "";
		sidebar.style.display = "none"; // visitors have no side menu
		topnav.innerHTML = linkList(public_menu, "", "nav-link");
		return;
	}

	// The person has a role
	current_role = role;
	sidebar.innerHTML = linkList(menus[role], role, "side-link");

	// Top menu: Home, Dashboard and Log out. The first item of the role's menu is its dashboard.
	let dashboard_file = menus[role][0].file;
	let top_html = "";
	top_html = top_html + '<a class="nav-link" href="index.html?role=' + role + '">Home</a>';
	top_html = top_html + '<a class="nav-link" href="' + dashboard_file + "?role=" + role + '">Dashboard</a>';
	top_html = top_html + '<a class="nav-link" href="login.html">Log out</a>';
	topnav.innerHTML = top_html;

	// Keep the role on the links that are written in the HTML
	keepRoleOnLink("logo", "index.html"); // the logo goes Home but stays signed in
	keepRoleOnLink("find_food_link", "foods.html"); // the Find Food button of the Home page
	// A signed-in donor who clicks "Donate Food" should add a listing, not see the Register form again
	if (role === "donor") {
		keepRoleOnLink("donate_link", "add-listing.html");
	}
}

/* ---------- 3. FOOD CARDS ---------- */

// Returns the HTML text of ONE food card. "return" sends the text back to the caller.
// f is one food object from the foods array of data.js.
function foodCard(f) {
	// The link carries the id of the food, and the role if the user is logged in
	let url = "food-detail.html?id=" + f.id;
	if (current_role !== "") {
		url = url + "&role=" + current_role;
	}

	let html = '<div class="card">';
	html = html + '<p class="card-icon">' + f.icon + "</p>";
	html = html + "<h3>" + safeText(f.title) + "</h3>";
	html = html + '<span class="status status-' + f.status + '">' + f.status + "</span>";
	html = html + "<p>" + f.category + ": " + f.quantity + " " + f.unit + "</p>";
	html = html + "<p>Pickup: " + safeText(f.area) + "<br>Expires: " + f.expiry + "</p>";
	html = html + '<a class="btn btn-small" href="' + url + '">View details</a>';
	html = html + "</div>";
	return html;
}

// HOME and RECIPIENT DASHBOARD: show the first 3 foods that are available
function showFeaturedFoods() {
	let html = "";
	let shown = 0; // how many cards we have added so far
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].status === "available" && shown < 3) {
			html = html + foodCard(foods[i]);
			shown = shown + 1;
		}
	}
	document.getElementById("featured_foods").innerHTML = html;
}

// FIND FOOD (foods.html)
// Runs when the page opens, when the select box changes (onchange) and every time
// a key is released in the search box (onkeyup). So the list changes while the user types.
function showFoods() {
	let category = document.getElementById("category").value;
	let text = document.getElementById("search").value.trim();
	text = text.toLowerCase(); // lower case, so capital letters do not matter

	let html = "";
	let count = 0;
	for (let i = 0; i < foods.length; i++) {
		let f = foods[i];

		// Does the food match the selected category? "" means "All categories".
		let category_ok = false;
		if (category === "" || f.category === category) {
			category_ok = true;
		}

		// Is the typed text inside the title or the area? indexOf gives -1 if it is not inside.
		let text_ok = false;
		if (f.title.toLowerCase().indexOf(text) !== -1) {
			text_ok = true;
		}
		if (f.area.toLowerCase().indexOf(text) !== -1) {
			text_ok = true;
		}

		if (category_ok && text_ok) {
			html = html + foodCard(f);
			count = count + 1;
		}
	}
	if (count === 0) {
		html = "<p>No food matches your search.</p>"; // the "empty state"
	}
	document.getElementById("food_list").innerHTML = html;
}

// SAVED FOOD (recipient-saved.html): only the foods with saved = true
function showSaved() {
	let html = "";
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].saved === true) {
			html = html + foodCard(foods[i]);
		}
	}
	if (html === "") {
		html = "<p>You have not saved any food yet.</p>";
	}
	document.getElementById("saved_list").innerHTML = html;
}

/* ---------- 4. FOOD DETAIL ---------- */

// The link was  food-detail.html?id=2  so getParam("id") gives the text "2".
// Number() changes it to a number, so it can be compared with food.id using ===
// (=== compares the value AND the type).
function showFoodDetail() {
	let id = Number(getParam("id"));
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id === id) {
			current_food = foods[i];
		}
	}

	let box = document.getElementById("detail");

	// No food with this id: show a message and a link back
	if (current_food === null) {
		let back = "foods.html";
		if (current_role !== "") {
			back = back + "?role=" + current_role; // keep the role on this link too
		}
		box.innerHTML = '<p>This listing was not found. <a href="' + back + '">Back to Find Food</a></p>';
		return;
	}

	// The donor's phone number is shown to RECIPIENTS only (it is private data).
	// DEMO ONLY: the role comes from the address. A server must check the session
	// and must not even send the number to anybody else.
	let contact_line = "";
	if (current_role === "recipient") {
		contact_line = "<br>Contact number: " + safeText(current_food.contact);
	}

	let html = "<h1>" + current_food.icon + " " + safeText(current_food.title) + "</h1>";
	html = html + '<span class="status status-' + current_food.status + '">' + current_food.status + "</span>";
	html = html + "<p>" + safeText(current_food.description) + "</p>";
	html = html + "<p>Category: " + current_food.category;
	html = html + "<br>Available: " + current_food.quantity + " " + current_food.unit;
	html = html + "<br>Pickup area: " + safeText(current_food.area);
	html = html + "<br>Expires: " + current_food.expiry;
	html = html + contact_line + "</p>";
	box.innerHTML = html;
}

// Save / Unsave button (onclick).
// The ! operator flips a value: !true is false and !false is true.
function saveFood() {
	// Only a signed-in recipient has a saved list
	if (current_role !== "recipient") {
		showMessage("save_message", "Log in as a recipient to save food.", true);
		return;
	}
	if (current_food === null) {
		return;
	}
	current_food.saved = !current_food.saved;
	saveData(); // keep the change when another page is opened
	if (current_food.saved) {
		showMessage("save_message", "Saved to your list.", false);
	} else {
		showMessage("save_message", "Removed from your list.", false);
	}
}

/* ---------- 5. DONOR LISTINGS ---------- */

// Table of the foods of this donor, with a Delete button on every row.
// The heading row is part of the text, so drawing the table again replaces everything.
function showMyListings() {
	let rows = "<tr><th>Food</th><th>Quantity</th><th>Expiry</th><th>Status</th><th>Action</th></tr>";
	let count = 0;
	for (let i = 0; i < foods.length; i++) {
		let f = foods[i];
		if (f.donor_id === current_donor_id) {
			count = count + 1;
			rows = rows + "<tr>";
			rows = rows + "<td>" + safeText(f.title) + "</td>";
			rows = rows + "<td>" + f.quantity + " " + f.unit + "</td>";
			rows = rows + "<td>" + f.expiry + "</td>";
			rows = rows + '<td><span class="status status-' + f.status + '">' + f.status + "</span></td>";
			rows = rows + '<td><button class="btn btn-small" onclick="editListing(' + f.id + ')">Update</button> ';
			rows = rows + '<button class="btn btn-small btn-red" onclick="deleteFood(' + f.id + ')">Delete</button></td>';
			rows = rows + "</tr>";
		}
	}
	if (count === 0) {
		rows = rows + '<tr><td colspan="5">You have no listings.</td></tr>';
	}
	document.getElementById("food_table").innerHTML = rows;
}

// Delete button (onclick).
// Rule: a food that has an approved request cannot be deleted.
// (A server must check this rule again.)
function deleteFood(id) {
	for (let i = 0; i < requests.length; i++) {
		if (requests[i].food_id === id && requests[i].status === "approved") {
			showMessage("dash_message", "This food has an approved request and cannot be deleted.", true);
			return; // return stops the function here
		}
	}

	// confirm() shows a Yes/No box, like alert(). It gives true for Yes and false for No.
	if (confirm("Delete this food listing?") === false) {
		return;
	}

	// Build a NEW array that keeps every food except the deleted one.
	// push() adds an item at the end of an array.
	let kept = [];
	for (let k = 0; k < foods.length; k++) {
		if (foods[k].id !== id) {
			kept.push(foods[k]);
		}
	}
	foods = kept; // this is allowed because foods was made with let
	saveData(); // keep the change when another page is opened
	showMessage("dash_message", "Food listing deleted.", false);
	showMyListings(); // draw the table again
}

/* ---------- 6. APPROVE / REJECT / RESOLVE BUTTONS ---------- */

// Used on the donor dashboard and on the moderator pages.
// Every table row has two cells with an id: "<row>_status" and "<row>_action".
// We write the new status label into the first and remove the buttons from the second.
function changeStatus(row_id, new_status) {
	let status_cell = document.getElementById(row_id + "_status");

	// The numbers "Pending requests" (donor) and "Open reports" (moderator) have the
	// id "pending_count". If this row was still pending, one less item is waiting.
	// On pages without that number, getElementById gives null.
	let counter = document.getElementById("pending_count");
	if (counter !== null && status_cell.innerHTML.indexOf("pending") !== -1) {
		counter.innerHTML = Number(counter.innerHTML) - 1;
	}

	// The rows of the donor table start with "r" (r1, r2). For them we also change the
	// request in the requests array, so the delete rule above uses the new status.
	if (row_id.slice(0, 1) === "r") {
		let request_id = Number(row_id.slice(1)); // "r1" -> "1" -> 1
		for (let i = 0; i < requests.length; i++) {
			if (requests[i].id === request_id) {
				requests[i].status = new_status;
			}
		}
	}

	saveData(); // keep the new request status when another page is opened
	status_cell.innerHTML = '<span class="status status-' + new_status + '">' + new_status + "</span>";
	document.getElementById(row_id + "_action").innerHTML = ""; // remove the buttons
	showMessage("dash_message", "Marked as " + new_status + ". The server side will save this later.", false);
}

/* ---------- 7. DONOR: VIEW THE MESSAGE OF A REQUEST ---------- */

// "View" button on the donor dashboard:  onclick="viewMessage(1)"
// It finds the request in the requests array, finds the title of its food,
// and writes everything into the box with the id "message_view".
function viewMessage(request_id) {
	let box = document.getElementById("message_view");
	for (let i = 0; i < requests.length; i++) {
		let r = requests[i];
		if (r.id === request_id) {
			// find the title of the food of this request
			let food_title = "";
			for (let k = 0; k < foods.length; k++) {
				if (foods[k].id === r.food_id) {
					food_title = foods[k].title;
				}
			}

			let text = r.message;
			if (text === "") {
				text = "(The recipient did not write a message.)"; // the "empty state"
			}

			let html = "<strong>From:</strong> " + r.recipient;
			html = html + "<br><strong>Food:</strong> " + food_title + " (" + r.quantity + ")";
			html = html + "<br><strong>Message:</strong><br>" + text;
			box.innerHTML = html;
		}
	}
}

/* ---------- 8. USER SEARCH (moderator and administrator) ---------- */

// Builds the "Role" cell of one user (m is one object of the members array).
// Only an ADMINISTRATOR can change roles (RBAC), and an administrator account
// cannot be changed here. For everybody else the cell is just the role text.
// The select box gets its own id ("role_5"), so changeRole() can read its value.
function roleCell(m) {
	if (current_role !== "administrator") {
		return m.role;
	}
	if (m.role === "administrator") {
		return m.role;
	}

	// the choices are all the roles: the 4 built-in ones and the custom ones
	let names = roleNames();
	let html = '<select class="field" id="role_' + m.id + '" onchange="changeRole(' + m.id + ')">';
	for (let i = 0; i < names.length; i++) {
		html = html + '<option value="' + safeText(names[i]) + '"';
		if (names[i] === m.role) {
			html = html + " selected"; // show the current role
		}
		html = html + ">" + safeText(names[i]) + "</option>";
	}
	html = html + "</select>";
	return html;
}

// Builds the "Action" cell of one user. The RBAC rules are:
//   - an administrator is protected (so the system cannot be locked out)
//   - a moderator cannot act on another moderator (only on donors and recipients)
//   - an active user gets a Suspend button, a suspended user gets a Reactivate button
//   - the administrator also gets a Delete button
function userActions(m) {
	if (m.role === "administrator") {
		return '<span class="muted">Protected</span>';
	}
	if (current_role === "moderator" && m.role === "moderator") {
		return '<span class="muted">Not allowed</span>';
	}
	let buttons = "";
	if (m.status === "active") {
		buttons = '<button class="btn btn-small" onclick="suspendUser(' + m.id + ')">Suspend</button>';
	} else {
		buttons = '<button class="btn btn-small btn-light" onclick="reactivateUser(' + m.id + ')">Reactivate</button>';
	}
	// Only the administrator can delete a user
	if (current_role === "administrator") {
		buttons = buttons + ' <button class="btn btn-small btn-red" onclick="deleteUser(' + m.id + ')">Delete</button>';
	}
	return buttons;
}

// Search box + table of the users pages.
// Runs when the page opens and every time a key is released (onkeyup), like Find Food.
// A user matches if the typed text is inside the name, the email, the role or the status.
function showUsers() {
	let text = document.getElementById("user_search").value.trim();
	text = text.toLowerCase();

	let rows = "<tr><th>User</th><th>Role</th><th>Status</th><th>Action</th></tr>";
	let count = 0;
	for (let i = 0; i < members.length; i++) {
		let m = members[i];

		let found = false;
		if (m.name.toLowerCase().indexOf(text) !== -1) {
			found = true;
		}
		if (m.email.toLowerCase().indexOf(text) !== -1) {
			found = true;
		}
		if (m.role.indexOf(text) !== -1) {
			found = true;
		}
		if (m.status.indexOf(text) !== -1) {
			found = true;
		}

		if (found) {
			count = count + 1;
			rows = rows + "<tr>";
			rows = rows + "<td>" + safeText(m.name) + '<br><span class="muted">' + safeText(m.email) + "</span></td>";
			rows = rows + "<td>" + roleCell(m) + "</td>";
			rows = rows + '<td><span class="status status-' + m.status + '">' + m.status + "</span></td>";
			rows = rows + "<td>" + userActions(m) + "</td>";
			rows = rows + "</tr>";
		}
	}
	if (count === 0) {
		rows = rows + '<tr><td colspan="4">No users match your search.</td></tr>'; // the "empty state"
	}
	document.getElementById("user_table").innerHTML = rows;
}

// The two buttons of the Action cell call these small functions.
// Both use setUserStatus(), which does the real work.
function suspendUser(id) {
	setUserStatus(id, "suspended");
}

function reactivateUser(id) {
	setUserStatus(id, "active");
}

// Changes the status of one user.
// The buttons are only drawn when the rules in userActions() allow it, but we check
// the rules again here, because anybody can call a function from the browser console.
// The server side must check the role again too.
function setUserStatus(id, new_status) {
	for (let i = 0; i < members.length; i++) {
		let m = members[i];
		if (m.id === id) {
			if (m.role === "administrator") {
				return;
			}
			if (current_role === "moderator" && m.role === "moderator") {
				return;
			}
			m.status = new_status;
			saveData(); // keep the change when another page is opened
			showMessage("dash_message", safeText(m.name) + " is now " + new_status + ". The server side will save this later.", false);
		}
	}
	showUsers(); // draw the table again (the typed search text is kept in the search box)
}

// Role select box (onchange). Administrator only.
function changeRole(id) {
	if (current_role !== "administrator") {
		return;
	}
	let new_role = document.getElementById("role_" + id).value;

	// An administrator cannot be changed on this screen afterwards, so ask before promoting.
	// If the answer is No, drawing the table again puts the old role back in the select box.
	if (new_role === "administrator") {
		if (confirm("Make this user an administrator? It cannot be undone on this screen.") === false) {
			showUsers();
			return;
		}
	}

	for (let i = 0; i < members.length; i++) {
		if (members[i].id === id) {
			members[i].role = new_role;
			saveData(); // keep the change when another page is opened
			showMessage("dash_message", safeText(members[i].name) + " is now a " + new_role + ". The server side will save it later.", false);
		}
	}
	showUsers();
}

/* ==========================================================================
   NEW FEATURES (sections 9 to 15)
   ========================================================================== */

/* ---------- 9. DONOR: UPDATE LISTING (donor-listings.html) ---------- */

// "Update" button of a row (onclick="editListing(3)").
// It copies the food into the update form and shows the form.
function editListing(id) {
	let food = findFood(id);
	if (food === null || food.donor_id !== current_donor_id) {
		showMessage("dash_message", "This listing was not found.", true);
		return;
	}
	clearAllMessages(); // remove old errors and messages

	// put the current values into the form fields
	document.getElementById("edit_id").value = food.id; // hidden field: which listing we update
	document.getElementById("food_title").value = food.title;
	document.getElementById("category_id").value = food.category;
	document.getElementById("quantity").value = food.quantity;
	document.getElementById("unit").value = food.unit;
	document.getElementById("expiry_date").value = food.expiry;
	document.getElementById("pickup_location").value = food.area;
	document.getElementById("contact_phone").value = food.contact;
	document.getElementById("description").value = food.description;
	document.getElementById("food_image").value = ""; // a file box cannot be filled by code

	document.getElementById("update_form").style.display = "block"; // show the form
}

// Cancel button of the update form: close the form without saving
function cancelUpdate() {
	document.getElementById("update_form").style.display = "none";
	clearAllMessages();
}

/* ---------- 10. RECIPIENT: MY REQUESTS WITH DELETE (recipient-requests.html) ---------- */

// Table of the requests. The demo has one recipient account, so every request
// of the requests array is shown. Each row has a Delete button.
function showMyRequests() {
	let rows = "<tr><th>Food</th><th>Quantity</th><th>Status</th><th>Action</th></tr>";
	let count = 0;
	for (let i = 0; i < requests.length; i++) {
		let r = requests[i];
		count = count + 1;
		rows = rows + "<tr>";
		rows = rows + "<td>" + getFoodTitle(r.food_id) + "</td>";
		rows = rows + "<td>" + r.quantity + "</td>";
		rows = rows + '<td><span class="status status-' + r.status + '">' + r.status + "</span></td>";
		rows = rows + '<td><button class="btn btn-small btn-red" onclick="deleteRequest(' + r.id + ')">Delete</button></td>';
		rows = rows + "</tr>";
	}
	if (count === 0) {
		rows = rows + '<tr><td colspan="4">You have no requests.</td></tr>'; // the "empty state"
	}
	document.getElementById("request_table").innerHTML = rows;
}

// Delete button of a request.
// Rule: an approved request cannot be deleted, because the donor has already agreed
// to keep the food for you. (Remove this one "if" if every request may be deleted.)
function deleteRequest(id) {
	let request = null;
	for (let i = 0; i < requests.length; i++) {
		if (requests[i].id === id) {
			request = requests[i];
		}
	}
	if (request === null) {
		return;
	}
	if (request.status === "approved") {
		showMessage("dash_message", "An approved request cannot be deleted. Please contact the donor.", true);
		return;
	}
	if (confirm("Delete this request?") === false) {
		return;
	}

	// keep every request except the deleted one
	let kept = [];
	for (let k = 0; k < requests.length; k++) {
		if (requests[k].id !== id) {
			kept.push(requests[k]);
		}
	}
	requests = kept;
	saveData();
	showMessage("dash_message", "Request deleted.", false);
	showMyRequests(); // draw the table again
}

/* ---------- 11. RECIPIENT: REPORT A LISTING (food-detail.html) ---------- */

// Report button (next to Save / Unsave): opens the report form.
// The form is checked and saved by validateReport() in validation.js.
function reportFood() {
	if (current_role !== "recipient") {
		showMessage("report_message", "Log in as a recipient to report food.", true);
		return;
	}
	if (current_food === null) {
		return;
	}
	clearMessage("report_message");
	document.getElementById("report_form").style.display = "block"; // show the form
}

/* ---------- 12. MODERATOR: REPORTS (dashboard + Reports page) ---------- */

let report_mode = "page"; // "dashboard" or "page", so the table can be drawn again after a click

// True if a request to delete this food is already waiting for the administrator
function hasDeleteRequest(food_id) {
	for (let i = 0; i < delete_requests.length; i++) {
		if (delete_requests[i].food_id === food_id && delete_requests[i].status === "pending") {
			return true;
		}
	}
	return false;
}

// Draws the table of reports.
//   mode "dashboard": only the pending reports, with Resolve and Dismiss buttons
//   mode "page"     : all reports, and also a "Request delete" button (Reports section)
// It also writes the number of open reports into the box with the id "pending_count".
function showReports(mode) {
	report_mode = mode;
	let rows = "<tr><th>Listing</th><th>Reason</th><th>Status</th><th>Action</th></tr>";
	let open_reports = 0;
	for (let i = 0; i < reports.length; i++) {
		let r = reports[i];
		if (r.status === "pending") {
			open_reports = open_reports + 1;
		}

		// on the dashboard we skip the reports that are already finished
		if (mode === "page" || r.status === "pending") {
			rows = rows + "<tr>";
			rows = rows + "<td>" + getFoodTitle(r.food_id) + "</td>";
			rows = rows + "<td>" + safeText(r.reason) + "</td>";
			rows = rows + '<td><span class="status status-' + r.status + '">' + r.status + "</span></td>";

			let buttons = "";
			if (r.status === "pending") {
				buttons = buttons + '<button class="btn btn-small" onclick="resolveReport(' + r.id + ')">Resolve</button> ';
				buttons = buttons + '<button class="btn btn-small btn-light" onclick="dismissReport(' + r.id + ')">Dismiss</button> ';
			}
			// The "Request delete" button is only on the Reports page, and only if the listing still exists
			if (mode === "page" && findFood(r.food_id) !== null) {
				if (hasDeleteRequest(r.food_id)) {
					buttons = buttons + '<span class="muted">Delete requested</span>';
				} else {
					buttons = buttons + '<button class="btn btn-small btn-red" onclick="requestDeleteListing(' + r.id + ')">Request delete</button>';
				}
			}
			rows = rows + "<td>" + buttons + "</td></tr>";
		}
	}
	if (reports.length === 0) {
		rows = rows + '<tr><td colspan="4">There are no reports.</td></tr>';
	}
	document.getElementById("report_table").innerHTML = rows;

	let counter = document.getElementById("pending_count");
	if (counter !== null) {
		counter.innerHTML = open_reports;
	}
}

// The two buttons call this function with the new status
function resolveReport(id) {
	changeReportStatus(id, "resolved");
}

function dismissReport(id) {
	changeReportStatus(id, "dismissed");
}

function changeReportStatus(id, new_status) {
	for (let i = 0; i < reports.length; i++) {
		if (reports[i].id === id) {
			reports[i].status = new_status;
		}
	}
	saveData();
	showMessage("dash_message", "Report marked as " + new_status + ".", false);
	showReports(report_mode); // draw the table again
}

// "Request delete" button (Reports page).
// A moderator can NOT delete a listing. This only adds a request to delete_requests,
// and the administrator decides (admin-listings.html).
function requestDeleteListing(report_id) {
	if (current_role !== "moderator") {
		return;
	}
	let report = null;
	for (let i = 0; i < reports.length; i++) {
		if (reports[i].id === report_id) {
			report = reports[i];
		}
	}
	if (report === null || findFood(report.food_id) === null) {
		showMessage("dash_message", "This listing does not exist any more.", true);
		return;
	}
	if (hasDeleteRequest(report.food_id)) {
		showMessage("dash_message", "A delete request for this listing is already waiting.", true);
		return;
	}

	delete_requests.push({
		id: nextId(delete_requests),
		food_id: report.food_id,
		reason: report.reason,
		requested_by: current_moderator_name,
		status: "pending"
	});
	saveData();
	showMessage("dash_message", "Delete request sent to the administrator.", false);
	showReports(report_mode);
}

/* ---------- 13. ADMINISTRATOR: DELETE LISTING (admin-listings.html) ---------- */

// The name of the donor of a food (donors are in the members array, with the same id)
function getDonorName(donor_id) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].id === donor_id) {
			return safeText(members[i].name);
		}
	}
	return "Unknown";
}

// Draws two tables: the delete requests of the moderators, and all the listings.
function showAdminListings() {
	// Table 1: delete requests
	let rows = "<tr><th>Listing</th><th>Reason</th><th>Requested by</th><th>Status</th><th>Action</th></tr>";
	if (delete_requests.length === 0) {
		rows = rows + '<tr><td colspan="5">There are no delete requests.</td></tr>';
	}
	for (let i = 0; i < delete_requests.length; i++) {
		let d = delete_requests[i];
		rows = rows + "<tr>";
		rows = rows + "<td>" + getFoodTitle(d.food_id) + "</td>";
		rows = rows + "<td>" + safeText(d.reason) + "</td>";
		rows = rows + "<td>" + safeText(d.requested_by) + "</td>";
		rows = rows + '<td><span class="status status-' + d.status + '">' + d.status + "</span></td>";
		if (d.status === "pending") {
			rows = rows + '<td><button class="btn btn-small btn-red" onclick="approveDeleteRequest(' + d.id + ')">Delete listing</button> ';
			rows = rows + '<button class="btn btn-small btn-light" onclick="rejectDeleteRequest(' + d.id + ')">Reject</button></td>';
		} else {
			rows = rows + "<td></td>";
		}
		rows = rows + "</tr>";
	}
	document.getElementById("delete_request_table").innerHTML = rows;

	// Table 2: all listings, each with a Delete button
	rows = "<tr><th>Food</th><th>Donor</th><th>Status</th><th>Action</th></tr>";
	if (foods.length === 0) {
		rows = rows + '<tr><td colspan="4">There are no listings.</td></tr>';
	}
	for (let i = 0; i < foods.length; i++) {
		let f = foods[i];
		rows = rows + "<tr>";
		rows = rows + "<td>" + safeText(f.title) + "</td>";
		rows = rows + "<td>" + getDonorName(f.donor_id) + "</td>";
		rows = rows + '<td><span class="status status-' + f.status + '">' + f.status + "</span></td>";
		rows = rows + '<td><button class="btn btn-small btn-red" onclick="adminDeleteListing(' + f.id + ')">Delete</button></td>';
		rows = rows + "</tr>";
	}
	document.getElementById("listing_table").innerHTML = rows;
}

// Removes a listing for good. Any delete request that was waiting for it is finished (approved).
function removeFood(id) {
	let kept = [];
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id !== id) {
			kept.push(foods[i]);
		}
	}
	foods = kept;
	for (let k = 0; k < delete_requests.length; k++) {
		if (delete_requests[k].food_id === id && delete_requests[k].status === "pending") {
			delete_requests[k].status = "approved";
		}
	}
	saveData();
}

// Delete button of the listings table. Only the administrator can delete a listing.
function adminDeleteListing(id) {
	if (current_role !== "administrator") {
		return;
	}
	if (confirm("Delete this listing? This cannot be undone.") === false) {
		return;
	}
	removeFood(id);
	showMessage("dash_message", "Listing deleted.", false);
	showAdminListings();
}

// "Delete listing" button of a delete request: delete the listing the moderator asked about
function approveDeleteRequest(request_id) {
	if (current_role !== "administrator") {
		return;
	}
	for (let i = 0; i < delete_requests.length; i++) {
		if (delete_requests[i].id === request_id) {
			if (confirm("Delete this listing? This cannot be undone.") === false) {
				return;
			}
			removeFood(delete_requests[i].food_id); // this also marks the request as approved
			showMessage("dash_message", "Listing deleted.", false);
		}
	}
	showAdminListings();
}

// "Reject" button of a delete request: the listing stays
function rejectDeleteRequest(request_id) {
	if (current_role !== "administrator") {
		return;
	}
	for (let i = 0; i < delete_requests.length; i++) {
		if (delete_requests[i].id === request_id) {
			delete_requests[i].status = "rejected";
		}
	}
	saveData();
	showMessage("dash_message", "Delete request rejected. The listing stays.", false);
	showAdminListings();
}

/* ---------- 14. ADMINISTRATOR: USERS AND ROLES ---------- */

// The names of all roles (built-in and custom), in a list
function roleNames() {
	let names = [];
	for (let i = 0; i < roles.length; i++) {
		names.push(roles[i].name);
	}
	return names;
}

// True if a role with this name exists. Capital letters do not matter.
function roleExists(name) {
	for (let i = 0; i < roles.length; i++) {
		if (roles[i].name.toLowerCase() === name.toLowerCase()) {
			return true;
		}
	}
	return false;
}

// True if an account already uses this email
function emailIsUsed(email) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].email === email) {
			return true;
		}
	}
	return false;
}

// How many users have this role
function usersWithRole(role_name) {
	let count = 0;
	for (let i = 0; i < members.length; i++) {
		if (members[i].role === role_name) {
			count = count + 1;
		}
	}
	return count;
}

// Fills the role select box of the "Create user account" form (admin-users.html)
function fillRoleSelect() {
	let names = roleNames();
	let html = '<option value="">Choose one</option>';
	for (let i = 0; i < names.length; i++) {
		html = html + '<option value="' + safeText(names[i]) + '">' + safeText(names[i]) + "</option>";
	}
	document.getElementById("account_role").innerHTML = html;
}

// Delete button of a user (administrator only). An administrator account cannot be deleted.
// The user is removed from the user list (members) and from the login accounts (users).
function deleteUser(id) {
	if (current_role !== "administrator") {
		return;
	}
	let member = null;
	for (let i = 0; i < members.length; i++) {
		if (members[i].id === id) {
			member = members[i];
		}
	}
	if (member === null || member.role === "administrator") {
		return;
	}
	if (confirm("Delete the account of " + member.name + "?") === false) {
		return;
	}

	let kept_members = [];
	for (let i = 0; i < members.length; i++) {
		if (members[i].id !== id) {
			kept_members.push(members[i]);
		}
	}
	members = kept_members;

	let kept_users = [];
	for (let k = 0; k < users.length; k++) {
		if (users[k].email !== member.email) {
			kept_users.push(users[k]);
		}
	}
	users = kept_users;

	saveData();
	showMessage("dash_message", "Account deleted: " + safeText(member.name) + ".", false);
	showUsers();
}

// Table of the roles (admin-roles.html). Built-in roles have no Delete button.
function showRoles() {
	let rows = "<tr><th>Role</th><th>Type</th><th>Permissions</th><th>Users</th><th>Action</th></tr>";
	for (let i = 0; i < roles.length; i++) {
		let r = roles[i];
		rows = rows + "<tr>";
		rows = rows + "<td>" + safeText(r.name) + "</td>";
		if (r.custom) {
			rows = rows + "<td>Custom</td>";
		} else {
			rows = rows + "<td>Built-in</td>";
		}
		rows = rows + "<td>" + safeText(r.permissions) + "</td>";
		rows = rows + "<td>" + usersWithRole(r.name) + "</td>";
		if (r.custom) {
			rows = rows + '<td><button class="btn btn-small btn-red" onclick="deleteRole(' + r.id + ')">Delete</button></td>';
		} else {
			rows = rows + '<td><span class="muted">Protected</span></td>';
		}
		rows = rows + "</tr>";
	}
	document.getElementById("role_table").innerHTML = rows;
}

// Delete button of a role. Only a custom role can be deleted, and only if nobody has it.
function deleteRole(id) {
	if (current_role !== "administrator") {
		return;
	}
	let role = null;
	for (let i = 0; i < roles.length; i++) {
		if (roles[i].id === id) {
			role = roles[i];
		}
	}
	if (role === null) {
		return;
	}
	if (role.custom === false) {
		showMessage("dash_message", "The built-in roles cannot be deleted.", true);
		return;
	}
	let count = usersWithRole(role.name);
	if (count > 0) {
		showMessage("dash_message", count + " user(s) still have this role. Change their role first.", true);
		return;
	}
	if (confirm("Delete the role " + role.name + "?") === false) {
		return;
	}

	let kept = [];
	for (let k = 0; k < roles.length; k++) {
		if (roles[k].id !== id) {
			kept.push(roles[k]);
		}
	}
	roles = kept;
	saveData();
	showMessage("dash_message", "Role deleted.", false);
	showRoles();
}

/* ---------- 15. ANNOUNCEMENTS ---------- */

// DASHBOARDS (all four roles): the list of announcements, newest first.
// The list is a <ul id="announcement_list"> and each announcement is one <li>.
function showAnnouncements() {
	let html = "";
	for (let i = announcements.length - 1; i >= 0; i--) { // count backwards: newest is last
		let a = announcements[i];
		html = html + "<li><strong>" + safeText(a.title) + "</strong> (" + a.date + ")<br>" + safeText(a.message) + "</li>";
	}
	if (html === "") {
		html = "<li>No announcements yet.</li>";
	}
	document.getElementById("announcement_list").innerHTML = html;
}

// ADMIN PAGE: the announcements in a table, each with a Delete button
function showAnnouncementTable() {
	let rows = "<tr><th>Title</th><th>Message</th><th>Date</th><th>Action</th></tr>";
	if (announcements.length === 0) {
		rows = rows + '<tr><td colspan="4">There are no announcements.</td></tr>';
	}
	for (let i = announcements.length - 1; i >= 0; i--) {
		let a = announcements[i];
		rows = rows + "<tr>";
		rows = rows + "<td>" + safeText(a.title) + "</td>";
		rows = rows + "<td>" + safeText(a.message) + "</td>";
		rows = rows + "<td>" + a.date + "</td>";
		rows = rows + '<td><button class="btn btn-small btn-red" onclick="deleteAnnouncement(' + a.id + ')">Delete</button></td>';
		rows = rows + "</tr>";
	}
	document.getElementById("announcement_table").innerHTML = rows;
}

function deleteAnnouncement(id) {
	if (current_role !== "administrator") {
		return;
	}
	if (confirm("Delete this announcement?") === false) {
		return;
	}
	let kept = [];
	for (let i = 0; i < announcements.length; i++) {
		if (announcements[i].id !== id) {
			kept.push(announcements[i]);
		}
	}
	announcements = kept;
	saveData();
	showMessage("dash_message", "Announcement deleted.", false);
	showAnnouncementTable();
}

/* ---------- 16. PROFILE: SHOW THE ACCOUNT AND DELETE IT (profile.html) ---------- */

// Finds the account that is using the page.
//   1) the account that logged in (its email was remembered by the login page)
//   2) if the page was opened with only ?role=... (no login), the first account of that role
// Returns the member object, or null if there is no account.
function getCurrentMember() {
	let email = getLoggedInEmail();
	if (email !== "") {
		for (let i = 0; i < members.length; i++) {
			if (members[i].email === email && members[i].role === current_role) {
				return members[i];
			}
		}
	}
	for (let i = 0; i < members.length; i++) {
		if (members[i].role === current_role) {
			return members[i];
		}
	}
	return null;
}

// True if another account (not this member) already uses this email
function emailIsUsedByOther(email, member) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].email === email && members[i] !== member) {
			return true;
		}
	}
	return false;
}

// Puts the data of the account into one text box.
//   .value        = the text the user sees and can change
//   .placeholder  = the grey hint text shown if the user empties the box
//   .defaultValue = what the Reset button brings back
function fillField(id, text) {
	let box = document.getElementById(id);
	box.value = text;
	box.placeholder = text;
	box.defaultValue = text;
}

// Called by profile.html when the page opens (after showMenus).
// It fills the account details form with the data of the account.
// The user can change a field and press Save (validateProfile in validation.js).
function showProfile() {
	let member = getCurrentMember();
	if (member === null) {
		return; // nobody is logged in: the form stays empty
	}
	let phone = member.phone;
	if (phone === undefined) {
		phone = ""; // an old saved account may have no phone yet
	}
	let address = member.address;
	if (address === undefined) {
		address = "";
	}
	fillField("full_name", member.name);
	fillField("email", member.email);
	fillField("phone", phone);
	fillField("address", address);
}

// "Delete my account" form (onsubmit="return deleteMyAccount()"). Every role can use it.
// The account is removed from the user list (members) and from the login accounts (users).
// Rule: the last administrator cannot be deleted, otherwise nobody could manage the platform.
function deleteMyAccount() {
	let member = getCurrentMember();
	if (member === null) {
		showMessage("delete_message", "Log in to delete your account.", true);
		return false;
	}
	if (member.role === "administrator" && usersWithRole("administrator") <= 1) {
		showMessage("delete_message", "You are the only administrator, so this account cannot be deleted.", true);
		return false;
	}
	if (confirm("Delete your account? This cannot be undone.") === false) {
		return false;
	}

	let kept_members = [];
	for (let i = 0; i < members.length; i++) {
		if (members[i] !== member) {
			kept_members.push(members[i]);
		}
	}
	members = kept_members;

	let kept_users = [];
	for (let k = 0; k < users.length; k++) {
		if (users[k].email !== member.email) {
			kept_users.push(users[k]);
		}
	}
	users = kept_users;

	saveData();
	setLoggedInEmail(""); // nobody is logged in any more
	window.location.href = "login.html"; // back to the login page
	return false;
}

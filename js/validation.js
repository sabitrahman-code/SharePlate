/* ==========================================================================
   validation.js : FORM VALIDATION (checking what the user typed)
   --------------------------------------------------------------------------
   HOW IT WORKS (the same steps as Lab 6):
     1. The user clicks the Submit button.
     2. The <form> runs   onsubmit="return validateSomething()".
     3. Our function reads each field:  document.getElementById("id").value
     4. If a rule fails, it writes an error text into the <span> next to the
        field:  span.innerText = "message"
     5. The function returns  false  (the form is NOT sent)  or  true  (it is sent).
   The word "return" inside onsubmit matters: without it, false is ignored.
   NOTE: JavaScript checks only help the user. A server must check again,
   because JavaScript can be switched off.
   NAMING: the error span of the field with id "email" has the id "email_error".
   ========================================================================== */

// There is no server yet, so while demo_mode is true a valid form shows a green
// message instead of being sent. Set it to false to really send the form to its
// action file (form-handler.html), like in Lab 2 and Lab 6.
let demo_mode = true;

/* ---------- 1. SMALL HELPER FUNCTIONS (each one does one small job) ---------- */

// Reads a text box and removes the spaces at the start and the end.
// So a box that contains only spaces counts as empty.
function readValue(id) {
	let box = document.getElementById(id);
	return box.value.trim();
}

// Writes an error text into the span next to a field.
function showError(span_id, text) {
	document.getElementById(span_id).innerText = text;
}

// Removes the error text of a field (an empty text shows nothing).
function clearError(span_id) {
	document.getElementById(span_id).innerText = "";
}

// Phone number rule (Bangladesh mobile number): 11 digits, starting with 01,
// and the third digit is from 3 to 9. Example: 01712345678
function isValidPhone(phone) {
	// 1) it must have exactly 11 characters
	if (phone.length !== 11) {
		return false;
	}
	// 2) the first two characters must be "01"
	if (phone.slice(0, 2) !== "01") {
		return false;
	}
	// 3) the third character must be between "3" and "9"
	let third = phone.charAt(2);
	if (third < "3" || third > "9") {
		return false;
	}
	// 4) every character must be a digit from "0" to "9"
	for (let i = 0; i < phone.length; i++) {
		let character = phone.charAt(i);
		if (character < "0" || character > "9") {
			return false;
		}
	}
	return true;
}

// Email rule: some text, then @, then a dot after the @, and no dot at the end.
// endsWith() is the same string method used in Lab 6 (the aiub.edu check).
function isValidEmail(email) {
	let at_position = email.indexOf("@"); // indexOf gives -1 if the text is not found
	if (at_position < 1) {
		return false; // no @, or nothing before the @
	}
	let dot_position = email.indexOf(".", at_position); // look for a dot AFTER the @
	if (dot_position === -1) {
		return false; // no dot after the @
	}
	if (dot_position === at_position + 1) {
		return false; // a dot right after the @, like name@.com
	}
	if (email.endsWith(".")) {
		return false; // the email cannot end with a dot
	}
	if (email.indexOf(" ") !== -1) {
		return false; // no spaces allowed
	}
	return true;
}

// Password rule: it must contain at least one letter AND at least one digit.
// We look at the characters one by one with a loop.
function hasLetterAndDigit(text) {
	let has_letter = false;
	let has_digit = false;
	for (let i = 0; i < text.length; i++) {
		let character = text.charAt(i);
		if ((character >= "a" && character <= "z") || (character >= "A" && character <= "Z")) {
			has_letter = true;
		}
		if (character >= "0" && character <= "9") {
			has_digit = true;
		}
	}
	return has_letter && has_digit;
}

// Today's date as text, like "2026-11-23".
// A date input also gives "YYYY-MM-DD", so two dates can be compared with < and >.
function todayText() {
	return daysFromToday(0); // daysFromToday is written in data.js
}

/* ---------- 2. RESULT MESSAGES (green success / red error box) ---------- */

// Writes a text into a message box and gives it the green or the red style.
// className changes the CSS class of the element. The colours are in style.css.
function showMessage(box_id, text, is_error) {
	let box = document.getElementById(box_id);
	box.innerText = text;
	if (is_error) {
		box.className = "message message-error";
	} else {
		box.className = "message message-ok";
	}
}

// Empties a message box and removes its colour.
function clearMessage(box_id) {
	let box = document.getElementById(box_id);
	box.innerText = "";
	box.className = "message";
}

// Used by the Reset button:  <form onreset="clearAllMessages()">
// The browser empties the fields by itself, but the old red errors and green
// messages stay. This function removes them.
// getElementsByClassName gives a list of all elements that have that class.
function clearAllMessages() {
	let error_spans = document.getElementsByClassName("error");
	for (let i = 0; i < error_spans.length; i++) {
		error_spans[i].innerText = "";
	}
	let message_boxes = document.getElementsByClassName("message");
	for (let i = 0; i < message_boxes.length; i++) {
		message_boxes[i].innerText = "";
		message_boxes[i].className = "message";
	}
}

// The LAST step of every validator.  is_valid is true only if no rule failed.
//   not valid               -> return false (the form is not sent, the errors stay)
//   valid and demo_mode     -> show the green message and return false
//   valid and not demo_mode -> return true (the browser sends the form)
function finishForm(is_valid, success_text, box_id) {
	if (is_valid === false) {
		clearMessage(box_id);
		return false;
	}
	if (demo_mode) {
		showMessage(box_id, success_text, false);
		return false;
	}
	return true;
}

/* ---------- 3. THE FORMS ---------- */

// REGISTRATION (register.html)
// Every field is checked, so the user sees all the problems at once.
// is_valid starts as true and becomes false when one rule fails.
function validateRegistration() {
	let is_valid = true;

	// Rule 1: full name, at least 3 characters
	let name_value = readValue("full_name");
	if (name_value.length < 3) {
		showError("full_name_error", "Enter your full name (at least 3 characters).");
		is_valid = false;
	} else {
		clearError("full_name_error");
	}

	// Rule 2: email
	let email_value = readValue("email");
	if (isValidEmail(email_value) === false) {
		showError("email_error", "Enter a valid email address.");
		is_valid = false;
	} else {
		clearError("email_error");
	}

	// Rule 3: phone
	let phone_value = readValue("phone");
	if (isValidPhone(phone_value) === false) {
		showError("phone_error", "Phone must be 11 digits and start with 01.");
		is_valid = false;
	} else {
		clearError("phone_error");
	}

	// Rule 4: address, at least 5 characters
	let address_value = readValue("address");
	if (address_value.length < 5) {
		showError("address_error", "Enter your address.");
		is_valid = false;
	} else {
		clearError("address_error");
	}

	// Rule 5: account type. A radio button is read with .checked (true or false).
	let donor_radio = document.getElementById("donor");
	let recipient_radio = document.getElementById("recipient");
	if (donor_radio.checked === false && recipient_radio.checked === false) {
		showError("account_type_error", "Choose an account type.");
		is_valid = false;
	} else {
		clearError("account_type_error");
	}

	// Rule 6: password. We do not trim it, because a space can be part of a password.
	let password_value = document.getElementById("password").value;
	if (password_value.length < 8 || hasLetterAndDigit(password_value) === false) {
		showError("password_error", "Password needs 8+ characters with letters and numbers.");
		is_valid = false;
	} else {
		clearError("password_error");
	}

	// Rule 7: the two passwords must be the same
	let confirm_value = document.getElementById("confirm_password").value;
	if (password_value !== confirm_value) {
		showError("confirm_password_error", "Passwords do not match.");
		is_valid = false;
	} else {
		clearError("confirm_password_error");
	}

	// Rule 8: the terms checkbox must be ticked (.checked)
	let terms_box = document.getElementById("terms");
	if (terms_box.checked === false) {
		showError("terms_error", "You must accept the terms.");
		is_valid = false;
	} else {
		clearError("terms_error");
	}

	return finishForm(is_valid, "Account created. You can log in now.", "form_message");
}

// LOGIN (login.html)
// It looks for the email and password in the demo accounts of data.js (users).
// The role of the account decides which dashboard opens (RBAC = role based access).
function validateLogin() {
	let is_valid = true;

	let email_value = readValue("email");
	if (isValidEmail(email_value) === false) {
		showError("email_error", "Enter your email.");
		is_valid = false;
	} else {
		clearError("email_error");
	}

	let password_value = document.getElementById("password").value;
	if (password_value === "") {
		showError("password_error", "Enter your password.");
		is_valid = false;
	} else {
		clearError("password_error");
	}

	if (is_valid === false) {
		clearMessage("form_message");
		return false;
	}

	// Look at every demo account, one by one
	let typed_email = email_value.toLowerCase(); // so "Donor@Demo.com" is the same as "donor@demo.com"
	for (let i = 0; i < users.length; i++) {
		if (users[i].email === typed_email && users[i].password === password_value) {
			let role = users[i].role;
			// A custom role (made by the administrator) has no menu or dashboard yet
			if (menus[role] === undefined) {
				showMessage("form_message", "This account has a custom role that has no dashboard yet.", true);
				return false;
			}
			// Remember which account logged in (the Profile page shows this account)
			setLoggedInEmail(users[i].email);
			// The first item of the role's menu is its dashboard.
			// "?role=" tells the next page which role is using it.
			window.location.href = menus[role][0].file + "?role=" + role;
			return false;
		}
	}
	showMessage("form_message", "Incorrect email or password.", true);
	return false;
}

// THE RULES OF A FOOD LISTING FORM.
// They are used by two forms: Add listing (add-listing.html) and Update listing
// (donor-listings.html). Both forms have the same field ids, so the rules are
// written only once. The function shows the errors and returns true or false.
function checkFoodFields() {
	let is_valid = true;

	// Title: at least 3 characters
	if (readValue("food_title").length < 3) {
		showError("food_title_error", "Enter a food title.");
		is_valid = false;
	} else {
		clearError("food_title_error");
	}

	// Select boxes: the first option has the value "" (Choose one), so "" means nothing was chosen
	if (document.getElementById("category_id").value === "") {
		showError("category_id_error", "Choose a category.");
		is_valid = false;
	} else {
		clearError("category_id_error");
	}

	// An input gives TEXT. Number() changes it to a number. An empty box becomes 0.
	let quantity_value = Number(document.getElementById("quantity").value);
	if (quantity_value <= 0 || isNaN(quantity_value)) {
		showError("quantity_error", "Quantity must be greater than 0.");
		is_valid = false;
	} else {
		clearError("quantity_error");
	}

	if (document.getElementById("unit").value === "") {
		showError("unit_error", "Choose a unit.");
		is_valid = false;
	} else {
		clearError("unit_error");
	}

	// Expiry date: required, and not before today
	let expiry_value = document.getElementById("expiry_date").value;
	if (expiry_value === "") {
		showError("expiry_date_error", "Choose an expiry date.");
		is_valid = false;
	} else if (expiry_value < todayText()) {
		showError("expiry_date_error", "Expiry date cannot be in the past.");
		is_valid = false;
	} else {
		clearError("expiry_date_error");
	}

	if (readValue("pickup_location").length < 3) {
		showError("pickup_location_error", "Enter a pickup area.");
		is_valid = false;
	} else {
		clearError("pickup_location_error");
	}

	// The contact number lets the recipient call the donor. Same rule as the registration phone.
	if (isValidPhone(readValue("contact_phone")) === false) {
		showError("contact_phone_error", "Contact number must be 11 digits and start with 01.");
		is_valid = false;
	} else {
		clearError("contact_phone_error");
	}

	// The photo is optional. If a file is chosen, its ending must be an image type.
	let photo_value = document.getElementById("food_image").value.toLowerCase();
	let photo_ok = true;
	if (photo_value !== "") {
		// lastIndexOf finds the LAST dot, so "my.food.png" gives "png"
		let extension = photo_value.slice(photo_value.lastIndexOf(".") + 1);
		if (extension !== "jpg" && extension !== "jpeg" && extension !== "png" && extension !== "gif" && extension !== "webp") {
			photo_ok = false;
		}
	}
	if (photo_ok === false) {
		showError("food_image_error", "Photo must be a JPG, PNG, GIF or WEBP image.");
		is_valid = false;
	} else {
		clearError("food_image_error");
	}

	return is_valid;
}

// ADD FOOD LISTING (add-listing.html)
function validateFoodForm() {
	let is_valid = checkFoodFields();
	return finishForm(is_valid, "Food listing created successfully.", "form_message");
}

// REQUEST FOOD (food-detail.html)
// current_role and current_food are variables of main.js. They are set by
// showMenus() and showFoodDetail() when the page opens.
function validateRequest() {
	let is_valid = true;
	let general_errors = ""; // problems that do not belong to one field

	// Only a signed-in recipient can request food
	if (current_role !== "recipient") {
		general_errors = "Only a signed-in recipient can request food. Please log in as a recipient. ";
		is_valid = false;
	}
	if (current_food === null) {
		general_errors = general_errors + "This listing was not found. ";
		is_valid = false;
	} else if (current_food.status !== "available") {
		general_errors = general_errors + "This food is not available any more. ";
		is_valid = false;
	}

	// Quantity: more than 0, and not more than the food has
	let quantity_value = Number(document.getElementById("quantity").value);
	if (quantity_value <= 0 || isNaN(quantity_value)) {
		showError("quantity_error", "Enter a quantity greater than 0.");
		is_valid = false;
	} else if (current_food !== null && quantity_value > current_food.quantity) {
		showError("quantity_error", "Quantity cannot be more than " + current_food.quantity + ".");
		is_valid = false;
	} else {
		clearError("quantity_error");
	}

	// Pickup date: required, not in the past, and not after the food expires
	let pickup_value = document.getElementById("pickup_date").value;
	if (pickup_value === "") {
		showError("pickup_date_error", "Choose a pickup date.");
		is_valid = false;
	} else if (pickup_value < todayText()) {
		showError("pickup_date_error", "Pickup date cannot be in the past.");
		is_valid = false;
	} else if (current_food !== null && pickup_value > current_food.expiry) {
		showError("pickup_date_error", "Pickup date must be on or before the expiry date (" + current_food.expiry + ").");
		is_valid = false;
	} else {
		clearError("pickup_date_error");
	}

	// Show the general problems (if there are any) in the box above the form
	if (general_errors !== "") {
		showMessage("form_message", general_errors, true);
		return false;
	}
	return finishForm(is_valid, "Request sent to the donor.", "form_message");
}

// PROFILE (profile.html) has two forms, so each form has its own message box.
// This one is the details form. It uses the same four rules as the registration form.
// When everything is fine, the changes are saved into the account (members array).
function validateProfile() {
	let is_valid = true;
	let member = getCurrentMember(); // the account that is shown in the form (or null)

	if (readValue("full_name").length < 3) {
		showError("full_name_error", "Enter your full name (at least 3 characters).");
		is_valid = false;
	} else {
		clearError("full_name_error");
	}

	let email_value = readValue("email").toLowerCase();
	if (isValidEmail(email_value) === false) {
		showError("email_error", "Enter a valid email address.");
		is_valid = false;
	} else if (member !== null && emailIsUsedByOther(email_value, member)) {
		showError("email_error", "This email is already used by another account.");
		is_valid = false;
	} else {
		clearError("email_error");
	}

	if (isValidPhone(readValue("phone")) === false) {
		showError("phone_error", "Phone must be 11 digits and start with 01.");
		is_valid = false;
	} else {
		clearError("phone_error");
	}

	if (readValue("address").length < 5) {
		showError("address_error", "Enter your address.");
		is_valid = false;
	} else {
		clearError("address_error");
	}

	// Everything is fine: save the new values into the account
	if (is_valid && member !== null) {
		let old_email = member.email;
		member.name = readValue("full_name");
		member.email = email_value;
		member.phone = readValue("phone");
		member.address = readValue("address");

		// the login account has the same email, so it must change too
		for (let i = 0; i < users.length; i++) {
			if (users[i].email === old_email) {
				users[i].email = email_value;
			}
		}
		setLoggedInEmail(email_value);
		saveData();
		showProfile(); // fill the form again, so Reset brings back the saved values
	}

	return finishForm(is_valid, "Profile saved.", "form_message");
}

// CHANGE PASSWORD (the second form of profile.html)
function validatePassword() {
	let is_valid = true;

	if (document.getElementById("current_password").value === "") {
		showError("current_password_error", "Enter your current password.");
		is_valid = false;
	} else {
		clearError("current_password_error");
	}

	let new_value = document.getElementById("new_password").value;
	if (new_value.length < 8 || hasLetterAndDigit(new_value) === false) {
		showError("new_password_error", "New password needs 8+ characters with letters and numbers.");
		is_valid = false;
	} else {
		clearError("new_password_error");
	}

	if (new_value !== document.getElementById("confirm_new").value) {
		showError("confirm_new_error", "Passwords do not match.");
		is_valid = false;
	} else {
		clearError("confirm_new_error");
	}

	return finishForm(is_valid, "Password changed.", "pw_message");
}

/* ---------- 4. UPDATE LISTING (donor) ---------- */

// Update form on donor-listings.html (onsubmit="return validateUpdateListing()").
// It checks the same rules as Add listing, then changes the food in the foods array.
// (Unlike the demo forms above, this one really changes the data, so demo_mode is not used.)
function validateUpdateListing() {
	if (checkFoodFields() === false) {
		clearMessage("form_message");
		return false;
	}

	// the hidden field edit_id holds the id of the listing that is being updated
	let id = Number(document.getElementById("edit_id").value);
	let food = null;
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id === id && foods[i].donor_id === current_donor_id) {
			food = foods[i];
		}
	}
	if (food === null) {
		showMessage("form_message", "This listing was not found.", true);
		return false;
	}

	// copy every field of the form into the food
	food.title = readValue("food_title");
	food.category = document.getElementById("category_id").value;
	food.quantity = Number(document.getElementById("quantity").value);
	food.unit = document.getElementById("unit").value;
	food.expiry = document.getElementById("expiry_date").value;
	food.area = readValue("pickup_location");
	food.contact = readValue("contact_phone");
	food.description = readValue("description");

	// A new photo is optional. We keep only the file NAME (a server would store the file).
	let photo_path = document.getElementById("food_image").value;
	if (photo_path !== "") {
		let cut = Math.max(photo_path.lastIndexOf("\\"), photo_path.lastIndexOf("/"));
		food.image = photo_path.slice(cut + 1);
	}

	saveData();
	document.getElementById("update_form").style.display = "none"; // close the form
	showMyListings(); // draw the table again with the new values
	showMessage("dash_message", "Listing updated.", false);
	return false;
}

/* ---------- 5. REPORT A LISTING (recipient) ---------- */

// Report form on food-detail.html (opened by the Report button).
// It adds a new report to the reports array. A moderator will see it.
function validateReport() {
	if (current_role !== "recipient") {
		showMessage("report_message", "Log in as a recipient to report food.", true);
		return false;
	}
	if (current_food === null) {
		showMessage("report_message", "This listing was not found.", true);
		return false;
	}

	let reason = readValue("report_reason");
	if (reason.length < 5) {
		showError("report_reason_error", "Describe the problem (at least 5 characters).");
		return false;
	}
	clearError("report_reason_error");

	reports.push({
		id: nextId(reports),
		food_id: current_food.id,
		reason: reason,
		status: "pending",
		reported_by: current_recipient_name
	});
	saveData();

	document.getElementById("report_reason").value = "";
	document.getElementById("report_form").style.display = "none"; // close the form
	showMessage("report_message", "Report sent. A moderator will review it.", false);
	return false;
}

/* ---------- 6. ADMINISTRATOR FORMS ---------- */

// CREATE USER ACCOUNT (admin-users.html)
// The administrator makes an account by hand. It is added to members (the user list)
// and to users (the login accounts), so the person can log in.
// DEMO ONLY: a real system never stores a plain password; the server would hash it.
function validateCreateUser() {
	if (current_role !== "administrator") {
		return false; // only an administrator can create accounts
	}
	let is_valid = true;

	let name_value = readValue("account_name");
	if (name_value.length < 3) {
		showError("account_name_error", "Enter a full name (at least 3 characters).");
		is_valid = false;
	} else {
		clearError("account_name_error");
	}

	let email_value = readValue("account_email").toLowerCase();
	if (isValidEmail(email_value) === false) {
		showError("account_email_error", "Enter a valid email address.");
		is_valid = false;
	} else if (emailIsUsed(email_value)) {
		showError("account_email_error", "This email is already used by another account.");
		is_valid = false;
	} else {
		clearError("account_email_error");
	}

	let role_value = document.getElementById("account_role").value;
	if (role_value === "") {
		showError("account_role_error", "Choose a role.");
		is_valid = false;
	} else {
		clearError("account_role_error");
	}

	let password_value = document.getElementById("account_password").value;
	if (password_value.length < 8 || hasLetterAndDigit(password_value) === false) {
		showError("account_password_error", "Password needs 8+ characters with letters and numbers.");
		is_valid = false;
	} else {
		clearError("account_password_error");
	}

	if (is_valid === false) {
		clearMessage("form_message");
		return false;
	}

	members.push({ id: nextId(members), name: name_value, email: email_value, role: role_value, status: "active", phone: "", address: "" });
	users.push({ email: email_value, password: password_value, role: role_value });
	saveData();

	// empty the form and draw the user table again
	document.getElementById("account_name").value = "";
	document.getElementById("account_email").value = "";
	document.getElementById("account_role").value = "";
	document.getElementById("account_password").value = "";
	showMessage("form_message", "Account created for " + name_value + ".", false);
	showUsers();
	return false;
}

// CREATE ROLE (admin-roles.html): a role name and its permissions (checkboxes)
function validateRole() {
	if (current_role !== "administrator") {
		return false;
	}
	let is_valid = true;

	let name_value = readValue("role_name");
	if (name_value.length < 3) {
		showError("role_name_error", "Enter a role name (at least 3 characters).");
		is_valid = false;
	} else if (roleExists(name_value)) {
		showError("role_name_error", "A role with this name already exists.");
		is_valid = false;
	} else {
		clearError("role_name_error");
	}

	// The permissions are 7 checkboxes with the ids perm_1 ... perm_7.
	// .checked is true if the box is ticked. We join the ticked ones with commas.
	let chosen = "";
	for (let i = 1; i <= 7; i++) {
		let box = document.getElementById("perm_" + i);
		if (box.checked) {
			if (chosen !== "") {
				chosen = chosen + ", ";
			}
			chosen = chosen + box.value;
		}
	}
	if (chosen === "") {
		showError("permissions_error", "Choose at least one permission.");
		is_valid = false;
	} else {
		clearError("permissions_error");
	}

	if (is_valid === false) {
		clearMessage("form_message");
		return false;
	}

	roles.push({ id: nextId(roles), name: name_value, permissions: chosen, custom: true });
	saveData();

	// empty the form and draw the table again
	document.getElementById("role_name").value = "";
	for (let i = 1; i <= 7; i++) {
		document.getElementById("perm_" + i).checked = false;
	}
	showMessage("form_message", "Role created: " + name_value + ".", false);
	showRoles();
	return false;
}

// CREATE ANNOUNCEMENT (admin-announcements.html)
function validateAnnouncement() {
	if (current_role !== "administrator") {
		return false;
	}
	let is_valid = true;

	let title_value = readValue("announcement_title");
	if (title_value.length < 3) {
		showError("announcement_title_error", "Enter a title (at least 3 characters).");
		is_valid = false;
	} else {
		clearError("announcement_title_error");
	}

	let message_value = readValue("announcement_message");
	if (message_value.length < 10) {
		showError("announcement_message_error", "Write the announcement (at least 10 characters).");
		is_valid = false;
	} else {
		clearError("announcement_message_error");
	}

	if (is_valid === false) {
		clearMessage("form_message");
		return false;
	}

	announcements.push({ id: nextId(announcements), title: title_value, message: message_value, date: todayText() });
	saveData();

	document.getElementById("announcement_title").value = "";
	document.getElementById("announcement_message").value = "";
	showMessage("form_message", "Announcement published. Every user can see it on the dashboard.", false);
	showAnnouncementTable();
	return false;
}

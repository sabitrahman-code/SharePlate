
let demo_mode = true;

function readValue(id) {
	let box = document.getElementById(id);
	return box.value.trim();
}


function showError(span_id, text) {
	document.getElementById(span_id).innerText = text;
}


function clearError(span_id) {
	document.getElementById(span_id).innerText = "";
}

function isValidPhone(phone) {
	
	if (phone.length !== 11) {
		return false;
	}
	
	if (phone.slice(0, 2) !== "01") {
		return false;
	}
	
	let third = phone.charAt(2);
	if (third < "3" || third > "9") {
		return false;
	}
	
	for (let i = 0; i < phone.length; i++) {
		let character = phone.charAt(i);
		if (character < "0" || character > "9") {
			return false;
		}
	}
	return true;
}

function isValidEmail(email) {
	let at_position = email.indexOf("@"); 
	if (at_position < 1) {
		return false; 
	}
	let dot_position = email.indexOf(".", at_position); 
	if (dot_position === -1) {
		return false; 
	}
	if (dot_position === at_position + 1) {
		return false; 
	}
	if (email.endsWith(".")) {
		return false; 
	}
	if (email.indexOf(" ") !== -1) {
		return false; 
	}
	return true;
}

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

function todayText() {
	return daysFromToday(0); 
}


function showMessage(box_id, text, is_error) {
	let box = document.getElementById(box_id);
	box.innerText = text;
	if (is_error) {
		box.className = "message message-error";
	} else {
		box.className = "message message-ok";
	}
}


function clearMessage(box_id) {
	let box = document.getElementById(box_id);
	box.innerText = "";
	box.className = "message";
}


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

function validateRegistration() {
	let is_valid = true;

	
	let name_value = readValue("full_name");
	if (name_value.length < 3) {
		showError("full_name_error", "Enter your full name (at least 3 characters).");
		is_valid = false;
	} else {
		clearError("full_name_error");
	}

	
	let email_value = readValue("email");
	if (isValidEmail(email_value) === false) {
		showError("email_error", "Enter a valid email address.");
		is_valid = false;
	} else {
		clearError("email_error");
	}

	
	let phone_value = readValue("phone");
	if (isValidPhone(phone_value) === false) {
		showError("phone_error", "Phone must be 11 digits and start with 01.");
		is_valid = false;
	} else {
		clearError("phone_error");
	}

	
	let address_value = readValue("address");
	if (address_value.length < 5) {
		showError("address_error", "Enter your address.");
		is_valid = false;
	} else {
		clearError("address_error");
	}

	
	let donor_radio = document.getElementById("donor");
	let recipient_radio = document.getElementById("recipient");
	if (donor_radio.checked === false && recipient_radio.checked === false) {
		showError("account_type_error", "Choose an account type.");
		is_valid = false;
	} else {
		clearError("account_type_error");
	}

	
	let password_value = document.getElementById("password").value;
	if (password_value.length < 8 || hasLetterAndDigit(password_value) === false) {
		showError("password_error", "Password needs 8+ characters with letters and numbers.");
		is_valid = false;
	} else {
		clearError("password_error");
	}


	let confirm_value = document.getElementById("confirm_password").value;
	if (password_value !== confirm_value) {
		showError("confirm_password_error", "Passwords do not match.");
		is_valid = false;
	} else {
		clearError("confirm_password_error");
	}

	
	let terms_box = document.getElementById("terms");
	if (terms_box.checked === false) {
		showError("terms_error", "You must accept the terms.");
		is_valid = false;
	} else {
		clearError("terms_error");
	}

	return finishForm(is_valid, "Account created. You can log in now.", "form_message");
}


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

	
	let typed_email = email_value.toLowerCase(); 
	for (let i = 0; i < users.length; i++) {
		if (users[i].email === typed_email && users[i].password === password_value) {
			let role = users[i].role;
			
			if (menus[role] === undefined) {
				showMessage("form_message", "This account has a custom role that has no dashboard yet.", true);
				return false;
			}
			
			setLoggedInEmail(users[i].email);
		
			window.location.href = menus[role][0].file + "?role=" + role;
			return false;
		}
	}
	showMessage("form_message", "Incorrect email or password.", true);
	return false;
}


function checkFoodFields() {
	let is_valid = true;

	
	if (readValue("food_title").length < 3) {
		showError("food_title_error", "Enter a food title.");
		is_valid = false;
	} else {
		clearError("food_title_error");
	}

	
	if (document.getElementById("category_id").value === "") {
		showError("category_id_error", "Choose a category.");
		is_valid = false;
	} else {
		clearError("category_id_error");
	}

	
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

	
	if (isValidPhone(readValue("contact_phone")) === false) {
		showError("contact_phone_error", "Contact number must be 11 digits and start with 01.");
		is_valid = false;
	} else {
		clearError("contact_phone_error");
	}

	let photo_value = document.getElementById("food_image").value.toLowerCase();
	let photo_ok = true;
	if (photo_value !== "") {
		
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


function validateFoodForm() {
	let is_valid = checkFoodFields();
	return finishForm(is_valid, "Food listing created successfully.", "form_message");
}


function validateRequest() {
	let is_valid = true;
	let general_errors = "";

	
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


	if (general_errors !== "") {
		showMessage("form_message", general_errors, true);
		return false;
	}
	return finishForm(is_valid, "Request sent to the donor.", "form_message");
}

function validateProfile() {
	let is_valid = true;
	let member = getCurrentMember(); 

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

	
	if (is_valid && member !== null) {
		let old_email = member.email;
		member.name = readValue("full_name");
		member.email = email_value;
		member.phone = readValue("phone");
		member.address = readValue("address");

	
		for (let i = 0; i < users.length; i++) {
			if (users[i].email === old_email) {
				users[i].email = email_value;
			}
		}
		setLoggedInEmail(email_value);
		saveData();
		showProfile(); 
	}

	return finishForm(is_valid, "Profile saved.", "form_message");
}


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


function validateUpdateListing() {
	if (checkFoodFields() === false) {
		clearMessage("form_message");
		return false;
	}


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

	
	food.title = readValue("food_title");
	food.category = document.getElementById("category_id").value;
	food.quantity = Number(document.getElementById("quantity").value);
	food.unit = document.getElementById("unit").value;
	food.expiry = document.getElementById("expiry_date").value;
	food.area = readValue("pickup_location");
	food.contact = readValue("contact_phone");
	food.description = readValue("description");

	let photo_path = document.getElementById("food_image").value;
	if (photo_path !== "") {
		let cut = Math.max(photo_path.lastIndexOf("\\"), photo_path.lastIndexOf("/"));
		food.image = photo_path.slice(cut + 1);
	}

	saveData();
	document.getElementById("update_form").style.display = "none"; 
	showMyListings();
	showMessage("dash_message", "Listing updated.", false);
	return false;
}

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
	document.getElementById("report_form").style.display = "none"; 
	showMessage("report_message", "Report sent. A moderator will review it.", false);
	return false;
}


function validateCreateUser() {
	if (current_role !== "administrator") {
		return false; 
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

	document.getElementById("account_name").value = "";
	document.getElementById("account_email").value = "";
	document.getElementById("account_role").value = "";
	document.getElementById("account_password").value = "";
	showMessage("form_message", "Account created for " + name_value + ".", false);
	showUsers();
	return false;
}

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

	document.getElementById("role_name").value = "";
	for (let i = 1; i <= 7; i++) {
		document.getElementById("perm_" + i).checked = false;
	}
	showMessage("form_message", "Role created: " + name_value + ".", false);
	showRoles();
	return false;
}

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

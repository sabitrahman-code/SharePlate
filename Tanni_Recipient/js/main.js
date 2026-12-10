
let current_role = ""; 
let current_food = null; 


function safeText(text) {
	return String(text).split("<").join("&lt;");
}


function nextId(list) {
	let biggest = 0;
	for (let i = 0; i < list.length; i++) {
		if (list[i].id > biggest) {
			biggest = list[i].id;
		}
	}
	return biggest + 1;
}


function findFood(id) {
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id === id) {
			return foods[i];
		}
	}
	return null;
}


function getFoodTitle(id) {
	let food = findFood(id);
	if (food === null) {
		return "(deleted listing)";
	}
	return safeText(food.title);
}


function getParam(name) {
	let query = location.search; 
	if (query === "") {
		return "";
	}
	query = query.slice(1); 
	let pairs = query.split("&"); 
	for (let i = 0; i < pairs.length; i++) {
		let parts = pairs[i].split("="); 
		if (parts[0] === name && parts.length > 1) {
			return parts[1];
		}
	}
	return ""; 
}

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

function keepRoleOnLink(id, file) {
	let link = document.getElementById(id);
	if (link === null) {
		return;
	}
	if (current_role === "") {
		return; 
	}
	link.href = file + "?role=" + current_role;
}


function showMenus(role) {
	let sidebar = document.getElementById("sidebar");
	let topnav = document.getElementById("topnav");

	if (valid_roles.indexOf(role) === -1) {
		current_role = "";
		sidebar.style.display = "none"; 
		topnav.innerHTML = linkList(public_menu, "", "nav-link");
		return;
	}

	current_role = role;
	sidebar.innerHTML = linkList(menus[role], role, "side-link");

	let dashboard_file = menus[role][0].file;
	let top_html = "";
	top_html = top_html + '<a class="nav-link" href="index.html?role=' + role + '">Home</a>';
	top_html = top_html + '<a class="nav-link" href="' + dashboard_file + "?role=" + role + '">Dashboard</a>';
	top_html = top_html + '<a class="nav-link" href="login.html">Log out</a>';
	topnav.innerHTML = top_html;

	keepRoleOnLink("logo", "index.html"); 
	keepRoleOnLink("find_food_link", "foods.html"); 
	if (role === "donor") {
		keepRoleOnLink("donate_link", "add-listing.html");
	}
}


function foodCard(f) {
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

function showFeaturedFoods() {
	let html = "";
	let shown = 0; 
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].status === "available" && shown < 3) {
			html = html + foodCard(foods[i]);
			shown = shown + 1;
		}
	}
	document.getElementById("featured_foods").innerHTML = html;
}


function showFoods() {
	let category = document.getElementById("category").value;
	let text = document.getElementById("search").value.trim();
	text = text.toLowerCase(); 

	let html = "";
	let count = 0;
	for (let i = 0; i < foods.length; i++) {
		let f = foods[i];

		
		let category_ok = false;
		if (category === "" || f.category === category) {
			category_ok = true;
		}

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
		html = "<p>No food matches your search.</p>"; 
	}
	document.getElementById("food_list").innerHTML = html;
}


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

function showFoodDetail() {
	let id = Number(getParam("id"));
	for (let i = 0; i < foods.length; i++) {
		if (foods[i].id === id) {
			current_food = foods[i];
		}
	}

	let box = document.getElementById("detail");

	
	if (current_food === null) {
		let back = "foods.html";
		if (current_role !== "") {
			back = back + "?role=" + current_role; 
		}
		box.innerHTML = '<p>This listing was not found. <a href="' + back + '">Back to Find Food</a></p>';
		return;
	}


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
.
function saveFood() {
	if (current_role !== "recipient") {
		showMessage("save_message", "Log in as a recipient to save food.", true);
		return;
	}
	if (current_food === null) {
		return;
	}
	current_food.saved = !current_food.saved;
	saveData();
	if (current_food.saved) {
		showMessage("save_message", "Saved to your list.", false);
	} else {
		showMessage("save_message", "Removed from your list.", false);
	}
}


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


function deleteFood(id) {
	for (let i = 0; i < requests.length; i++) {
		if (requests[i].food_id === id && requests[i].status === "approved") {
			showMessage("dash_message", "This food has an approved request and cannot be deleted.", true);
			return; 
		}
	}

	if (confirm("Delete this food listing?") === false) {
		return;
	}

	let kept = [];
	for (let k = 0; k < foods.length; k++) {
		if (foods[k].id !== id) {
			kept.push(foods[k]);
		}
	}
	foods = kept; 
	saveData(); 
	showMessage("dash_message", "Food listing deleted.", false);
	showMyListings(); 
}

function changeStatus(row_id, new_status) {
	let status_cell = document.getElementById(row_id + "_status");

	
	let counter = document.getElementById("pending_count");
	if (counter !== null && status_cell.innerHTML.indexOf("pending") !== -1) {
		counter.innerHTML = Number(counter.innerHTML) - 1;
	}

	
	if (row_id.slice(0, 1) === "r") {
		let request_id = Number(row_id.slice(1)); 
		for (let i = 0; i < requests.length; i++) {
			if (requests[i].id === request_id) {
				requests[i].status = new_status;
			}
		}
	}

	saveData(); 
	status_cell.innerHTML = '<span class="status status-' + new_status + '">' + new_status + "</span>";
	document.getElementById(row_id + "_action").innerHTML = "";
	showMessage("dash_message", "Marked as " + new_status + ". The server side will save this later.", false);
}


function viewMessage(request_id) {
	let box = document.getElementById("message_view");
	for (let i = 0; i < requests.length; i++) {
		let r = requests[i];
		if (r.id === request_id) {
			let food_title = "";
			for (let k = 0; k < foods.length; k++) {
				if (foods[k].id === r.food_id) {
					food_title = foods[k].title;
				}
			}

			let text = r.message;
			if (text === "") {
				text = "(The recipient did not write a message.)"; 
			}

			let html = "<strong>From:</strong> " + r.recipient;
			html = html + "<br><strong>Food:</strong> " + food_title + " (" + r.quantity + ")";
			html = html + "<br><strong>Message:</strong><br>" + text;
			box.innerHTML = html;
		}
	}
}

function roleCell(m) {
	if (current_role !== "administrator") {
		return m.role;
	}
	if (m.role === "administrator") {
		return m.role;
	}

	let names = roleNames();
	let html = '<select class="field" id="role_' + m.id + '" onchange="changeRole(' + m.id + ')">';
	for (let i = 0; i < names.length; i++) {
		html = html + '<option value="' + safeText(names[i]) + '"';
		if (names[i] === m.role) {
			html = html + " selected"; 
		}
		html = html + ">" + safeText(names[i]) + "</option>";
	}
	html = html + "</select>";
	return html;
}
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

	if (current_role === "administrator") {
		buttons = buttons + ' <button class="btn btn-small btn-red" onclick="deleteUser(' + m.id + ')">Delete</button>';
	}
	return buttons;
}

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
		rows = rows + '<tr><td colspan="4">No users match your search.</td></tr>'; 
	}
	document.getElementById("user_table").innerHTML = rows;
}

function suspendUser(id) {
	setUserStatus(id, "suspended");
}

function reactivateUser(id) {
	setUserStatus(id, "active");
}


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
			saveData();
			showMessage("dash_message", safeText(m.name) + " is now " + new_status + ". The server side will save this later.", false);
		}
	}
	showUsers(); 
}

function changeRole(id) {
	if (current_role !== "administrator") {
		return;
	}
	let new_role = document.getElementById("role_" + id).value;


	if (new_role === "administrator") {
		if (confirm("Make this user an administrator? It cannot be undone on this screen.") === false) {
			showUsers();
			return;
		}
	}

	for (let i = 0; i < members.length; i++) {
		if (members[i].id === id) {
			members[i].role = new_role;
			saveData(); 
			showMessage("dash_message", safeText(members[i].name) + " is now a " + new_role + ". The server side will save it later.", false);
		}
	}
	showUsers();
}

function editListing(id) {
	let food = findFood(id);
	if (food === null || food.donor_id !== current_donor_id) {
		showMessage("dash_message", "This listing was not found.", true);
		return;
	}
	clearAllMessages(); 
	document.getElementById("edit_id").value = food.id; 
	document.getElementById("food_title").value = food.title;
	document.getElementById("category_id").value = food.category;
	document.getElementById("quantity").value = food.quantity;
	document.getElementById("unit").value = food.unit;
	document.getElementById("expiry_date").value = food.expiry;
	document.getElementById("pickup_location").value = food.area;
	document.getElementById("contact_phone").value = food.contact;
	document.getElementById("description").value = food.description;
	document.getElementById("food_image").value = ""; 

	document.getElementById("update_form").style.display = "block"; 
}

function cancelUpdate() {
	document.getElementById("update_form").style.display = "none";
	clearAllMessages();
}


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
		rows = rows + '<tr><td colspan="4">You have no requests.</td></tr>'; 
	}
	document.getElementById("request_table").innerHTML = rows;
}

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

	let kept = [];
	for (let k = 0; k < requests.length; k++) {
		if (requests[k].id !== id) {
			kept.push(requests[k]);
		}
	}
	requests = kept;
	saveData();
	showMessage("dash_message", "Request deleted.", false);
	showMyRequests(); 
}


function reportFood() {
	if (current_role !== "recipient") {
		showMessage("report_message", "Log in as a recipient to report food.", true);
		return;
	}
	if (current_food === null) {
		return;
	}
	clearMessage("report_message");
	document.getElementById("report_form").style.display = "block"; 
}


let report_mode = "page"; 


function hasDeleteRequest(food_id) {
	for (let i = 0; i < delete_requests.length; i++) {
		if (delete_requests[i].food_id === food_id && delete_requests[i].status === "pending") {
			return true;
		}
	}
	return false;
}


function showReports(mode) {
	report_mode = mode;
	let rows = "<tr><th>Listing</th><th>Reason</th><th>Status</th><th>Action</th></tr>";
	let open_reports = 0;
	for (let i = 0; i < reports.length; i++) {
		let r = reports[i];
		if (r.status === "pending") {
			open_reports = open_reports + 1;
		}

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
	showReports(report_mode); 
}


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


function getDonorName(donor_id) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].id === donor_id) {
			return safeText(members[i].name);
		}
	}
	return "Unknown";
}

function showAdminListings() {
	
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

function approveDeleteRequest(request_id) {
	if (current_role !== "administrator") {
		return;
	}
	for (let i = 0; i < delete_requests.length; i++) {
		if (delete_requests[i].id === request_id) {
			if (confirm("Delete this listing? This cannot be undone.") === false) {
				return;
			}
			removeFood(delete_requests[i].food_id); 
			showMessage("dash_message", "Listing deleted.", false);
		}
	}
	showAdminListings();
}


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


function roleNames() {
	let names = [];
	for (let i = 0; i < roles.length; i++) {
		names.push(roles[i].name);
	}
	return names;
}


function roleExists(name) {
	for (let i = 0; i < roles.length; i++) {
		if (roles[i].name.toLowerCase() === name.toLowerCase()) {
			return true;
		}
	}
	return false;
}


function emailIsUsed(email) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].email === email) {
			return true;
		}
	}
	return false;
}

function usersWithRole(role_name) {
	let count = 0;
	for (let i = 0; i < members.length; i++) {
		if (members[i].role === role_name) {
			count = count + 1;
		}
	}
	return count;
}

function fillRoleSelect() {
	let names = roleNames();
	let html = '<option value="">Choose one</option>';
	for (let i = 0; i < names.length; i++) {
		html = html + '<option value="' + safeText(names[i]) + '">' + safeText(names[i]) + "</option>";
	}
	document.getElementById("account_role").innerHTML = html;
}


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


function showAnnouncements() {
	let html = "";
	for (let i = announcements.length - 1; i >= 0; i--) { 
		let a = announcements[i];
		html = html + "<li><strong>" + safeText(a.title) + "</strong> (" + a.date + ")<br>" + safeText(a.message) + "</li>";
	}
	if (html === "") {
		html = "<li>No announcements yet.</li>";
	}
	document.getElementById("announcement_list").innerHTML = html;
}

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
function emailIsUsedByOther(email, member) {
	for (let i = 0; i < members.length; i++) {
		if (members[i].email === email && members[i] !== member) {
			return true;
		}
	}
	return false;
}

function fillField(id, text) {
	let box = document.getElementById(id);
	box.value = text;
	box.placeholder = text;
	box.defaultValue = text;
}


function showProfile() {
	let member = getCurrentMember();
	if (member === null) {
		return; 
	}
	let phone = member.phone;
	if (phone === undefined) {
		phone = ""; 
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
	setLoggedInEmail(""); 
	window.location.href = "login.html"; 
	return false;
}

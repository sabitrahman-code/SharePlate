let valid_roles = ["donor", "recipient", "moderator", "administrator"];

let public_menu = [
  { label: "Home", file: "index.html" },
  { label: "Find Food", file: "foods.html" },
  { label: "Log in", file: "login.html" },
  { label: "Register", file: "register.html" },
];

let menus = {
  donor: [
    { label: "Dashboard", file: "donor-dashboard.html" },
    { label: "My Listings", file: "donor-listings.html" },
    { label: "Add Listing", file: "add-listing.html" },
    { label: "Profile", file: "profile.html" },
  ],
  recipient: [
    { label: "Dashboard", file: "recipient-dashboard.html" },
    { label: "Find Food", file: "foods.html" },
    { label: "My Requests", file: "recipient-requests.html" },
    { label: "Saved", file: "recipient-saved.html" },
    { label: "Profile", file: "profile.html" },
  ],
  moderator: [
    { label: "Dashboard", file: "moderator-dashboard.html" },
    { label: "Reports", file: "moderator-reports.html" },
    { label: "Users", file: "moderator-users.html" },
    { label: "Profile", file: "profile.html" },
  ],
  administrator: [
    { label: "Dashboard", file: "admin-dashboard.html" },
    { label: "Users and Roles", file: "admin-users.html" },
    { label: "Roles", file: "admin-roles.html" },
    { label: "Listings", file: "admin-listings.html" },
    { label: "Announcements", file: "admin-announcements.html" },
    { label: "Profile", file: "profile.html" },
  ],
};

let users = [
  { email: "donor@demo.com", password: "demo1234", role: "donor" },
  { email: "recipient@demo.com", password: "demo1234", role: "recipient" },
  { email: "mod@demo.com", password: "demo1234", role: "moderator" },
  { email: "admin@demo.com", password: "demo1234", role: "administrator" },
];

let current_donor_id = 1;

function daysFromToday(n) {
  let d = new Date();
  d.setDate(d.getDate() + n);
  let month = d.getMonth() + 1;
  let day = d.getDate();
  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  return d.getFullYear() + "-" + month + "-" + day;
}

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
    description: "Freshly cooked for a corporate lunch, packed in boxes.",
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
    description: "Unsold end-of-day bread, baked this morning.",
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
    description: "Cauliflower, tomatoes and potatoes. Clean and fresh.",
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
    description: "Warm khichuri in sealed containers.",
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
    description: "Sealed packs left after a seminar.",
  },
];

let requests = [
  {
    id: 1,
    food_id: 1,
    recipient: "Amina Begum",
    quantity: 5,
    status: "pending",
    message:
      "Hello! I will collect the food at 6 PM with my own boxes. Thank you.",
  },
  {
    id: 2,
    food_id: 4,
    recipient: "Hope Foundation",
    quantity: 12,
    status: "approved",
    message:
      "This is for our shelter residents. Please keep it warm until we arrive.",
  },
  {
    id: 3,
    food_id: 2,
    recipient: "Amina Begum",
    quantity: 10,
    status: "rejected",
    message: "",
  },
];

let members = [
  {
    id: 1,
    name: "Star Kitchen",
    email: "donor@demo.com",
    role: "donor",
    status: "active",
    phone: "01711223344",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
  },
  {
    id: 2,
    name: "Daily Oven Bakery",
    email: "oven@demo.com",
    role: "donor",
    status: "active",
    phone: "01822334455",
    address: "Plot 7, Gulshan Avenue, Dhaka",
  },
  {
    id: 3,
    name: "Metro Events",
    email: "events@demo.com",
    role: "donor",
    status: "active",
    phone: "01933445566",
    address: "Level 4, Banani Tower, Dhaka",
  },
  {
    id: 4,
    name: "Amina Begum",
    email: "recipient@demo.com",
    role: "recipient",
    status: "active",
    phone: "01712345678",
    address: "Flat 3B, Mirpur 10, Dhaka",
  },
  {
    id: 5,
    name: "Hope Foundation",
    email: "hope@demo.com",
    role: "recipient",
    status: "active",
    phone: "01755667788",
    address: "12 Uttara Sector 7, Dhaka",
  },
  {
    id: 6,
    name: "Nasrin Akter",
    email: "nasrin@demo.com",
    role: "recipient",
    status: "suspended",
    phone: "01644556677",
    address: "House 9, Mohammadpur, Dhaka",
  },
  {
    id: 7,
    name: "Moderator Rafi",
    email: "mod@demo.com",
    role: "moderator",
    status: "active",
    phone: "01788990011",
    address: "SharePlate Office, Dhaka",
  },
  {
    id: 8,
    name: "Admin Nusrat",
    email: "admin@demo.com",
    role: "administrator",
    status: "active",
    phone: "01799887766",
    address: "SharePlate Office, Dhaka",
  },
];

let current_recipient_name = "Amina Begum";

let current_moderator_name = "Moderator Rafi";

let reports = [
  {
    id: 1,
    food_id: 2,
    reason: "Looks old in the photo",
    status: "pending",
    reported_by: "Amina Begum",
  },
  {
    id: 2,
    food_id: 1,
    reason: "Wrong pickup area",
    status: "pending",
    reported_by: "Hope Foundation",
  },
  {
    id: 3,
    food_id: 3,
    reason: "Duplicate listing",
    status: "resolved",
    reported_by: "Nasrin Akter",
  },
];

let delete_requests = [];

let announcements = [
  {
    id: 1,
    title: "Welcome to SharePlate",
    message: "SharePlate is now open in Dhaka. Thank you for sharing food.",
    date: daysFromToday(-1),
  },
];

let roles = [
  { id: 1, name: "donor", permissions: "Create listings", custom: false },
  {
    id: 2,
    name: "recipient",
    permissions: "Request food, Report listings",
    custom: false,
  },
  { id: 3, name: "moderator", permissions: "Review reports", custom: false },
  {
    id: 4,
    name: "administrator",
    permissions: "Manage users, Delete listings, Post announcements",
    custom: false,
  },
];

let storage_key = "shareplate_data";

function saveData() {
  try {
    let all = {
      foods: foods,
      requests: requests,
      users: users,
      members: members,
      reports: reports,
      delete_requests: delete_requests,
      announcements: announcements,
      roles: roles,
    };
    localStorage.setItem(storage_key, JSON.stringify(all));
  } catch (error) {
  }
}

function loadData() {
  try {
    let text = localStorage.getItem(storage_key);
    if (text === null) {
      return;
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
  }
}
loadData();

let user_key = "shareplate_user";

function setLoggedInEmail(email) {
  try {
    localStorage.setItem(user_key, email);
  } catch (error) {
  }
}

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

// Show/Hide Password
function togglePassword(id) {
    let field = document.getElementById(id);
    field.type = (field.type === "password") ? "text" : "password";
}

let isEditing = false;
let editIndex = -1;

let form = document.getElementById("myForm");
let successMsg = document.getElementById("successMsg");

// Load saved data from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];
renderTable();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let fname = fnameInput.value.trim();
    let lname = lnameInput.value.trim();
    let email = emailInput.value.trim();
    let phone = phoneInput.value.trim();
    let password = passwordInput.value.trim();
    let cpassword = cpasswordInput.value.trim();

    let valid = true;

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let phonePattern = /^[0-9]{10}$/;

    fnameError.style.display = fname.length < 2 ? "block" : "none";
    lnameError.style.display = lname.length < 2 ? "block" : "none";
    emailError.style.display = !email.match(emailPattern) ? "block" : "none";
    phoneError.style.display = !phone.match(phonePattern) ? "block" : "none";
    passwordError.style.display = password.length < 6 ? "block" : "none";
    cpasswordError.style.display = password !== cpassword ? "block" : "none";

    if (fname.length < 2 || lname.length < 2 || !email.match(emailPattern) ||
        !phone.match(phonePattern) || password.length < 6 || password !== cpassword) {
        return;
    }

    // Alert popup
    alert(
        "Form Submitted Successfully!\n\n" +
        "First Name: " + fname + "\n" +
        "Last Name: " + lname + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Password: " + password
    );

    let userData = { fname, lname, email, phone, password };

    if (isEditing) {
        users[editIndex] = userData;
        isEditing = false;
        editIndex = -1;
        submitBtn.innerText = "Submit";
    } else {
        users.push(userData);
    }

    localStorage.setItem("users", JSON.stringify(users));

    renderTable();

    successMsg.style.display = "block";
    setTimeout(() => successMsg.style.display = "none", 2000);

    form.reset();
});

function renderTable() {
    let table = document.getElementById("dataTable");

    // Clear existing rows except header
    table.innerHTML = `<tr>
                <th>F.Name</th>
                <th>L.Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Password</th>
                <th>Edit</th>
                <th>Delete</th>
            </tr>`;

    users.forEach((user, index) => {
        let row = table.insertRow(-1);

        row.insertCell(0).innerHTML = user.fname;
        row.insertCell(1).innerHTML = user.lname;
        row.insertCell(2).innerHTML = user.email;
        row.insertCell(3).innerHTML = user.phone;
        row.insertCell(4).innerHTML = user.password;

        // Edit button
        row.insertCell(5).innerHTML =
            <button class="edit-btn" onclick="editRow(${index})">Edit</button>;

        // Delete button
        row.insertCell(6).innerHTML =
            <button class="delete-btn" onclick="deleteRow(${index})">Delete</button>;
    });
}

function editRow(index) {
    let user = users[index];

    fnameInput.value = user.fname;
    lnameInput.value = user.lname;
    emailInput.value = user.email;
    phoneInput.value = user.phone;
    passwordInput.value = user.password;
    cpasswordInput.value = user.password;

    isEditing = true;
    editIndex = index;
    submitBtn.innerText = "Update";
}

function deleteRow(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        users.splice(index, 1);
        localStorage.setItem("users", JSON.stringify(users));
        renderTable();
    }
}

// Shortcuts
const fnameInput = document.getElementById("fname");
const lnameInput = document.getElementById("lname");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const cpasswordInput = document.getElementById("cpassword");

const fnameError = document.getElementById("fnameError");
const lnameError = document.getElementById("lnameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const cpasswordError = document.getElementById("cpasswordError");

const submitBtn = document.getElementById("submitBtn");
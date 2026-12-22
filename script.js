const searchInput = document.getElementById("searchInput");
const userList = document.getElementById("userList");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
const retryBtn = document.getElementById("retryBtn");

let users = [];
async function fetchUsers() {
    try {
        searchInput.disabled = true;
        resetBtn.disabled = true;
        retryBtn.hidden = true;

        message.textContent = "Loading users...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        users = await response.json();

        searchInput.value = "";
        displayUsers(users);

        searchInput.disabled = false;
        resetBtn.disabled = false;

        message.textContent =
            `${users.length} users loaded successfully`;

    } catch (error) {
        message.textContent = "Unable to load users";

        retryBtn.hidden = false;

        console.error(error);
    }
}
function displayUsers(userData) {
    userList.innerHTML = "";

    userData.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        const name = document.createElement("h2");
        name.textContent = user.name;

        const email = document.createElement("p");
        email.textContent = `Email: ${user.email}`;

        const city = document.createElement("p");
        city.textContent = `City: ${user.address.city}`;
          const phone = document.createElement("p");
        phone.textContent = `Phone:${user.phone}`;

        const company = document.createElement("p");
        company.textContent = `Company: ${user.company.name}`;

        card.append(name, email, city, phone, company);

        userList.appendChild(card);
    });
}
searchInput.addEventListener("input", () => {

    const search = searchInput.value.toLowerCase().trim();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.address.city.toLowerCase().includes(search)||
        user.phone.toLowerCase().includes(search)||
        user.company.name.toLowerCase().includes(search)
    );

    displayUsers(filteredUsers);

    if (filteredUsers.length > 0) {
        message.textContent = `${filteredUsers.length} users found`;
    } else {
        message.textContent = "No user found";
    }

});
resetBtn.addEventListener("click", () => {
    searchInput.value = "";

    displayUsers(users);

    message.textContent = `${users.length} users found`;

    searchInput.focus();
});
retryBtn.addEventListener("click", () => {
    fetchUsers();
});
fetchUsers();
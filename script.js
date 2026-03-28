document.getElementById("loadDataBtn").addEventListener("click", fetchUsers);

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      const userList = document.getElementById("userList");
      userList.innerHTML = ""; // Clear old data

      data.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");
        userCard.innerHTML = `<strong>${user.name}</strong><br>Email: ${user.email}`;
        userList.appendChild(userCard);
      });
    })
    .catch(error => {
      console.error("Error fetching users:", error);
    });
}

const container = document.getElementById("user-container");

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        users.forEach(user => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <h2>${user.name}</h2>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
                <button onclick="toggleDetails(this)">View More</button>
                <div class="details" style="display:none;">
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                </div>
            `;

            container.appendChild(card);
        });
    })
    .catch(error => console.error("Error fetching users:", error));

function toggleDetails(button) {
    const details = button.nextElementSibling;
    const isVisible = details.style.display === "block";
    details.style.display = isVisible ? "none" : "block";
    button.textContent = isVisible ? "View More" : "Hide Details";
}

// Input Elements
const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const expiryDate = document.getElementById("expiryDate");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");
const totalProducts = document.getElementById("totalProducts");
const safeProducts = document.getElementById("safeProducts");
const warningProducts = document.getElementById("warningProducts");
const expiredProducts = document.getElementById("expiredProducts");
// Button Click
addBtn.addEventListener("click", function () {

    // Get Input Values
    const name = productName.value.trim();
    const qty = quantity.value.trim();
    const expiryValue = expiryDate.value;

    // Validation
    if (name === "" || qty === "" || expiryValue === "") {
        alert("⚠ Please fill all the fields.");
        return;
    }

    // Today's Date
    const today = new Date();

    // Selected Expiry Date
    const expiry = new Date(expiryValue);

    // Difference in milliseconds
    const difference = expiry - today;

    // Convert milliseconds to days
    const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

    let status = "";
    let statusClass = "";

    if (daysLeft < 0) {
        status = "🔴 Expired";
        statusClass = "expired";
    }
    else if (daysLeft <= 7) {
        status = "🟡 Expiring Soon";
        statusClass = "warning";
    }
    else {
        status = "🟢 Safe";
        statusClass = "safe";
    }

    // Create Product Card
const card = document.createElement("div");

card.classList.add("product-card");
card.classList.add(statusClass);

card.innerHTML = `
    <h3>📦 ${name}</h3>

    <p><strong>Quantity:</strong> ${qty}</p>

    <p><strong>Expiry Date:</strong> ${expiryValue}</p>

    <p><strong>Days Left:</strong> ${daysLeft}</p>

    <h4>${status}</h4>

   <button class="delete-btn">🗑 Delete</button>
`;

// Get Delete Button
const deleteBtn = card.querySelector(".delete-btn");

// Delete Event
deleteBtn.addEventListener("click", function () {
    card.remove();
    updateStats();
});

// Add Card to Page
productList.appendChild(card);
updateStats();

// Clear Inputs
productName.value = "";
quantity.value = "";
expiryDate.value = "";

});
// Live Search
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const searchValue = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(function(card){

        const productName = card.querySelector("h3").textContent.toLowerCase();

        if(productName.includes(searchValue)){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

});
function updateStats() {

    const cards = document.querySelectorAll(".product-card");

    totalProducts.textContent = cards.length;

    let safe = 0;
    let warning = 0;
    let expired = 0;

    cards.forEach(card => {

        if(card.classList.contains("safe")){
            safe++;
        }
        else if(card.classList.contains("warning")){
            warning++;
        }
        else if(card.classList.contains("expired")){
            expired++;
        }

    });

    safeProducts.textContent = safe;
    warningProducts.textContent = warning;
    expiredProducts.textContent = expired;

}
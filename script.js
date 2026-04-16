
let cart = [];
let totalAmount = 0;

function addItem(serviceName, price, btnElement) {
    // Check if the item is already in the cart array
    const itemIndex = cart.findIndex(item => item.name === serviceName);

    if (itemIndex === -1) {
        // --- ADDING ITEM ---
        cart.push({ name: serviceName, price: price });
        totalAmount += price;

        // Change button text and icon
        btnElement.innerHTML = `Remove Item <ion-icon name="remove-circle-outline"></ion-icon>`;
        btnElement.style.backgroundColor = "#e74c3c"; // Optional: Change to red
    } else {
        // --- REMOVING ITEM ---
        cart.splice(itemIndex, 1);
        totalAmount -= price;

        // Change button back to Add
        btnElement.innerHTML = `Add Item <ion-icon name="add-circle-outline"></ion-icon>`;
        btnElement.style.backgroundColor = ""; // Reset to original color
    }

    renderCart();
}

function renderCart() {
    const tableBody = document.querySelector("#cartTable tbody");
    const totalSpan = document.getElementById("total");

    // Clear the table to prevent duplicates
    tableBody.innerHTML = "";

    // Loop through cart and create rows
    cart.forEach((item, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
            </tr>`;
        tableBody.innerHTML += row;
    });

    // Update the Total Price
    totalSpan.innerText = totalAmount;
}



function submitForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // Basic validation
  if (name === "" || email === "" || phone === "") {
    alert("Please fill all fields!");
    return;
  }

  // Show success message
  document.getElementById("successMsg").style.display = "block";

  // Optional: clear form
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
}
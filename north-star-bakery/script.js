
// ==========================================
// NORTH STAR BAKERY - JAVASCRIPT
// ==========================================


// ==========================================
// 1. BAKERY PRODUCT DATA
// ==========================================

// Array containing the available bakery products.
const bakeryProducts = [
    { id: 1, name: "Fresh Breads" },
    { id: 2, name: "Signature Loaf" },
    { id: 3, name: "Pastries" },
    { id: 4, name: "Custom Cakes" }
];


// ==========================================
// 2. SAVED ORDER AND LOCAL STORAGE
// ==========================================

const storageKey = "northStarSavedOrder";

// Load previously saved products from localStorage.
let savedOrder = [];

try {
    const storedOrder = JSON.parse(localStorage.getItem(storageKey));

    if (Array.isArray(storedOrder)) {
        savedOrder = storedOrder.filter(savedItem =>
            bakeryProducts.some(product => product.id === savedItem.id)
        ).map(savedItem =>
            bakeryProducts.find(product => product.id === savedItem.id)
        );
    }
} catch (error) {
    savedOrder = [];
}

// Save the current order in the browser.
function saveOrder() {
    localStorage.setItem(storageKey, JSON.stringify(savedOrder));
}


// ==========================================
// 3. ADD PRODUCTS TO THE SAVED ORDER
// ==========================================

function addProduct() {
    const select = document.getElementById("product-select");
    const message = document.getElementById("order-message");

    const product = bakeryProducts.find(item =>
        item.name === select.value
    );

    // Check whether an item was selected.
    if (!product) {
        message.textContent = "Please select a bakery item first.";
        return;
    }

    // Prevent duplicate products.
    if (savedOrder.some(item => item.id === product.id)) {
        message.textContent = "This item is already in your order.";
        return;
    }

    // Add the product and update the saved order.
    savedOrder.push(product);

    saveOrder();
    displayOrder();

    message.textContent = product.name + " added to your order!";

    select.value = "";
}


// ==========================================
// 4. DISPLAY THE SAVED ORDER
// ==========================================

function displayOrder() {
    const orderList = document.getElementById("saved-order");

    // Only run this function on the Products page.
    if (!orderList) return;

    orderList.innerHTML = "";

    if (savedOrder.length === 0) {
        orderList.textContent = "Your saved order is empty.";
        return;
    }

    savedOrder.forEach(product => {
        const listItem = document.createElement("li");
        const removeButton = document.createElement("button");

        listItem.textContent = product.name + " ";

        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            removeProduct(product.id);
        });

        listItem.appendChild(removeButton);
        orderList.appendChild(listItem);
    });
}


// ==========================================
// 5. REMOVE PRODUCTS FROM THE ORDER
// ==========================================

function removeProduct(productId) {
    savedOrder = savedOrder.filter(
        item => item.id !== productId
    );

    saveOrder();
    displayOrder();

    document.getElementById("order-message").textContent =
        "Item removed from your order.";
}


// ==========================================
// 6. CLEAR THE ENTIRE SAVED ORDER
// ==========================================

function clearOrder() {
    savedOrder = [];

    saveOrder();
    displayOrder();

    document.getElementById("order-message").textContent =
        "Your saved order has been cleared.";
}


// ==========================================
// 7. CONNECT THE ORDER BUTTONS
// ==========================================

const addButton = document.getElementById("add-product");
const clearButton = document.getElementById("clear-order");

if (addButton) {
    addButton.addEventListener("click", addProduct);
}

if (clearButton) {
    clearButton.addEventListener("click", clearOrder);
}

// Restore and display saved products when the page loads.
displayOrder();


// ==========================================
// 8. CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    // List of required form fields.
    const fields = [
        "name",
        "email",
        "pickup-date",
        "request-type",
        "item-details"
    ];

    // Check one field and display its validation message.
    function validateField(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + "-error");

        if (!field || !errorElement) return false;

        const value = field.value.trim();
        let message = "";

        if (value === "") {
            message = "This field is required.";
        }

        else if (fieldId === "name" && value.length < 2) {
            message = "Please enter at least 2 characters.";
        }

        else if (
            fieldId === "email" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
            message = "Please enter a valid email address.";
        }

        // Display the error next to the field.
        errorElement.textContent = message;

        field.setAttribute(
            "aria-invalid",
            message ? "true" : "false"
        );

        return message === "";
    }


    // Validate fields as the customer enters information.
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);

        if (field) {
            field.addEventListener("input", function() {
                validateField(fieldId);
            });

            field.addEventListener("change", function() {
                validateField(fieldId);
            });
        }
    });


    // Handle the contact form submission.
    contactForm.addEventListener("submit", function(event) {

        // Prevent the form from submitting.
        event.preventDefault();

        let formIsValid = true;

        // Check every required field.
        fields.forEach(fieldId => {
            if (!validateField(fieldId)) {
                formIsValid = false;
            }
        });

        const formMessage = document.getElementById("form-message");

        if (!formIsValid) {
            formMessage.textContent =
                "Please correct the highlighted fields before continuing.";
        } else {
            formMessage.textContent =
                "Your information passed validation! This demonstration form does not send an actual order.";
        }
    });
}

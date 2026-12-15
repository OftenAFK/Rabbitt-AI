
// ==========================================
// NOVA WEAR - INVENTORY MANAGEMENT SYSTEM
// Frontend Demo using HTML, CSS and JavaScript
// ==========================================


// 1. SAMPLE PRODUCT DATA

let products = JSON.parse(localStorage.getItem("novaProducts")) || [
    {
        id: 1,
        name: "Classic Oversized T-Shirt",
        sku: "NW-001",
        category: "T-Shirts",
        price: 799,
        stock: 25
    },
    {
        id: 2,
        name: "Slim Fit Denim Jeans",
        sku: "NW-002",
        category: "Jeans",
        price: 1499,
        stock: 18
    },
    {
        id: 3,
        name: "Premium Cotton Hoodie",
        sku: "NW-003",
        category: "Hoodies",
        price: 1999,
        stock: 4
    },
    {
        id: 4,
        name: "Urban Bomber Jacket",
        sku: "NW-004",
        category: "Jackets",
        price: 2499,
        stock: 12
    },
    {
        id: 5,
        name: "Street Style Sneakers",
        sku: "NW-005",
        category: "Sneakers",
        price: 2999,
        stock: 0
    },
    {
        id: 6,
        name: "Minimal Leather Wallet",
        sku: "NW-006",
        category: "Accessories",
        price: 599,
        stock: 5
    }
];


// 2. SAVE DATA IN LOCAL STORAGE

function saveData() {
    localStorage.setItem("novaProducts", JSON.stringify(products));
}


// 3. GET PRODUCT STATUS

function getStatus(stock) {
    if (stock === 0) {
        return `<span class="status out-stock">Out of Stock</span>`;
    }

    if (stock <= 5) {
        return `<span class="status low-stock">Low Stock</span>`;
    }

    return `<span class="status in-stock">In Stock</span>`;
}


// 4. FORMAT CURRENCY

function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}


// 5. UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    let totalProducts = products.length;

    let totalStock = products.reduce(
        (sum, product) => sum + product.stock, 0
    );

    let lowStock = products.filter(
        product => product.stock > 0 && product.stock <= 5
    ).length;

    let outStock = products.filter(
        product => product.stock === 0
    ).length;

    let inventoryValue = products.reduce(
        (sum, product) => sum + (product.price * product.stock), 0
    );

    document.getElementById("total-products").textContent = totalProducts;

    document.getElementById("total-stock").textContent = totalStock;

    document.getElementById("low-stock").textContent = lowStock;

    document.getElementById("inventory-value").textContent =
        formatCurrency(inventoryValue);

    document.getElementById("stock-products-count").textContent =
        totalProducts;

    document.getElementById("inventory-total").textContent = totalStock;

    document.getElementById("inventory-low").textContent = lowStock;

    document.getElementById("inventory-out").textContent = outStock;

    document.getElementById("analytics-value").textContent =
        formatCurrency(inventoryValue);
}


// 6. DISPLAY DASHBOARD PRODUCTS

function displayDashboardProducts() {

    let tbody = document.getElementById("dashboard-products");

    tbody.innerHTML = products.slice(0, 5).map(product => `
        <tr>
            <td class="product-name">${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.sku)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td>${getStatus(product.stock)}</td>
        </tr>
    `).join("");
}


// 7. DISPLAY ALL PRODUCTS

function displayProducts(search = "") {

    let tbody = document.getElementById("products-table");

    let filteredProducts = products.filter(product => {

        let text = (
            product.name + " " +
            product.sku + " " +
            product.category
        ).toLowerCase();

        return text.includes(search.toLowerCase());

    });

    if (filteredProducts.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center">
                    No products found.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredProducts.map(product => `
        <tr>
            <td class="product-name">${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.sku)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td>${getStatus(product.stock)}</td>
            <td>
                <div class="action-buttons">
                    <button onclick="editProduct(${product.id})">Edit</button>
                    <button onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");
}


// Escape user-entered text before inserting it into HTML.

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// 8. DISPLAY INVENTORY

function displayInventory() {

    let tbody = document.getElementById("inventory-table");

    tbody.innerHTML = products.map(product => `
        <tr>
            <td class="product-name">${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.sku)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${product.stock} Units</td>
            <td>${getStatus(product.stock)}</td>
            <td>
                <div class="action-buttons">
                    <button onclick="changeStock(${product.id}, 1)">+1</button>
                    <button onclick="changeStock(${product.id}, -1)">-1</button>
                </div>
            </td>
        </tr>
    `).join("");
}


// 9. CHANGE STOCK QUANTITY

function changeStock(id, amount) {

    let product = products.find(p => p.id === id);

    if (!product) return;

    if (product.stock + amount < 0) {
        alert("Stock cannot be negative!");
        return;
    }

    product.stock += amount;

    saveData();
    refreshUI();
}


// 10. OPEN PRODUCT MODAL

function openProductModal() {

    document.getElementById("product-form").reset();

    document.getElementById("product-id").value = "";

    document.getElementById("modal-title").textContent = "Add Product";

    document.getElementById("product-modal").classList.add("show");
}


// 11. CLOSE PRODUCT MODAL

function closeProductModal() {

    document.getElementById("product-modal").classList.remove("show");
}


// 12. ADD OR UPDATE PRODUCT

document.getElementById("product-form").addEventListener("submit", function(e) {

    e.preventDefault();

    let id = document.getElementById("product-id").value;

    let name = document.getElementById("product-name").value.trim();

    let sku = document.getElementById("product-sku").value.trim();

    let category = document.getElementById("product-category").value;

    let price = Number(document.getElementById("product-price").value);

    let stock = Number(document.getElementById("product-stock").value);

    if (!name || !sku || !Number.isFinite(price) ||
        !Number.isFinite(stock) || price < 0 || stock < 0) {
        alert("Please enter valid product details.");
        return;
    }

    let duplicateSKU = products.some(product =>
        product.sku.toLowerCase() === sku.toLowerCase() &&
        product.id !== Number(id)
    );

    if (duplicateSKU) {
        alert("This SKU already exists!");
        return;
    }

    if (id) {

        let product = products.find(p => p.id === Number(id));

        if (!product) return;

        product.name = name;
        product.sku = sku;
        product.category = category;
        product.price = price;
        product.stock = stock;

        alert("Product updated successfully!");

    } else {

        let newProduct = {
            id: Date.now(),
            name,
            sku,
            category,
            price,
            stock
        };

        products.push(newProduct);

        alert("Product added successfully!");
    }

    saveData();
    refreshUI();
    closeProductModal();

});


// 13. EDIT PRODUCT

function editProduct(id) {

    let product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("product-id").value = product.id;

    document.getElementById("product-name").value = product.name;

    document.getElementById("product-sku").value = product.sku;

    document.getElementById("product-category").value = product.category;

    document.getElementById("product-price").value = product.price;

    document.getElementById("product-stock").value = product.stock;

    document.getElementById("modal-title").textContent = "Edit Product";

    document.getElementById("product-modal").classList.add("show");
}


// 14. DELETE PRODUCT

function deleteProduct(id) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    products = products.filter(product => product.id !== id);

    saveData();
    refreshUI();

    alert("Product deleted successfully!");
}


// 15. SEARCH PRODUCTS

document.getElementById("search-product").addEventListener("input", function() {

    displayProducts(this.value);

});


// 16. PAGE NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    let selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    let selectedLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    document.getElementById("current-page").textContent =
        selectedLink ? selectedLink.textContent.trim() : pageId;

    refreshUI();
}


// Navigation click events

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        showPage(this.dataset.page);

    });

});


// 17. CSV EXPORT

function exportCSV() {

    let headers = [
        "Product Name",
        "SKU",
        "Category",
        "Price",
        "Stock"
    ];

    let rows = products.map(product => [
        product.name,
        product.sku,
        product.category,
        product.price,
        product.stock
    ]);

    let csv = [headers, ...rows].map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");

    let blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;
    link.download = "nova-wear-inventory.csv";

    link.click();

    URL.revokeObjectURL(url);
}


// 18. AI ASSISTANT - DEMO RESPONSES

function usePrompt(prompt) {

    document.getElementById("prompt-input").value = prompt;

    sendPrompt();
}


function sendPrompt() {

    let input = document.getElementById("prompt-input");

    let message = input.value.trim();

    if (!message) return;

    let chat = document.getElementById("chat-messages");

    chat.innerHTML += `
        <div class="user-message">
            ${escapeHTML(message)}
        </div>
    `;

    let response = getAIResponse(message);

    chat.innerHTML += `
        <div class="bot-message">
            ${response}
        </div>
    `;

    input.value = "";

    chat.scrollTop = chat.scrollHeight;

}


// 19. SIMULATED AI LOGIC

function getAIResponse(message) {

    let query = message.toLowerCase();

    // Low stock products

    if (query.includes("low stock")) {

        let lowProducts = products.filter(
            p => p.stock > 0 && p.stock <= 5
        );

        if (lowProducts.length === 0) {
            return "Great! There are currently no low-stock products.";
        }

        return `
            <strong>Low Stock Products:</strong><br><br>
            ${lowProducts.map(p =>
                `• ${escapeHTML(p.name)} - ${p.stock} units`
            ).join("<br>")}
            <br><br>Please consider restocking these products.
        `;
    }


    // Out of stock products

    if (query.includes("out of stock")) {

        let outProducts = products.filter(p => p.stock === 0);

        if (outProducts.length === 0) {
            return "There are currently no out-of-stock products.";
        }

        return `
            <strong>Out of Stock Products:</strong><br><br>
            ${outProducts.map(p =>
                `• ${escapeHTML(p.name)}`
            ).join("<br>")}
        `;
    }


    // Inventory value

    if (
        query.includes("inventory value") ||
        query.includes("total value")
    ) {

        let value = products.reduce(
            (sum, p) => sum + (p.price * p.stock), 0
        );

        return `
            The current inventory value is
            <strong>${formatCurrency(value)}</strong>.
            <br><br>This is calculated using product price × available stock.
        `;
    }


    // Total products

    if (
        query.includes("total products") ||
        query.includes("how many products")
    ) {

        return `
            Your store currently has
            <strong>${products.length} products</strong>
            across all categories.
        `;
    }


    // Total stock

    if (query.includes("total stock")) {

        let total = products.reduce(
            (sum, p) => sum + p.stock, 0
        );

        return `
            Your store currently has
            <strong>${total} units</strong>
            available in inventory.
        `;
    }


    // Add stock to a product

    if (query.includes("add") && query.includes("unit")) {

        let match = query.match(/add\s+(\d+)\s+units?\s+to\s+(.+)/);

        if (match) {

            let quantity = Number(match[1]);

            let productName = match[2].trim();

            let product = products.find(p =>
                p.name.toLowerCase().includes(productName) ||
                productName.includes(p.name.toLowerCase())
            );

            if (product) {

                product.stock += quantity;

                saveData();
                refreshUI();

                return `
                    Successfully added <strong>${quantity} units</strong>
                    to <strong>${escapeHTML(product.name)}</strong>.
                    <br><br>
                    New stock quantity: <strong>${product.stock} units</strong>.
                `;
            }

            return "I couldn't find that product. Please check the product name.";
        }
    }


    // Show all products

    if (
        query.includes("show all products") ||
        query.includes("list products")
    ) {

        return `
            <strong>Product List:</strong><br><br>
            ${products.map(p =>
                `• ${escapeHTML(p.name)} - ${p.stock} units`
            ).join("<br>")}
        `;
    }


    return `
        I can help you with:<br><br>
        • Low-stock products<br>
        • Out-of-stock products<br>
        • Total inventory value<br>
        • Total product count<br>
        • Adding stock quantities<br>
        • Showing all products<br><br>
        Try one of these commands!
    `;
}


// Allow Enter key to send AI prompt

document.getElementById("prompt-input").addEventListener("keydown", function(e) {

    if (e.key === "Enter") {
        sendPrompt();
    }

});


// 20. REFRESH ALL UI COMPONENTS

function refreshUI() {

    updateDashboard();

    displayDashboardProducts();

    displayProducts(
        document.getElementById("search-product").value
    );

    displayInventory();

}


// 21. INITIALIZE APPLICATION

saveData();

refreshUI();

console.log("NOVA Wear Inventory System Loaded Successfully!");

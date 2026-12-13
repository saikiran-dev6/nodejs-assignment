
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const ordersFile = path.join(__dirname, "orders.json");

app.use(express.urlencoded({ extended: false }));

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display input page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Generate bill
app.post("/bill", (req, res) => {

    const studentName = String(
        req.body.studentName || ""
    ).trim();

    const biryani = Number(req.body.biryani);
    const dosa = Number(req.body.dosa);
    const tea = Number(req.body.tea);

    const quantities = [biryani, dosa, tea];

    // Validate input
    if (!studentName || quantities.some(q =>
        !Number.isInteger(q) || q < 0 || q > 100
    )) {
        return res.status(400).send(
            'Invalid input. <a href="/">Try again</a>'
        );
    }

    if (biryani + dosa + tea === 0) {
        return res.status(400).send(
            'Select at least one item. <a href="/">Go back</a>'
        );
    }

    const items = [
        { name: "Veg biryani", price: 120, qty: biryani },
        { name: "Masala dosa", price: 60, qty: dosa },
        { name: "Tea", price: 15, qty: tea }
    ].filter(item => item.qty > 0);

    // Bill calculation
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    const gst = Number((subtotal * 0.05).toFixed(2));
    const total = Number((subtotal + gst).toFixed(2));

    // Read previous orders
    let orders = [];

    if (fs.existsSync(ordersFile)) {
        orders = JSON.parse(
            fs.readFileSync(ordersFile, "utf8")
        );
    }

    const orderId = "ORD-" + (1001 + orders.length);

    const order = {
        orderId,
        studentName,
        items,
        subtotal,
        gst,
        total,
        date: new Date().toISOString()
    };

    // Save order
    orders.push(order);

    fs.writeFileSync(
        ordersFile,
        JSON.stringify(orders, null, 2)
    );

    // Generate item rows
    const itemRows = items.map(item => `
        <div class="row">
            <span>${item.name} × ${item.qty}</span>
            <span>₹${(item.price * item.qty).toFixed(2)}</span>
        </div>
    `).join("");

    // Display bill
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Canteen Bill</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f2f2f2;
                    padding: 40px 15px;
                }

                .bill {
                    max-width: 400px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 12px;
                    box-shadow: 0 2px 10px #ddd;
                }

                h2 {
                    margin: 0;
                }

                .row {
                    display: flex;
                    justify-content: space-between;
                    margin: 12px 0;
                }

                hr {
                    border: 0;
                    border-top: 1px solid #ddd;
                }

                .success {
                    color: green;
                }

                a {
                    color: #2563eb;
                    text-decoration: none;
                }
            </style>
        </head>

        <body>
            <div class="bill">
                <h2>Bill ${orderId}</h2>
                <p>${escapeHtml(studentName)}</p>

                ${itemRows}

                <hr>

                <div class="row">
                    <span>Subtotal</span>
                    <span>₹${subtotal.toFixed(2)}</span>
                </div>

                <div class="row">
                    <span>GST 5%</span>
                    <span>₹${gst.toFixed(2)}</span>
                </div>

                <hr>

                <div class="row">
                    <strong>Total</strong>
                    <strong>₹${total.toFixed(2)}</strong>
                </div>

                <p class="success">✓ Order saved</p>

                <a href="/">New order</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

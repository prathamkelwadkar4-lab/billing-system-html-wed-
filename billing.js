// =======================
// BILLING SYSTEM PART-1
// =======================

// Customers
let customers = JSON.parse(localStorage.getItem("customers")) || [];

// Products
let products = JSON.parse(localStorage.getItem("products")) || [];

// Bills
let bills = JSON.parse(localStorage.getItem("bills")) || [];

// Bill Number
document.getElementById("billNo").value = bills.length + 1001;

// Today Date
document.getElementById("billDate").value =
new Date().toISOString().split("T")[0];

// ----------------------------
// Load Customers
// ----------------------------

const customerSelect = document.getElementById("customer");

customers.forEach(c => {

    customerSelect.innerHTML +=
    `<option value="${c.id}">
        ${c.name}
    </option>`;

});

// ----------------------------
// Customer Mobile Auto Fill
// ----------------------------

customerSelect.addEventListener("change", function(){

    let customer =
    customers.find(c=>c.id==this.value);

    if(customer){

        document.getElementById("mobile").value =
        customer.mobile;

    }

});

// ----------------------------
// Load Products
// ----------------------------

const productSelect =
document.getElementById("product");

products.forEach(p=>{

    productSelect.innerHTML +=
    `<option value="${p.id}">
        ${p.name}
    </option>`;

});

// ----------------------------
// Auto Price
// ----------------------------

productSelect.addEventListener("change",function(){

    let product =
    products.find(p=>p.id==this.value);

    if(product){

        document.getElementById("price").value =
        product.price;

        calculateBill();

    }

});

// ----------------------------
// Qty Change
// ----------------------------

document.getElementById("qty")
.addEventListener("input",calculateBill);

document.getElementById("discount")
.addEventListener("input",calculateBill);

// ----------------------------
// Calculate Bill
// ----------------------------

function calculateBill(){

    let price =
    parseFloat(document.getElementById("price").value)||0;

    let qty =
    parseInt(document.getElementById("qty").value)||1;

    let discount =
    parseFloat(document.getElementById("discount").value)||0;

    let total =
    price*qty;

    let gst =
    total*18/100;

    let grand =
    total+gst;

    grand =
    grand-(grand*discount/100);

    document.getElementById("total").value =
    total.toFixed(2);

    document.getElementById("gst").value =
    gst.toFixed(2);

    document.getElementById("grandTotal").value =
    grand.toFixed(2);

}
// ==============================
// BILLING SYSTEM PART-2
// ==============================

// Generate Bill
document.getElementById("billForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const bill = {
        billNo: document.getElementById("billNo").value,
        date: document.getElementById("billDate").value,
        customer: document.getElementById("customer").options[document.getElementById("customer").selectedIndex].text,
        mobile: document.getElementById("mobile").value,
        product: document.getElementById("product").options[document.getElementById("product").selectedIndex].text,
        price: document.getElementById("price").value,
        qty: document.getElementById("qty").value,
        total: document.getElementById("total").value,
        gst: document.getElementById("gst").value,
        discount: document.getElementById("discount").value,
        grandTotal: document.getElementById("grandTotal").value
    };

    bills.push(bill);

    localStorage.setItem("bills", JSON.stringify(bills));

    showPreview(bill);

    loadBills();

    alert("Bill Generated Successfully");

    document.getElementById("billForm").reset();

    document.getElementById("billNo").value = bills.length + 1001;

    document.getElementById("billDate").value =
    new Date().toISOString().split("T")[0];

});

// -----------------------
// Bill Preview
// -----------------------

function showPreview(bill){

    document.getElementById("pBillNo").innerHTML = bill.billNo;
    document.getElementById("pDate").innerHTML = bill.date;
    document.getElementById("pCustomer").innerHTML = bill.customer;
    document.getElementById("pMobile").innerHTML = bill.mobile;
    document.getElementById("pProduct").innerHTML = bill.product;
    document.getElementById("pPrice").innerHTML = "₹" + bill.price;
    document.getElementById("pQty").innerHTML = bill.qty;
    document.getElementById("pTotal").innerHTML = "₹" + bill.total;
    document.getElementById("pGST").innerHTML = "₹" + bill.gst;
    document.getElementById("pDiscount").innerHTML = bill.discount + "%";
    document.getElementById("pGrandTotal").innerHTML = "₹" + bill.grandTotal;

}

// -----------------------
// Load Bills
// -----------------------

function loadBills(){

    let tbody =
    document.getElementById("billHistory");

    tbody.innerHTML = "";

    bills.forEach((bill,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${bill.billNo}</td>

            <td>${bill.date}</td>

            <td>${bill.customer}</td>

            <td>${bill.product}</td>

            <td>${bill.qty}</td>

            <td>₹${bill.grandTotal}</td>

            <td>

                <button
                onclick="deleteBill(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// -----------------------
// Delete Bill
// -----------------------

function deleteBill(index){

    if(confirm("Delete this Bill?")){

        bills.splice(index,1);

        localStorage.setItem(
        "bills",
        JSON.stringify(bills));

        loadBills();

    }

}

// -----------------------
// Search Bills
// -----------------------

function searchBills(){

    let input =
    document.getElementById("searchBill")
    .value
    .toLowerCase();

    let rows =
    document.querySelectorAll("#billHistory tr");

    rows.forEach(row=>{

        let text =
        row.innerText.toLowerCase();

        row.style.display =
        text.includes(input) ? "" : "none";

    });

}

// -----------------------
// Print Bill
// -----------------------

function printBill(){

    window.print();

}

// -----------------------
// PDF Download
// -----------------------

function downloadPDF(){

    window.print();

} 

// -----------------------
// First Load
// -----------------------

function printBill() {

    let printContents = document.getElementById("billPreview").innerHTML;

    let originalContents = document.body.innerHTML;

    document.body.innerHTML = `
        <html>
        <head>
            <title>Print Bill</title>

            <style>

                body{
                    font-family:Arial;
                    margin:30px;
                }

                h2{
                    text-align:center;
                }

                table{
                    width:100%;
                    border-collapse:collapse;
                }

                table,th,td{
                    border:1px solid black;
                }

                th,td{
                    padding:10px;
                    text-align:left;
                }

            </style>

        </head>

        <body>

            ${printContents}

        </body>

        </html>
    `;

    window.print();

    document.body.innerHTML = originalContents;

    location.reload();
}
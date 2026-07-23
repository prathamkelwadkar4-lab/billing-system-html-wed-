const form = document.getElementById("productForm");
const table = document.getElementById("productTable");

// Load products when page opens
window.onload = loadProducts;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const productName = document.getElementById("productName").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let product = {
        id: products.length + 1,
        name: productName,
        price: price,
        stock: stock
    };

    products.push(product);

    localStorage.setItem("products", JSON.stringify(products));

    form.reset();

    loadProducts();

    alert("Product Added Successfully");
});

function loadProducts() {

    let products = JSON.parse(localStorage.getItem("products")) || [];

    table.innerHTML = "";

    products.forEach(product => {

        table.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>₹${product.price}</td>
                <td>${product.stock}</td>
            </tr>
        `;
    });
}

function searchProduct() {

    let input = document.getElementById("searchProduct").value.toLowerCase();

    let table = document.getElementById("productTable");

    let tr = table.getElementsByTagName("tr");

    for (let i = 0; i < tr.length; i++) {

        let td = tr[i].getElementsByTagName("td");

        let found = false;

        for (let j = 0; j < td.length; j++) {

            if (td[j]) {

                let txt = td[j].textContent || td[j].innerText;

                if (txt.toLowerCase().indexOf(input) > -1) {
                    found = true;
                }
            }
        }

        tr[i].style.display = found ? "" : "none";
    }
}
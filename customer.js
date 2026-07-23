// Load Customers
let customers = JSON.parse(localStorage.getItem("customers")) || [];

let editIndex = -1;

// Show Customers
function displayCustomers() {

    const table = document.getElementById("customerTable");
    table.innerHTML = "";

    customers.forEach((customer, index) => {

        table.innerHTML += `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.mobile}</td>
            <td>${customer.email}</td>
            <td>${customer.address}</td>

            <td>
                <button onclick="editCustomer(${index})">
                    Edit
                </button>

                <button onclick="deleteCustomer(${index})">
                    Delete
                </button>
            </td>

        </tr>
        `;
    });

    localStorage.setItem("customers", JSON.stringify(customers));
}

// Add Customer
document.getElementById("customerForm").addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();

    if(name==="" || mobile===""){
        alert("Please Fill Required Fields");
        return;
    }

    if(editIndex==-1){

        customers.push({

            id: customers.length + 1,
            name,
            mobile,
            email,
            address

        });

        alert("Customer Added Successfully");

    }else{

        customers[editIndex].name = name;
        customers[editIndex].mobile = mobile;
        customers[editIndex].email = email;
        customers[editIndex].address = address;

        editIndex = -1;

        alert("Customer Updated Successfully");
    }

    this.reset();

    displayCustomers();

});

// Edit Customer
function editCustomer(index){

    editIndex = index;

    document.getElementById("name").value = customers[index].name;
    document.getElementById("mobile").value = customers[index].mobile;
    document.getElementById("email").value = customers[index].email;
    document.getElementById("address").value = customers[index].address;

}

// Delete Customer
function deleteCustomer(index){

    if(confirm("Delete this customer?")){

        customers.splice(index,1);

        // Reset IDs
        customers.forEach((c,i)=>{
            c.id = i + 1;
        });

        displayCustomers();

    }

}

// Search Customer
function searchCustomer(){

    let input = document
    .getElementById("searchCustomer")
    .value
    .toLowerCase();

    let rows = document.querySelectorAll("#customerTable tr");

    rows.forEach(row=>{

        let text = row.innerText.toLowerCase();

        if(text.includes(input)){

            row.style.display="";

        }else{

            row.style.display="none";

        }

    });

}

// First Load
displayCustomers();
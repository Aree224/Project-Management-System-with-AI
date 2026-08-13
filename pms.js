let products = [];

let sortState = {
    column: null,
    direction:'asc'
}

//lines of code to access html elements by the 'id' attribute
//accessing the elements by the id attribute the values required for a product to be entered in the table
const idInput = document.getElementById('prodID');
const nameInput = document.getElementById('prodName');
const categoryInput = document.getElementById('prodCategory');
const priceInput = document.getElementById('prodPrice');
const quantityInput = document.getElementById('prodQuantity');
const brandInput = document.getElementById('prodBrand');
const addBtn = document.getElementById('addbutton');
const tableBody = document.getElementById('tbody');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilter = document.getElementById('categoryFilter');
const barndFilter = document.getElementById('brandFilter');

//function to add the data of json file to html table
/*const table = document.getElementById("tbody");*/
fetch('./pms.json')
.then(res => res.json())
.then(data =>{
    products = data;
    renderTable(products);
});
    /*data?.forEach(
        product=>{
            console.log('product',product)
            table.innerHTML += `
            <tr>
            <td>${product.ID}</td>
            <td>${product.Name}</td>
            <td>${product.Category}</td>
            <td>${product.Price}</td>
            <td>${product.Quantity}</td>
            <td>${product.Brand}</td>
            <td><button>Edit</button><button>Delete</button></td>
            </tr>
            `;
        }
    )
} )*/


//function written to add the values in the input field to add the product in the table
addBtn.addEventListener('click', function(){
    const id = idInput.value.trim(); //trim() function removes extra space if any
    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();
    const price = priceInput.value.trim();
    const quantity = quantityInput.value.trim();
    const brand = brandInput.value.trim();
    //if function written to forbid adding a product in the table with incompelete reqired values
    if(!id|| !name || !category || !price || !quantity || !brand){
        alert('please fill in all the fields before adding product');
        return;
    }
    //function written so a new row is made with the respective values
    const row = document.createElement('tr');
    row.innerHTML = `
    <td>${id}</td>
    <td>${name}</td>
    <td>${category}</td>
    <td>${price}</td>
    <td>${quantity}</td>
    <td>${brand}</td>
    <td><button type="button" class="edit-btn">Edit</button><button type="button" class="delete-btn">Delete</button></td>
    `;
    //new row as a child in table body
    tableBody.appendChild(row);
    //function written to delete the row when we to by using the delete button
    row.querySelector('.delete-btn').addEventListener('click', function(){
        row.remove();
    });
    //function wriiten to edit the vales when we want to using the edit button
    row.querySelector('.edit-btn').addEventListener('click', function(){
        idInput.value = id;
        nameInput.value = name;
        categoryInput.value = category;
        priceInput.value = price;
        quantityInput.value = quantity;
        brandInput.value = brand;

        row.remove();
        idInput.focus();
    });
    //these lines of code empty the row once the product is added successfully
    //.value removes everything once the product is added, so the placeholder is again on the input field showing the message to add the product 
    idInput.value ='';
    nameInput.value = '';
    categoryInput.selectedIndex = 0;//<select>elements don't clear with .value = '' the way text inputs do — a dropdown always has some option selected. selectedIndex = 0 jumps back to the very first <option> in the list, effectively "resetting" it.
    priceInput.value = '';
    quantityInput.value = '';
    brandInput.value = '';
    idInput.focus();//Puts the blinking cursor back into the ID field
});

let sortState = { column: null, direction: 'asc' };

function filterProducts(data){
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedBrand = barndFilter.value;

    return data.filter(product => {
        const matchesSearch = 
        product.Name.toLowerCase().includes(searchText) ||
        product.Brand.toLowerCase().includes(searchText);
        
        const matchesCategory =
        selectedCategory === 'all' || product.Category === selectedCategory;

        const matchesBrand =
        selectedBrand === 'all' || product.Brand === selectedBrand;

        return matchesSearch && matchesCategory && matchesBrand;
    });
}

searchBtn.addEventListener('click', function (){
    const filtered = filterProducts(products);
    renderTable(sortProducts(filtered, sortState));
});

searchInput.addEventListener('input', function(){
    const filtered = filterProducts(products);
    renderTable(sortProducts(filtered, sortState));
});

categoryFilter.addEventListener('change', function(){
    const filtered = filterProducts(products);
    renderTable(sortProducts(filtered, sortState));
});

barndFilter.addEventListener('change', function(){
    const filtered = filterProducts(products);
    renderTable(sortProducts(filtered, sortState));
});

products.push({ ID: id, Name: name, Category: category, Price: Number(price), Quantity: Number(quantity), Brand: brand });
renderTable(sortProducts(filterProducts(products), sortState));












//product.sort((a, b)=>a.ID - b.ID);
//{
    //data?.forEach(
        //product=>{
            //console.log('product',product)
            //table.innerHTML += `
            //<tr>
            //<td>product.ID</td>
            //<tr>product.Name</td>
            //<tr>product.Category</td>
            //<tr>product.Price</td>
            //<tr>product.Quantity</td>
            //<tr>product.Category</td>
            //<tr>product.Brand</td>
            //</tr>
            //`;
        //}
    //)
//}
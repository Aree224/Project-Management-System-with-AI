// ---------- GLOBAL STATE ----------
//an empty string with the name product, it is avaliable to the entire script.
//It is empty [] for just the safe starting point.
//let is used, not const because products is reassigned multiple times throughout the code.
let products = [];

//sortState is an object which keeps the info/remembers which column is currently sorted and in which direction.
let sortState = {
    column: null, //it means no column is sorted rightnow,it is the starting state when the page first loads.
    direction: 'asc' //The default direction is asc, but once the column is clicked a second time handlesort() makes it desc as per our doings.
};

// ---------- ELEMENT REFERENCES ----------
//the input and button elements are accessed by their ids to be access data entered in them.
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
const brandFilter = document.getElementById('brandFilter');

// ---------- LOAD DATA ----------
//fetch function written to access data from json file and load it into the table.
fetch('./pms.json')
    .then(res => res.json())
    .then(data => {
        products = data;
        renderTable(products); // initial render, shows everything on page load.
    });

// ---------- ADD PRODUCT ----------
//function written to add products myself using the add buttonwhen we are adding te data.
addBtn.addEventListener('click', function () {
    const id = idInput.value.trim(); //read whatevere is typed in the input field
    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();
    const price = priceInput.value.trim();
    const quantity = quantityInput.value.trim();
    const brand = brandInput.value.trim();

    if (!id || !name || !category || !price || !quantity || !brand) {  //if function written to forbid adding a product into the table with incomplete values. 
        alert('please fill in all the fields before adding product');
        return;
    }

    products.push({ //pushes all the respective values of a product into table
        ID: id,
        Name: name,
        Category: category,
        Price: Number(price),
        Quantity: Number(quantity),
        Brand: brand
    });

    renderTable(sortProducts(filterProducts(products), sortState)); //makes the newly added product show up on the screen correctly sorted and filtered

    idInput.value = ''; //These lines of code till brandInput.value clears the form(all the input fields in my case) once the values/details of the product is successfully added
    nameInput.value = '';
    categoryInput.selectedIndex = 0;
    priceInput.value = '';
    quantityInput.value = '';
    brandInput.value = '';
    idInput.focus(); //moves the blinking text cursor back to the ID field atomatically once the product is added
});

// ---------- SORT ----------
//function to handle sort acc to whatever the user want and then set it back to the default settings 
function handleSort(column) {
    if (sortState.column === column) {
        sortState.direction = sortState.direction === 'asc' ? 'desc' : 'asc';
    } else {
        sortState.column = column;
        sortState.direction = 'asc';
    }
    renderTable(sortProducts(filterProducts(products), sortState));
}

//This function do the actual sorting work
//data is the array of product to sort(could be all of them or the already filtered)
function sortProducts(data, { column, direction }) {
    if (!column) return data;

    const sorted = [...data].sort((a, b) => {  //[...data] creates a brand new array with same items, using the spread opertor. //.sort((a, b) => {...}) — this is JavaScript's built-in sort method. It repeatedly compares pairs of items (a and b) and uses the number your function returns to decide their order
        let valA = a[column]; // these two lines of code grab the values being comapred
        let valB = b[column];  

        if (typeof valA === 'number' && typeof valB === 'number') { //function written numbered vales correctly
            return valA - valB;
        }

        return String(valA).localeCompare(String(valB), undefined, { numeric: true, sensitivity: 'base' });//compares text vales correctly, String converts in text if its not text already (its called defemsive code), .localeCompare (valB,...) built in method designed to compare text and it returns exactly the negative/zero/positive pattern .sort() expects.{ numeric: true } — makes it smart about numbers inside strings.{ sensitivity: 'base' } — makes the comparison case-insensitive, so "apple" and "Apple" are treated as equal/adjacent, rather than capital letters sorting differently from lowercase ones.
    });

    return direction === 'asc' ? sorted : sorted.reverse(); //flips the order if descendings
}

// ---------- FILTER ----------
function filterProducts(data) {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedBrand = brandFilter.value;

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

searchBtn.addEventListener('click', function () {
    renderTable(sortProducts(filterProducts(products), sortState));
});

searchInput.addEventListener('input', function () {
    renderTable(sortProducts(filterProducts(products), sortState));
});

categoryFilter.addEventListener('change', function () {
    renderTable(sortProducts(filterProducts(products), sortState));
});

brandFilter.addEventListener('change', function () {
    renderTable(sortProducts(filterProducts(products), sortState));
});

// ---------- RENDER ----------
function renderTable(data) {  //This function actually draws a table on the screen
    tableBody.innerHTML = ''; //clears the table first, wipes everthin currently inside

    data.forEach(product => {
        const row = document.createElement('tr'); //creates the row with correct values in the table
        row.innerHTML = `
        <td>${product.ID}</td>
        <td>${product.Name}</td>
        <td>${product.Category}</td>
        <td>${product.Price}</td>
        <td>${product.Quantity}</td>
        <td>${product.Brand}</td>
        <td>
            <button type="button" class="edit-btn">Edit</button>
            <button type="button" class="delete-btn">Delete</button>
        </td>
        `;
        tableBody.appendChild(row); //creates the finished row

        row.querySelector('.delete-btn').addEventListener('click', function () {
            products = products.filter(p => p.ID !== product.ID);
            renderTable(sortProducts(filterProducts(products), sortState));
        });

        row.querySelector('.edit-btn').addEventListener('click', function () {
            idInput.value = product.ID;
            nameInput.value = product.Name;
            categoryInput.value = product.Category;
            priceInput.value = product.Price;
            quantityInput.value = product.Quantity;
            brandInput.value = product.Brand;

            products = products.filter(p => p.ID !== product.ID);
            renderTable(sortProducts(filterProducts(products), sortState));
            idInput.focus();
        });
    });
}

// Replace YOUR_API_KEY_HERE with your own OpenRouter API key to run this project
const API_KEY = "YOUR_API_KEY_HERE"
async function askAI() {
    const userMessage = document.getElementById("AskAI").value;
    document.getElementById("response").innerText = "Thinking...";

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions",{
            method: "POST",
           headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + API_KEY
            },
            body: JSON.stringify({
                model: "openai/gpt-oss-20b:free",
                messages: [{ role: "user", content: userMessage }]
            })
        });
        const data = await response.json();
        document.getElementById("response").innerText = data.choices[0].message.content;
    }
    catch(error) {
        document.getElementById("response").innerText = "Error:" + error.message;
        console.error(error);
    }
    
}
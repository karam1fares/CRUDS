
let priceDiv=document.getElementById("price");
let name=document.getElementById("productName");
let price=document.getElementById("productPrice");
let tax=document.getElementById("tax");
let ads=document.getElementById("ads");
let discount=document.getElementById("discount");
let total=document.getElementById("total");
let count=document.getElementById("count");
let category=document.getElementById("category");
let create=document.getElementById("submit");

let mood="create";
let temp;
let searchMood="Name";

//get total
function getTotal(){
    if(price.value!=""){
    let totalResult=(+price.value+ +tax.value+ +ads.value)- +discount.value;
    total.innerHTML=totalResult;}else{
        total.innerHTML="";
    }
}
price.onkeyup=getTotal;
tax.onkeyup=getTotal;
ads.onkeyup=getTotal;
discount.onkeyup=getTotal;

//array of objects
 let lsProducts;
if(localStorage.products!=null){
    lsProducts=JSON.parse(localStorage.products);
}else{
    lsProducts=[];
}

//create product
create.addEventListener("click", function(){
    let product={
        name:name.value.toLowerCase(),
        price:price.value,
        tax:tax.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    };
    
    if(name.value!="" && product.count<100){
    if(mood==="create"){
    if(product.count>1){
        for(let i=0;i<product.count;i++){
            lsProducts.push(product);
        }
    }else{lsProducts.push(product);}
}else{
    lsProducts[temp]=product;
    mood="create";
    create.innerHTML="Create";
    count.style.display="block";
}
    clearInputs();
}
    localStorage.setItem("products",JSON.stringify(lsProducts));
    readLocalStorage();
})
   


//clear inputs
function clearInputs(){
    name.value="";
    price.value="";
    tax.value="";
    ads.value="";
    discount.value="";
    total.innerHTML="";
    count.value="";
    category.value="";
}



//read local storage
function readLocalStorage(){
    let table='';
    for(let i=0;i<lsProducts.length;i++){
    table+=`<tr> 
                <td>`+(i+1)+`</td> 
                <td>`+lsProducts[i].name+`</td>
                <td>`+lsProducts[i].price+`</td>
                <td>`+lsProducts[i].tax+`</td>
                <td>`+lsProducts[i].ads+`</td>
                <td>`+lsProducts[i].discount+`</td>
                <td>`+lsProducts[i].total+`</td>
                <td>${lsProducts[i].category}</td>
                <td><button onclick="updateProduct(`+i+`)" class="updateBtn">Update</button></td>
                <td><button onclick="deleteProduct(`+i+`)" class="deleteBtn">Delete</button></td>
            </tr>`;
}
    document.getElementById("tableBody").innerHTML=table;

    let deleteAllBtn=document.getElementById("deleteAll");
    if(lsProducts.length>0){
        deleteAllBtn.innerHTML=`<button onclick="deleteAll()">Delete All (${lsProducts.length})</button>`;
    }else{
        deleteAllBtn.innerHTML="";
    }
};
readLocalStorage();

//delete
let deleteBtns=document.getElementsByClassName("deleteBtn");
function deleteProduct(i){
    lsProducts.splice(i, 1);
    localStorage.setItem("products",JSON.stringify(lsProducts));
    readLocalStorage();
}

//delete all
function deleteAll(){
    localStorage.clear();
    lsProducts.splice(0);
    readLocalStorage();
}

//update
function updateProduct(i){
    name.value=lsProducts[i].name;
    price.value=lsProducts[i].price;
    tax.value=lsProducts[i].tax;
    ads.value=lsProducts[i].ads;
    discount.value=lsProducts[i].discount;
    getTotal();
    count.style.display="none";
    category.value=lsProducts[i].category;
    create.innerHTML="Update";
    mood="update";
    temp=i;
}

//search
let searchInput=document.getElementById("search");
let searchByName=document.getElementById("searchByName");
let searchByCategory=document.getElementById("searchByCategory");

function getSearchMood(id){
    if(id==="searchByName"){
        searchMood="Name";
    }else{
        searchMood="Category";
    }
    searchInput.focus();
    searchInput.placeholder="Search By "+searchMood;
    searchInput.value="";
    readLocalStorage();
}

function searchProducts(value){
    let table='';
    for(let i=0;i<lsProducts.length;i++){
    if(searchMood==="Name"){
        
            if(lsProducts[i].name.includes(value.toLowerCase()))
            {
                table+=`<tr> 
                <td>`+i+`</td> 
                <td>`+lsProducts[i].name+`</td>
                <td>`+lsProducts[i].price+`</td>
                <td>`+lsProducts[i].tax+`</td>
                <td>`+lsProducts[i].ads+`</td>
                <td>`+lsProducts[i].discount+`</td>
                <td>`+lsProducts[i].total+`</td>
                <td>${lsProducts[i].category}</td>
                <td><button onclick="updateProduct(`+i+`)" class="updateBtn">Update</button></td>
                <td><button onclick="deleteProduct(`+i+`)" class="deleteBtn">Delete</button></td>
            </tr>`;
            }
    }else{
            if(lsProducts[i].category.includes(value.toLowerCase()))
            {
                table+=`<tr> 
                <td>`+i+`</td> 
                <td>`+lsProducts[i].name+`</td>
                <td>`+lsProducts[i].price+`</td>
                <td>`+lsProducts[i].tax+`</td>
                <td>`+lsProducts[i].ads+`</td>
                <td>`+lsProducts[i].discount+`</td>
                <td>`+lsProducts[i].total+`</td>
                <td>${lsProducts[i].category}</td>
                <td><button onclick="updateProduct(`+i+`)" class="updateBtn">Update</button></td>
                <td><button onclick="deleteProduct(`+i+`)" class="deleteBtn">Delete</button></td>
            </tr>`;
            }
    }
     document.getElementById("tableBody").innerHTML=table;
}
}



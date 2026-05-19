// var seacrhproduct = [];
var cart = JSON.parse(localStorage.getItem("cart")) || [];

function savetolocalstorge(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addtocart(id , titles , price){
    let item = cart.find(pro => pro.id === id);
    if(item){
        item.qty++;
    } else {
        cart.push({id , titles , price , qty:1});
    }
    displaycart();
    savetolocalstorge();
}

// function displaycart(){
//     const cartcontainer = document.getElementById("carts"); //fixed id
//     const countcounter = document.getElementById("countcounter");

   function displaycart() {
    const cartcontainer = document.getElementById("cartcontainer");
    const countcounter = document.getElementById("countcounter");
    let shippingFee = 96000;
    
    if (cartcontainer) {
        cartcontainer.innerHTML = "";
        let total = 0;

        // Loop through cart items
        cart.forEach((item) => {
            let subtotal = item.price * item.qty;
            total += subtotal;

            let div = document.createElement("div");
            div.classList.add("cart-item");

            div.innerHTML = `
                <h3 class = "product">Product Name : ${item.titles}</h3>
                <p class = "product">Product Quantity :
                    <button class = "decrease" onclick="decreaseqty(${item.id})">-</button>
                    <span>${item.qty}</span>
                    <button class = "decrease" onclick="increaseqty(${item.id})">+</button>
                </p>
                <p class = "product">Product Price : ₦${item.price.toLocaleString()}</p>
                <p class = "product">Shipping Fee : ₦${shippingFee.toLocaleString()}</p>
                <p class = "product">Sub Total : ₦${(subtotal + shippingFee).toLocaleString()}</p>
            `;

            cartcontainer.appendChild(div);
        });

        // Show total price
        let totalDiv = document.createElement("div");
        totalDiv.classList.add("cart-total");
        totalDiv.innerHTML = `
            <h2 class = "product">Total Payable: ₦${(total + shippingFee).toLocaleString()}</h2>
        `;
        cartcontainer.appendChild(totalDiv);
    }

    // Update cart count in navbar
    if (countcounter) {
        countcounter.textContent = cart.reduce((total, item) => total + item.qty, 0);
    }

    savetolocalstorge();
}

function increaseqty(id){
    let checkitem = cart.find((item)=>item.id === id);
    if(checkitem){
        checkitem.qty++;
    }
    displaycart();
    savetolocalstorge();
}

function decreaseqty(id){
    let checkitem = cart.find((item)=>item.id === id);
    if(checkitem && checkitem.qty > 1){
        checkitem.qty--;
    }
    displaycart();
    savetolocalstorge();
}

function removeitems(id){
    cart = cart.filter((item)=>item.id !== id);
    displaycart();
    savetolocalstorge();
}

//show the cart immediately when this page loads
displaycart();
window.addtocart = addtocart;


// function showpopup(){
//     const popup = document.getElementById("popup")
//     if(popup){
//         popup.style.display = popup.style.display === "block" ? "none" : "block"
//     }
//     //  window.location.href =`place order.html?id` 
// }
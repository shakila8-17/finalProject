// ----------------- لیست محصولات -----------------
const products = [
  { id: 1, name: "MedConnect Pro", price: 58.00, image: "img/consultation.jpg" },
  { id: 2, name: "In Person Consultation", price: 100, image: "img/inperson-cons-img.jpg" },
  { id: 3, name: "Telemedicine", price: 2500, image: "img/telemedicine.jpg" },
  { id: 4, name: "CareConnect Hub", price: 50.10, image: "img/care-connect-hub.jpg" },
  { id: 5, name: "MedVista Virtual Clinic", price: 180.0, image: "img/virtual-clinic.jpg" },
  { id: 6, name: "PulseCare Connect", price: 14.80, image: "img/pulse-care.jpg" },
  { id: 7, name: "VirtualMed Insight", price: 78.00, image: "img/virtualmed.jpg" },
  { id: 8, name: "MedVista Virtual Clinic", price: 48.0, image: "img/virtual-clinic.jpg" },
  { id: 9, name: "MedEase Connect", price: 96.00, image: "img/medease-connect.jpg" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const productList = document.getElementById("product-list");
const message = document.getElementById("message");
const loginForm = document.querySelector(".form-sec");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

loginForm.addEventListener("submit", function(e){
  e.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  if(username && password){
    localStorage.setItem("user", username); 
    alert(`Welcome ${username}! You are now logged in.`);
  }
});

// -----product-----------------
function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML =
      `<img src="${p.image}" alt="${p.name}">
       <img src="./img/stars-img.png" alt="star">
       <h4>${p.name}</h4>
       <p>Reiciendis volutaibus maiores alias.</p>
       <h5>$${p.price}</h5>
       <div class="add-btn" onclick="addToCart(${p.id})">
         Add to Basket <i class="fas fa-arrow-right"></i>
       </div>`;
    productList.appendChild(div);
  });
  addHoverEffects();
}
function addToCart(id) {
  const user = localStorage.getItem("user");
  if (!user) {
    alert("You must log in first!");
    if(usernameInput){
      usernameInput.scrollIntoView({ behavior: "smooth", block: "center" });
      usernameInput.focus();
    }
    return;
  }

  const product = products.find(p => p.id === id);
  const found = cart.find(item => item.id === id);
  if (found) {
    found.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
}
function addHoverEffects() {
  const productCards = document.querySelectorAll('.product');
  productCards.forEach(p => {
    const price = p.querySelector('h5');
    const title = p.querySelector('h4');
    const addBtn = p.querySelector('.add-btn');
    p.addEventListener('mouseenter', () => {
      p.style.border = '1px solid #ee8961';
      price.style.color = '#7a7a7a';
      title.style.color = '#ee8961';
      addBtn.style.color = '#ee8961';
    });
    p.addEventListener('mouseleave', () => {
      p.style.border = 'none';
      price.style.color = '#ee8961';
      title.style.color = '#7a7a7a';
      addBtn.style.color = '#7a7a7a';
    });
    addBtn.addEventListener('mouseenter', e => {
      e.stopPropagation();
      addBtn.style.color = '#555';
      addBtn.style.textDecoration='underline';
    });
    addBtn.addEventListener('mouseleave', e => {
      e.stopPropagation();
      addBtn.style.color = '#ee8961';
      addBtn.style.textDecoration='none';
    });
  });
}
renderProducts(products);
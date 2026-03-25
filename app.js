import products from './products.js';

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkout = document.getElementById('checkout-btn');
let cart = [];

function formatPLN(value) {return Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN'}).format(value);}

function renderProducts(){
  const template = document.getElementById('product-card-template');
  products.forEach(product => {
    const node = template.content.cloneNode(true);
    node.querySelector('.product-image').src = product.image;
    node.querySelector('.product-image').alt = product.name;
    node.querySelector('.product-title').textContent = product.name;
    node.querySelector('.product-desc').textContent = product.desc;
    node.querySelector('.product-price').textContent = formatPLN(product.price);
    node.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product));
    productList.appendChild(node);
  });
}

function updateCart(){
  cartItems.innerHTML='';
  const total = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);

  cart.forEach(item=>{
    const li=document.createElement('li');
    li.textContent=`${item.name} x${item.quantity} - ${formatPLN(item.price*item.quantity)}`;
    const remove = document.createElement('button');
    remove.className='btn';
    remove.style.padding='0.25rem 0.4rem';
    remove.textContent='Usuń';
    remove.addEventListener('click',()=>removeFromCart(item.id));
    li.appendChild(remove);
    cartItems.appendChild(li);
  });

  cartTotal.textContent = formatPLN(total);
  checkout.disabled = !cart.length;
}

function addToCart(product){
  const existing=cart.find(i=>i.id===product.id);
  if(existing){existing.quantity++;} else {cart.push({...product,quantity:1});}
  updateCart();
}

function removeFromCart(productId){
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

checkout.addEventListener('click', ()=>{
  if(!cart.length) return;
  alert(`Dziękujemy za zamówienie!\nSuma: ${cartTotal.textContent}`);
  cart=[];
  updateCart();
});

renderProducts();
updateCart();

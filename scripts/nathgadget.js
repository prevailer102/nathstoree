import {formatCurrency} from './money.js'
import { cart, addToCart } from './cart.js';
import { products } from './product.js';
import { hamburgerCode } from './hamburgerCode.js';



hamburgerCode();

let HTML = '';
products.forEach((product) => {            
  HTML += `                       
   <div class="allProducts">
      <div class="product">
        <img class="" src=${product.image}>
      </div>
      <div class="productDetails">
        <p>${product.name}</p>
        <img src=${product.ratings} alt="">
        <p>$${formatCurrency(product.priceCent)}</p>
        <button class="js-add-to-cart"
        data-product-id="${product.id}">Add to cart</button>
      </div>
      
    </div>
  ` ;                                          
});


document.querySelector('.js-allProduct').innerHTML = HTML; 



document.querySelectorAll('.js-add-to-cart')
.forEach((button) => {
  button.addEventListener('click', () => {
     const productId = button.dataset.productId;
      addToCart(productId)

    });
  });
  
export let cart = JSON.parse(localStorage.getItem('cart'));

if(!cart) {
  cart = [{
    productId: '1',
    quantity: 1,
  },
  {
    productId: '2',
    quantity: 1
  }];
}





function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

 export function addToCart(productId) {
       let matchingItem;

        cart.forEach((item) => {
          if (productId === item.productId){
            matchingItem = item;
          }
        });

        if (matchingItem) {
          matchingItem.quantity += 1;
        } else {
          cart.push({
            productId: productId,
            quantity: 1
           });

           saveToStorage();
        }

        let cartQuantity = 0;

        cart.forEach((item) => {
          cartQuantity += item.quantity
        });

        document.querySelector('.js-cartCount')
        .innerHTML = cartQuantity

        console.log(cartQuantity);
       console.log(cart);
 

}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();
}

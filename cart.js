const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsList = document.getElementById('cart-items');
const totalElement = document.getElementById('total');

let cart = [];


addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const product = button.parentElement;
    const id = product.getAttribute('data-id');
    const name = product.getAttribute('data-name');
    const price = parseFloat(product.getAttribute('data-price'));

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({ id, name, price, quantity: 1 });
    }

    updateCart();
  });
});

function updateCart() {
  cartItemsList.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement('li');
    li.textContent = `${item.name} x ${item.quantity} - $${item.price * item.quantity}`;
    cartItemsList.appendChild(li);
  });

  totalElement.textContent = `Total: $${total}`;
}
  const removeButtons = document.querySelectorAll('.remove');
  removeButtons.forEach(button => {
    button.addEventListener('click', () => {
      const index = button.getAttribute('data-index');
      cart.splice(index, 1); // Remove item from cart
      updateCart(); // Refresh cart display
    });
  });

  // totalElement.textContent = `Total: $${total}`;

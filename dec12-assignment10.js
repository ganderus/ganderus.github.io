let cartCount = 0;
const invalidMessage = 'Invalid input—please enter a number between 1 and 10.';

function validQuantity(value) {
  return value.trim() !== '' && Number.isInteger(Number(value)) &&
    Number(value) >= 1 && Number(value) <= 10;
}

document.querySelectorAll('[data-open-dialog]').forEach(function (button) {
  button.addEventListener('click', function () {
    document.querySelector(button.dataset.openDialog).showModal();
  });
});

document.querySelectorAll('[data-close-dialog]').forEach(function (button) {
  button.addEventListener('click', function () {
    button.closest('dialog').close();
  });
});

document.querySelectorAll('.order').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const input = form.querySelector('input');
    if (!validQuantity(input.value)) {
      alert(invalidMessage);
      input.focus();
      return;
    }
    const quantity = Number(input.value);

    if (document.body.dataset.version === '2') {
      let answer;
      do {
        answer = prompt('Please confirm the quantity of the orders you would like to add to the shopping cart');
        if (answer === null) return;
        if (!validQuantity(answer)) {
          alert(invalidMessage);
        } else if (Number(answer) !== quantity) {
          alert('Quantities do not match. Please try again.');
        }
      } while (!validQuantity(answer) || Number(answer) !== quantity);
    }

    const total = (quantity * Number(form.dataset.price)).toFixed(2);
    const summary = quantity + ' orders have been received! The total price is $' + total;
    alert(summary);
    cartCount += quantity;
    document.getElementById('cart-count').textContent = cartCount;
    document.getElementById('cart-message').textContent = form.dataset.product + ': ' + summary;
    form.reset();
    form.closest('dialog').close();
  });
});

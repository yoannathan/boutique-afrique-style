const form = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');
if (form && formMessage) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      formMessage.textContent = 'Veuillez remplir correctement tous les champs.';
      formMessage.className = 'form-message error';
      form.reportValidity();
      return;
    }
    formMessage.textContent = 'Merci pour votre message ! Nous vous répondrons bientôt.';
    formMessage.className = 'form-message success';
    form.reset();
  });
}

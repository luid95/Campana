// app.js
document.addEventListener('DOMContentLoaded', function() {

  // CTA rapido (hero)
  const ctaForm = document.getElementById('cta-form');
  ctaForm?.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('cta-email').value.trim();
    if(!validateEmail(email)){
      alert('Ingresa un correo válido');
      return;
    }
    // aquí iría fetch() a tu backend o servicio de marketing (Mailchimp, etc)
    showTemporaryMessage('¡Gracias! Te avisaremos sobre la preventa.');
    ctaForm.reset();
  });

  // Formulario principal
  const leadForm = document.getElementById('lead-form');
  const resultBox = document.getElementById('form-result');
  leadForm?.addEventListener('submit', async function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const role = document.getElementById('role').value;
    const consent = document.getElementById('consent').checked;

    // Validaciones simples
    const errors = [];
    if(name.length < 3) errors.push('Nombre demasiado corto.');
    if(!validateEmail(email)) errors.push('Correo inválido.');
    if(!role) errors.push('Selecciona tu rol.');
    if(!consent) errors.push('Debes aceptar recibir información.');

    if(errors.length){
      resultBox.hidden = false;
      resultBox.style.background = '#ffe6e6';
      resultBox.textContent = 'Errores: ' + errors.join(' ');
      return;
    }

    // Simular envío
    try {
      // Aquí harías un fetch POST a tu endpoint
      // await fetch('/api/leads', { method:'POST', body: JSON.stringify({name,email,role}) })
      resultBox.hidden = false;
      resultBox.style.background = '#e6fff0';
      resultBox.textContent = 'Gracias, tu lugar ha sido reservado. Revisa tu correo.';
      leadForm.reset();
    } catch(err) {
      resultBox.hidden = false;
      resultBox.style.background = '#ffe6e6';
      resultBox.textContent = 'Ocurrió un error. Intenta de nuevo.';
    }
  });

  // Helpers
  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showTemporaryMessage(msg){
    const tmp = document.createElement('div');
    tmp.className = 'form-result';
    tmp.textContent = msg;
    document.querySelector('.hero-content').appendChild(tmp);
    setTimeout(()=> tmp.remove(), 4000);
  }
});

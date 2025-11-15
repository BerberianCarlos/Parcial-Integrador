const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    body.classList.add(savedTheme);
    toggleBtn.textContent = savedTheme === "light" ? "🌙" : "☀️";
} else {
    body.classList.add("dark");
}

toggleBtn.addEventListener("click", () => {
    if (body.classList.contains("dark")) {
        body.classList.replace("dark", "light");
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        body.classList.replace("light", "dark");
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) { 
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const name = document.getElementById('name').value;
            const edad = document.getElementById('age').value;
            const email = document.getElementById('email').value;
            
            const message = document.getElementById('message').value;

            if (name === '' || edad === '' || email === '' || message === '') {
                formMessage.textContent = 'Por favor, completa todos los campos.';
                formMessage.className = 'form-message error show';
            } else {
                formMessage.textContent = '¡Mensaje enviado con éxito!';
                formMessage.className = 'form-message success show';
                contactForm.reset(); 
            }

            setTimeout(() => {
                formMessage.classList.remove('show');
            }, 3000);
        });
      
    }
});
function limpiarFormulario(){
    document.getElementById('contactForm').reset();
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = 'Formulario limpiado con éxito!';
    formMessage.className = 'form-message success show';
}

// Smooth scroll entre secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Envío simulado del formulario
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("¡Gracias por tu mensaje! Nos contactaremos pronto.");
});

// Accordion - Preguntas Frecuentes
const accordions = document.querySelectorAll(".accordion-btn");

accordions.forEach(btn => {
    btn.addEventListener("click", () => {
        // Cerrar los demás
        accordions.forEach(otherBtn => {
            const otherContent = otherBtn.nextElementSibling;
            if (otherContent !== btn.nextElementSibling) {
                otherContent.classList.remove("open");
                otherBtn.classList.remove("active");
            }
        });

        // Abrir/cerrar el actual
        const content = btn.nextElementSibling;
        content.classList.toggle("open");
        btn.classList.toggle("active");
    });
});


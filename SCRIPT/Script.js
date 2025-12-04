// =======================================================
// script.js (Funcionalidad Completa y Limpia)
// =======================================================

// ----------------------------------------------------
// 1. VALIDACIÓN DEL FORMULARIO (Persona 4)
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-contacto');

    // ➡️ Solo si estamos en la página del formulario
    if (formulario) {
        // Seleccionamos los elementos de input
        const nombre = document.getElementById('nombre');
        const correo = document.getElementById('correo');
        const telefono = document.getElementById('telefono');
        const mensaje = document.getElementById('mensaje');
        
        // La función de mostrarError y limpiar errores van aquí...
        
        // ➡️ Manejador del evento 'submit'
        formulario.addEventListener('submit', (e) => {
            e.preventDefault(); // Detener el envío por defecto
            let esValido = true;

            // Limpiar errores previos
            document.querySelectorAll('.error-texto').forEach(el => el.remove());
            document.querySelectorAll('.error-input').forEach(el => el.classList.remove('error-input'));
            
            // ------------------
            // Lógica de Validación
            // ------------------
            
            // 1. Validar Nombre
            if (nombre.value.trim() === '') {
                mostrarError(nombre, 'El nombre es obligatorio.');
                esValido = false;
            }

            // 2. Validar Correo (Obligatorio y formato)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (correo.value.trim() === '') {
                mostrarError(correo, 'El correo es obligatorio.');
                esValido = false;
            } else if (!emailRegex.test(correo.value.trim())) {
                mostrarError(correo, 'El formato de correo no es válido.');
                esValido = false;
            }
            
            // 3. Validar Mensaje
            if (mensaje.value.trim() === '') {
                mostrarError(mensaje, 'El mensaje es obligatorio.');
                esValido = false;
            }

            // ➡️ Si todo es válido, enviamos (simulación)
            if (esValido) {
                alert('Mensaje enviado con éxito. ¡Gracias!');
                formulario.reset(); // Limpia el formulario
            }
        });
    }
});


// ----------------------------------------------------
// 2. GALERÍA INTERACTIVA (SLIDESHOW) (Persona 3)
// ----------------------------------------------------

let slideIndex = 0; // Índice para saber qué imagen se está mostrando

function configurarSlideshow() {
    const slides = document.querySelectorAll('.contenedor-galeria .slide');
    const contenedor = document.querySelector('.contenedor-galeria');

    // Solo si estamos en la página de Contenido y hay slides
    if (slides.length > 0 && contenedor) {
        
        // Función para cambiar el slide (declarada antes para que mostrarSlide la use)
        function cambiarSlide(n) {
            mostrarSlide(slideIndex += n);
        }

const slides = document.querySelectorAll('.contenedor-galeria .slide');
    const contenedor = document.querySelector('.contenedor-galeria');
    
    // Si no estamos en la página de contenido, salimos.
    if (slides.length === 0 || !contenedor) return;

    // Seleccionamos los botones que ya están en el HTML
    const btnPrev = document.getElementById('btn-prev'); 
    const btnNext = document.getElementById('btn-next'); 

    // Solo si los botones existen, les agregamos el evento
    if (btnPrev && btnNext) {
        btnPrev.addEventListener('click', () => cambiarSlide(-1));
        btnNext.addEventListener('click', () => cambiarSlide(1));
    }

        // Función para mostrar solo el slide actual
        function mostrarSlide(n) {
            // Ocultar todos los slides
            slides.forEach(slide => slide.style.display = 'none'); 

            // Manejar el ciclo
            if (n >= slides.length) { slideIndex = 0; }
            if (n < 0) { slideIndex = slides.length - 1; }
            
            // Mostrar solo el slide actual
            slides[slideIndex].style.display = 'block';
            
            // Asegurar que el contenedor sea visible
            contenedor.style.display = 'block';
        }

        // Iniciar el slideshow
        mostrarSlide(slideIndex);
    }
}

document.addEventListener('DOMContentLoaded', configurarSlideshow);


// ----------------------------------------------------
// 3. NAVEGACIÓN Y USABILIDAD (Persona 2/5)
// Menú Desplegable (Hamburguesa) para Móviles
// ----------------------------------------------------

function configurarMenu() {
    const navUl = document.querySelector('nav ul');
    const header = document.querySelector('header');
    
    // ⭐ ¡CORRECCIÓN! Debes crear el elemento antes de usarlo.
    const menuToggle = document.createElement('button');
    
    if (!navUl || !header) return; // Salir si los elementos no existen
    
    menuToggle.id = 'menu-toggle'; 
    menuToggle.textContent = '☰'; 
    menuToggle.className = 'menu-hamburguesa';
    
    // Simplificación de estilos: Se recomienda mover estos estilos a CSS
    menuToggle.style.cssText = `
        display: none; // El CSS se encargará de esto con media query
        font-size: 1.5rem; 
        background: none; 
        color: white; 
        border: none; 
        cursor: pointer;
        position: absolute; 
        right: 20px; 
        top: 20px;
    `;
    
    // Si hay header, añadir el botón
    header.appendChild(menuToggle);

    // Lógica del despliegue (solo en móviles)
    menuToggle.addEventListener('click', () => {
        // Toggle la clase 'activo' que styles.css usa para mostrar/ocultar el menú
        navUl.classList.toggle('activo');
    });

    // 💡 SIMPLIFICACIÓN: Quita la función 'manejarResize' del JS.
    // Deja que el CSS maneje el 'display: none/flex' de 'navUl' y 'menuToggle' 
    // usando Media Queries. ¡Esto es responsividad con CSS!
}

document.addEventListener('DOMContentLoaded', configurarMenu);
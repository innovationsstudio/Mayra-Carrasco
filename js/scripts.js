/* ==========================================
   CLASE 01: JAVASCRIPT PARA NAVEGACIÓN
   ========================================== */
// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {    
    // 1️⃣ TOGGLE DEL MENÚ HAMBURGUESA
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
  
    // 2️⃣ CERRAR MENÚ AL HACER CLICK EN UN ENLACE
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });    
});

// SCROLL SUAVE PARA LOS ENLACES
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Previene el salto abrupto        
        const targetId = this.getAttribute('href'); // Obtiene "#home"
        const targetSection = document.querySelector(targetId); // Busca section#home        
        if (targetSection) {
            const headerHeight = 80;
           const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth' // Scroll suave
            });
        }
    });
});

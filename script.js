document.addEventListener("DOMContentLoaded", () => {
  
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navlinks a");

    window.addEventListener("scroll", () => {
        let current = '';
        
        const offset = 100; 

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            
            if (window.scrollY >= sectionTop - offset) { 
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').substring(1) === current) {
                a.classList.add('active');
            }
        });
    });
});

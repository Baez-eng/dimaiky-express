
document.addEventListener("DOMContentLoaded", () => {
    const enlaces = document.querySelectorAll('a[href^="#"]');

    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", (evento) => {
            const destino = document.querySelector(enlace.getAttribute("href"));

            if (destino) {
                evento.preventDefault();
                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    console.log("DIMAIKY EXPRESS: página cargada correctamente.");
});

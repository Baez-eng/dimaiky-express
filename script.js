
document.addEventListener("DOMContentLoaded", () => {

    // Navegación suave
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

    // Formulario de entregas
    const formulario = document.getElementById("deliveryForm");

    if (formulario) {
        const fechaInput = document.getElementById("deliveryDate");
        const hoy = new Date();
        const fechaLocal = new Date(
            hoy.getTime() - hoy.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        fechaInput.min = fechaLocal;

        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const nombre = document.getElementById("clientName").value.trim();
            const telefono = document.getElementById("clientPhone").value.trim();
            const recogida = document.getElementById("pickupAddress").value.trim();
            const destino = document.getElementById("deliveryAddress").value.trim();
            const paquete = document.getElementById("packageType").value;
            const fecha = fechaInput.value;
            const hora = document.getElementById("deliveryTime").value;
            const detalles = document.getElementById("extraDetails").value.trim();

            const fechaSeleccionada = new Date(fecha + "T12:00:00");
            const dia = fechaSeleccionada.getDay();

            if (dia === 0) {
                alert("DIMAIKY EXPRESS no trabaja los domingos. Selecciona otro día.");
                return;
            }

            if (hora < "08:00" || hora > "18:00") {
                alert("El horario de atención es de 8:00 AM a 6:00 PM.");
                return;
            }

            const mensaje =
`¡Hola DIMAIKY EXPRESS! Quiero solicitar una entrega.

Nombre: ${nombre}
Teléfono: ${telefono}
Dirección de recogida: ${recogida}
Dirección de destino: ${destino}
Tipo de paquete: ${paquete}
Fecha: ${fecha}
Hora preferida: ${hora}
Detalles adicionales: ${detalles || "Ninguno"}

Quedo pendiente de la confirmación.`;

            const enlaceWhatsApp =
                "https://wa.me/18292665560?text=" +
                encodeURIComponent(mensaje);

            window.open(enlaceWhatsApp, "_blank");
        });
    }

    console.log("DIMAIKY EXPRESS: página cargada correctamente.");
});

// FINALIZAR PANTALLA DE BIENVENIDA
window.addEventListener("load", () => {
    setTimeout(() => {
        const intro = document.getElementById("intro");

        if (intro) {
            intro.remove();
        }
    }, 4300);
});
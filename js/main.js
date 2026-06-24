///////Botones seleccionados
const botones = document.querySelectorAll(".color");

botones.forEach((boton) => {
   
    boton.addEventListener("click", () => {

        const grupo = boton.closest(".grupo-opciones");
        const parte = grupo.dataset.parte;
        const color = boton.dataset.color;

        document.querySelector(`.${parte}`).src = `img/${parte}-${color}.png`;

    });

});
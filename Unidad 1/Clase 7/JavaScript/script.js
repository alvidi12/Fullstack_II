// Comentario 1 linea

/*Comentario extenso
asdsda
*/

//Funciones
function mostrarMensajes(){
    alert("Bienvenido a JavaScript");
    console.log("Este mensajito esta oculto");
}

// Variable y tipos de datos
//var = obsoleta, no es recomendada.
let nombre = "Andy"; //Srting texto
let edad = 28 //number Int
let peso = 78.5 //Decimal
let activo = true; //Booleano
let direccion; //Undefined dato no definido
let telefono = null; //null

let tipo = `
    <strong>Nombre: ${nombre} (${typeof nombre})</strong><br>
    <strong>Edad: ${edad} (${typeof edad})</strong><br>
    <strong>Peso: ${peso} (${typeof peso}})</strong><br>
    <strong>Activo: ${activo} (${typeof activo})</strong><br>
    <strong>Dirección: ${direccion} (${typeof direccion})</strong><br>
    <strong>Teléfono: ${telefono} (${typeof telefono})</strong><br>
`;

//DOM
document.getElementById('tiposDtos').innerHTML = tipo;

//Operaciones básicas
let a = 10;
let b = 3;
let suma = a + b;
let resta = a - b;
let multiplicacion = a * b;
let division = a / b;
let modulo = a % b;

let operaciones = `
    <i class="fa-solid fa-plus"></i>Suma: ${suma}<br>
    <i class="fa-solid fa-minus"></i>Resta: ${resta}<br>
    <i class="fa-solid fa-xmark"></i>Multiplicación: ${multiplicacion}<br>
    <i class="fa-solid fa-divide"></i>División: ${division.toFixed(2)}<br>
    <i class="fa-solid fa-percent"></i>Módulo: ${modulo}<br>
`;

document.getElementById('operaciones').innerHTML = operaciones;

//Formularios
function enviarFormulario(){
    const nombre = document.getElementById('nombre').value.trim(); //Obteniendo y depurando los espacios en blanco
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensajeResultado').value.trim();
    mensaje.className = "alert mt-3"

    //Validar campos vacios
if(!nombre || !correo){
    mensaje.classList.add("alert-danger", "display-block");
    mensaje.innerHTML = '<i class="fa-solid fa-triangle-exclamation"> </i> Por favor completar los campos';
    return;
}

    if(!correo.includes('@')|| !correo.includes('.')){
        mensaje.classList.add("alert-danger", "display-block");
        mensaje.innerHTML = '<i class="fa-solid fa-triangle-exclamation"> </i> Correo no válido';

}

//Si esta todo ok
mensaje.classList.add("alert-success", "display-block");
mensaje.innerHTML = `<i class="fa-solid fa-circle-check"></i> Gracias por enviar el mensaje <strong> ${nombre}</strong><br>Te llamamos pronto${correo}`;
}

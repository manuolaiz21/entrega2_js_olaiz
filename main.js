let nombre_cliente = prompt ("Cual es tu nombre?")
alert ("buen nombre :)")
console.log ("nombre cliente: "+nombre_cliente)

let edad_cliente = Number (prompt ("Cual es tu edad?") )
console.log  ("Edad de cliente: "+edad_cliente)


if (edad_cliente>=18) {
    console.log("Puede continuar con la compra")
    alert("Genial, vamos por tus entradas ;)");
} else {console.log("No puedes continuar con la compra")
    throw alert("No puedes continuar sin ser mayor de edad")
}

let email = prompt("Escribe tu email para poder comunicarnos:")
console.log("Tu email: "+email)
let concierto = prompt ("A que concierto quieres asistir?")
switch (concierto) {
    case "nirvana":
        alert("Las entradas a Nirvana tienen un precio de $25000 la Entrada");
        console.log("Las entradas a Nirvana tienen un precio de $25000 la Entrada");
        break;
    case "tini":
        alert("Las entradas a Tini tienen un valor de $10000");
        console.log ("Las entradas a Tini tienen un valor de $10000");
        break;
    default: 
        alert("No contamos con entradas al concierto solicitado")
        console.log ("No contamos con entradas al concierto solicitado");
        throw alert("Lo sentimos mucho, vuelva a iniciar si tiene interes en entradas a otro concierto :<")
        break;
}

let cantidad_entradas = Number (prompt("Cuantas entradas necesitas?"))
alert("Biennn, veamos el precio de las entradas")
console.log("Cantidad de entradas: "+cantidad_entradas)

var precio_entrada = concierto

if(concierto=="nirvana"){
    precio_entrada=25000
}

if(concierto=="tini"){
    precio_entrada=10000
}
const imp_iva= 0.21

console.log ("Precio x unidad: "+precio_entrada)

let precio_total_entrada = cantidad_entradas*precio_entrada
console.log("Precio total sin impuestos: "+precio_total_entrada)

alert ("Calculando impuestos...")

let precio_total_iva = precio_total_entrada+precio_total_entrada*imp_iva
console.log("Precio total con impuestos: "+precio_total_iva)
alert("Precio total con impuestos: "+precio_total_iva)

let tipo_de_pago = prompt("como deseas pagar? Efectivo o Tarjeta?");

if(tipo_de_pago=="efectivo"){
    throw alert("Genial te dejamos nuesto cvu: 150006654756341648, apenas realices el pago se vera acreeditado en nuestro sistema y se enviaran las entradas al email "+email);
    console.log("Genial te dejamos nuesto cvu: 150006654756341648, apenas realices el pago se vera acreeditado en nuestro sistema y se enviaran las entradas al email "+email);
}else if (tipo_de_pago=="tarjeta"){
    alert("Genial entonces completa con los datos de tu tarjeta, apenas realices el pago se vera acreeditado en nuestro sistema y se enviaran las entradas al email "+email);
    console.log("Genial entonces completa con los datos de tu tarjeta, apenas realices el pago se vera acreeditado en nuestro sistema y se enviaran las entradas al email " +email);
}

let tarjeta =Number (prompt("Cual es el numero de tu tarjeta?"));
console.log("Tu numero de tarjeta es: " +tarjeta);


const codigo_correcto = 1234;
const max_intentos = 3;
let intentos = 0;
let pagoExitoso = false;

alert("Bien, ahora escribe tu código de seguridad. Solo podrás escribirlo 3 veces.");

while (intentos < max_intentos && !pagoExitoso) {
    const codigo = Number(
        prompt("Escribe tu código de seguridad (intento " + (intentos + 1) + " de " + max_intentos + ")")
    );
    intentos++;
    console.log("Número de intentos: " + intentos);

    if (codigo === codigo_correcto) {
        pagoExitoso = true;
        alert("Tu pago se realizó con éxito, disfruta el concierto");
        console.log("Pago realizado con éxito, disfruta el concierto");
    } else if (intentos < max_intentos) {
        alert("Código incorrecto. Te quedan " + (max_intentos - intentos) + " intentos.");
        console.log("Código incorrecto. Te quedan " + (max_intentos - intentos) + " intentos.");
    }
}

if (!pagoExitoso) {
    alert("Lo sentimos :( agotaste todos los intentos, vuelve a intentarlo recargando la página");
    console.log("Intentos agotados");
}
 
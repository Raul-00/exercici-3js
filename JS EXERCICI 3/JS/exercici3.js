function concatenar() {
    let cadena1 = document.getElementById("a-i-cadena1").value;
    let cadena2 = document.getElementById("a-i-cadena2").value;

    let resultado = cadena1 + cadena2;

    console.log("Resultado concatenar:", resultado);
    document.getElementById("resultadoConcat").innerHTML = resultado;
}

function longitud(){
    let cadena = document.getElementById("a-d-cadena1").value;

    let resultado = cadena.length;

    console.log("Longitud:", resultado);
    document.getElementById("resultadoLongitud").innerHTML = 
        "Longitud: " + resultado;

}


function reemplazar(){
let cadena = document.getElementById("ab-i-cadena1").value;
let sub1 = document.getElementById("ab-i-subcadena1").value;
let sub2 = document.getElementById("ab-i-subcadena2").value;

let resultado = cadena.replace(sub1, sub2)

console.log("Resultado reemplazar:", resultado);
document.getElementById("resultadoReemplazar").innerHTML = resultado;
}

function dividir(){
    let cadena = document.getElementById("ab-d-cadena").value;
        let separador = document.getElementById("ab-d-separador").value;

        let resultado = cadena.split(separador);

        console.log("Resultado dividir:", resultado);
        document.getElementById("resultadoDividir").innerHTML = resultado;
}


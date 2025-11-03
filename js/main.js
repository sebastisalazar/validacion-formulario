//caputra el formulario
const formulario1=document.getElementById("registro");

/**
 * Añade un evento al submit
 */
formulario1.addEventListener("submit",function(event){
    
    //Captura todos los campos por el name
    const nombre=formulario1.elements["nombre"]
    const apellidos=formulario1.elements["apellidos"]
    const edad=formulario1.elements["edad"]
    const sobreTi=formulario1.elements["sobreti"]
    const email=formulario1.elements["email"]
    const telefono=formulario1.elements["tel"]

    //variable de mensaje para el Alert
    let mensaje="Error en los siguientes campos: ";

    //Arrays para iterar por Strings o Numeros
    const stringsAValidar=[nombre,apellidos,sobreTi,email];
    const numbersAvalidar=[edad,telefono];

    //variable auxiliar para poder concatenar mensajes dependiendo del resultado de las validaciones
    let valido;

    //iteracion de los campos String (nombre, apellidos,sobreti y email) almacenados en el array
    for (let index = 0; index < stringsAValidar.length; index++) {
        
        //por cada vuelta invoca validacioninstring pasandole el valor de cada campo  y guarda el resultado en la variable valido
        valido=validacionString(stringsAValidar[index].value);
        
        //si no pasa la validacion, se añade el campo que no es valido en el mensaje
        if(valido==false){
            mensaje+="- "+stringsAValidar[index].name;
        }
        
    }

    //iteracion de los campos String (nombre, apellidos,sobreti y email) almacenados en el array
    for (let index = 0; index < numbersAvalidar.length; index++) {
        
        //si el index es 0 invocara la validacion como tipo edad  y guarda el resultado en la variable valido
        if(index==0){
            valido=validacionNumber(numbersAvalidar[index].value,"edad");

            //si no invoca el campo como el campo telefono y guarda el resultado en la variable valido
        }else{
            valido=validacionNumber(numbersAvalidar[index].value,"tel");
        }

        //console.log(numbersAvalidar[index].name+" "+numbersAvalidar[index].value+" "+valido)
       
        //si no pasa la validacion, se añade el campo que no es valido en el mensaje
        if(valido==false){
            mensaje+="- "+numbersAvalidar[index].name;
        }
    }
    
    //si final de todas las validaciones hay alguna erronea, mostrara el mensaje con todos los campos donde hay error
    if (!valido) {
        alert(mensaje)
        event.preventDefault();
    }
});

/**
 * Valida el valor de los Campos nombres, apellidos,sobreti y email
 * @param valor : Valor del campo
 * @returns true si es un String y si logintud mayor a 2. Si no cumple, devuelve false
 */

function validacionString(valor){

   
    let valido=false;
    if(valor.length>2){
        if(typeof valor=="string" ){
          valido=true;
        }  
    }

    return valido;
}

/**
 * Valida el valor de los campos Edad y Telefono
 * @param valor :  Valor del campo
 * @param tipo : El tipo de dato a validar. Puede ser "tel" o "edad"
 * @returns : true si "tel" tienen una longitud de 9 o "edad" tiene longitud a 2
 */
function validacionNumber(valor,tipo){

    let valido=false;

    //verifica si el valor es un numero valido
    if(!isNaN(valor) ){
        if(valor.toString().length==9 && tipo=="tel"){
            valido=true;
        }

        if(valor.toString().length==2 && tipo=="edad"){
            valido=true;
        }
    }

    return valido;
}


//Crear una funcion, que cuando haga clic en el boton Capturar, me escriba el texto en label
function Capturar() {
    const txt = document.getElementById("txt").value;
    alert(txt)

    /* otro ejemplo de capturar el texto del input y mostrarlo en el label
        document.getElementById("label").textContent = txt;*/

    /* otro ejemolo al oprimir el boton Capturar, me muestre un mensaje de alerta
       alert("Usted oprimio el boton Capturar😆😆😅");*/
}


let usuario = "Pepe"
    
function Validar(){
    const txt = document.getElementById("txt").value;
    if(usuario === txt){
        document.getElementById("label").textContent = "Bienvenido Pepe"
    }else{
        document.getElementById("label").textContent = "No eres Pepe"

    }
}


function AbrirPagina() {
    window.location.href = "pagina.html";
}   

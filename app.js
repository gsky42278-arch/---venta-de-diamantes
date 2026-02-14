const preciosNormales=[
{d:110,p:1300},{d:342,p:4950},{d:572,p:6700},
{d:1166,p:11700},{d:2342,p:21960},{d:5600,p:56700}
];

function mostrarProductos(){
let html="";
preciosNormales.forEach(x=>{
html+=`<div>${x.d}💎 - $${x.p} ARS
<button onclick="comprar(${x.d},${x.p})">Comprar</button></div>`;
});
document.getElementById("productos").innerHTML=html;
}
mostrarProductos();

function comprar(d,p){
let id=prompt("Ingresa tu ID del juego");
let metodo=prompt("Metodo: Transferencia o Mercado Pago");

firebase.firestore().collection("pedidos").add({
diamantes:d,precio:p,idJuego:id,metodo:metodo,estado:"pendiente"
});
alert("Pedido enviado!");
}
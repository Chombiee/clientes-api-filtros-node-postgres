// URL base de la API
const URL = "/clientes";

// función que muestra los clientes en la lista
function mostrar(data){
const lista = document.getElementById("lista");
lista.innerHTML = "";

if(data.mensaje){
const fila = document.createElement("tr");
fila.innerHTML = `<td colspan="3">${data.mensaje}</td>`;
lista.appendChild(fila);
return;
}

data.forEach(c => {
const fila = document.createElement("tr");
fila.innerHTML = `
<td>${c.nombre}</td>
<td>${c.rut}</td>
<td>${c.edad}</td>
`;

lista.appendChild(fila);
});
}

// función para listar clientes al cargar la página
async function listar(){
const res = await fetch(URL);
const data = await res.json();
mostrar(data);
}

// crear cliente
async function crear(){
const rut = document.getElementById("rut").value;
const nombre = document.getElementById("nombre").value;
const edad = document.getElementById("edad").value;

await fetch(URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({rut,nombre,edad})
});

listar();
}

// modificar cliente
async function modificar(){
const rut = document.getElementById("rutMod").value;
const nombre = document.getElementById("nombreMod").value;
await fetch(`${URL}/${rut}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({nombre})
});

listar();
}

// eliminar por rut
async function eliminarRut(){
const rut = document.getElementById("rutDel").value;
await fetch(`${URL}/${rut}`,{
method:"DELETE"
});

listar();
}

// eliminar por edad
async function eliminarEdad(){
const edad = document.getElementById("edadDel").value;
await fetch(`${URL}?edad=${edad}`,{
method:"DELETE"
});

listar();
}

// eliminar por rango de edad
async function eliminarRango(){
const edadMin = document.getElementById("edadMinDel").value;
const edadMax = document.getElementById("edadMaxDel").value;
await fetch(`${URL}?edadMin=${edadMin}&edadMax=${edadMax}`,{
method:"DELETE"
});

listar();
}

// buscar clientes por rut
async function buscarRut(){
const rut = document.getElementById("rutBuscar").value;
const res = await fetch(`${URL}?rut=${rut}`);
const data = await res.json();
mostrar(data);
}

// buscar clientes por edad
async function buscarEdad(){
const edad = document.getElementById("edadBuscar").value;
const res = await fetch(`${URL}?edad=${edad}`);
const data = await res.json();
mostrar(data);
}

// buscar clientes por rango de edad
async function buscarRango(){
const edadMin = document.getElementById("edadMinBuscar").value;
const edadMax = document.getElementById("edadMaxBuscar").value;
const res = await fetch(`${URL}?edadMin=${edadMin}&edadMax=${edadMax}`);
const data = await res.json();
mostrar(data);
}

// buscar clientes por nombre
async function buscarNombre(){
const nombre = document.getElementById("nombreBuscar").value;
const res = await fetch(`${URL}?nombre=${nombre}`);
const data = await res.json();
mostrar(data);
}
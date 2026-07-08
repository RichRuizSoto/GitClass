const btnFetch = document.querySelector('#btn-fetch');
const btnGuardar = document.querySelector('#btn-guardar');
const resultadoDiv = document.querySelector('#resultado');
const listaFavoritos = document.querySelector('#lista-favoritos');

let personajeActual = null;

const obtenerPersonaje = async () => {
    const id = Math.floor(Math.random()*826)+1;

    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
    const data = await res.json();

    const {name, status, ...resto} = data;
    personajeActual = name;

    resultadoDiv.innerHTML = `<p>Nombre: ${name} | Estado: ${status}</p>`;
    btnGuardar.style.display = 'block';
}

const guardarFavorito = () => {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; 
    const nuevosFavoritos = [...favoritos, personajeActual];
    localStorage.setItem('favoritos', JSON.stringify(nuevosFavoritos));
    renderizarFavoritos();
}

const renderizarFavoritos = () => {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; 
    listaFavoritos.innerHTML = favoritos.map(f => `<li>${f}</li>`).join("");
}

btnFetch.addEventListener('click', obtenerPersonaje);
btnGuardar.addEventListener('click', guardarFavorito);
renderizarFavoritos();

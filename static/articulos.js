function leerDatos(article){
    return{
        title: article.querySelector('.card-title').textContent.trim(),
        author: article.querySelector('.card-author').textContent.trim(),
        date: article.querySelector('.card-date').getAttribute('datetime'),
        summary: article.querySelector('.card-summary').textContent.trim()
    }
}

/** @param {string} text */
function normalizarTexto(text){
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}



const articulos = document.querySelectorAll('.article');
const campoBusqueda = document.querySelector('#buscar-articulo');
const contador = document.querySelector('#contador-articulos');
const sinResultado = document.querySelector('#sin-coincidencias');

const filtroBusqueda = document.querySelector('#orden-articulos');
const contenedorArticulos = document.querySelector('#lista-articulos');

function ordenarArticulos(){
    const filtroSeleccionado = filtroBusqueda.value;
    const listaArticulos = Array.from(articulos);

    if (filtroSeleccionado == 'titulo-ascendente') {
        listaArticulos.sort(function(a, b){                 
            return leerDatos(a).title.localeCompare(leerDatos(b).title);
        });
    }

    if (filtroSeleccionado == 'autor-ascendente') {
        listaArticulos.sort(function(a, b){                 
            return leerDatos(a).author.localeCompare(leerDatos(b).author);
        });
    }

    if (filtroSeleccionado == 'fecha-reciente') {
        listaArticulos.sort(function(a, b){                 
            return leerDatos(b).date.localeCompare(leerDatos(a).date);
        });
    }

    if (filtroSeleccionado == 'fecha-antiguo') {
        listaArticulos.sort(function(a, b){                 
            return leerDatos(a).date.localeCompare(leerDatos(b).date);
        });
    }

    for (const art of listaArticulos){
        contenedorArticulos.appendChild(art);
    }
}

filtroBusqueda.addEventListener('change', ordenarArticulos);


function filtrarArticulos(){
    const buscado = normalizarTexto(campoBusqueda.value);
    let encontrados = 0;

    for(const articulo of articulos){
        const datos = leerDatos(articulo);
        const texto = normalizarTexto(datos.title + ' ' + datos.author + ' ' + datos.summary);
        const coincide = texto.includes(buscado);

        if(coincide == true){
            articulo.hidden = false;
            encontrados++;
        } else{
            articulo.hidden = true;

        }
    }

    if(encontrados == 0){
        sinResultado.hidden = false;
    }else{
        sinResultado.hidden = true;
    }
    contador.textContent = 'Encontrados ' + encontrados + ' de ' + articulos.length;
}

campoBusqueda.addEventListener('input', filtrarArticulos);
filtrarArticulos();


const btnVistaTarjeta = document.querySelector('#btn-vista-tarjeta')
const btnVistaCompacta = document.querySelector('#btn-vista-compacta')

btnVistaCompacta.addEventListener('click', function(){
    contenedorArticulos.classList.add('vista-compacta');
    btnVistaCompacta.setAttribute('aria-pressed', 'true');
    btnVistaTarjeta.setAttribute('aria-pressed', 'false');
})

btnVistaTarjeta.addEventListener('click', mostrarTarjetas);

const btnRestablecerVista = document.querySelector('#btn-restablecer-vista');
btnRestablecerVista.addEventListener('click', function(){
    campoBusqueda.value = '';
    filtrarArticulos();
    filtroBusqueda.value = 'fecha-reciente';
    ordenarArticulos();
    mostrarTarjetas();
})

function mostrarTarjetas(){
    contenedorArticulos.classList.remove('vista-compacta')
    btnVistaTarjeta.setAttribute('aria-pressed', 'true');
    btnVistaCompacta.setAttribute('aria-pressed', 'false');
}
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
const campoBusqueda = document.querySelector('#buscar-articulo')
const contador = document.querySelector('#contador-articulos');
const sinResultado = document.querySelector('#sin-coincidencias')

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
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
campoBusqueda.addEventListener('input', function(){

    const buscado = normalizarTexto(campoBusqueda.value);

    for(const articulo of articulos){
        const datos = leerDatos(articulo);
        const texto = normalizarTexto(datos.title + ' ' + datos.author + ' ' + datos.summary);
        const coincide = texto.includes(buscado);

        if(coincide == true){
            articulo.hidden = false;
        } else{
            articulo.hidden = true;

        }
    }

});
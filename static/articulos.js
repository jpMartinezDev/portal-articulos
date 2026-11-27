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
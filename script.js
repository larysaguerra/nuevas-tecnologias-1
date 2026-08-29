// Animar el título como marquesina
document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('h1');
    if (title) {
        title.classList.add('marquesina');
    }
    
    // Agregar funcionalidad a botones de editar
    const botonesEditar = document.querySelectorAll('.btn-editar');
    botonesEditar.forEach(function(boton) {
        boton.addEventListener('click', function() {
            alert('Elemento editado');
        });
    });
    
    // Agregar funcionalidad a botones de eliminar
    const botonesEliminar = document.querySelectorAll('.btn-eliminar');
    botonesEliminar.forEach(function(boton) {
        boton.addEventListener('click', function() {
            if (confirm('¿Seguro desea eliminar?')) {
                alert('Elemento eliminado');
            }
        });
    });
});

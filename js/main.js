$(document).ready(function() {
    cargarUsuarios();
});

function cargarUsuarios() {
    const urlAPI = "https://jsonplaceholder.typicode.com/users";

    $.ajax({
        url: urlAPI,
        method: "GET",
        success: function(data) {
            const registros = data.map(user => [
                user.name,
                user.username,
                user.email,
                user.website
            ]);

            $('#tablaUsuarios').DataTable({
                data: registros,
                language: {
                    url: 'https://cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json'
                }
            });
        },
        error: function(error) {
            console.error("Error al cargar los datos de la API:", error);
            alert("No se pudieron cargar los datos de los usuarios.");
        }
    });
}
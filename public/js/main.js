// Estado global en memoria, sincronizado con MongoDB a través de /api/clientes
let clientes = [];

// Trae el estado real desde el backend (antes esto vivía solo en el navegador
// y se perdía por completo al recargar la página)
async function cargarClientes() {
    try {
        const res = await fetch('/api/clientes');
        clientes = await res.json();
    } catch (err) {
        console.error('Error al cargar clientes desde el servidor:', err);
    }
}

// Pintar el menú y cargar los clientes ya existentes al abrir la página
document.addEventListener('DOMContentLoaded', async () => {
    pintarMenu();
    await cargarClientes();
});

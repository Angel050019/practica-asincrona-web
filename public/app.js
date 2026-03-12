const btnCargar = document.getElementById('btnCargar');
const mensaje = document.getElementById('mensaje');
const listaProductos = document.getElementById('listaProductos');

// Variable global para guardar los datos y permitir el filtrado
let todosLosProductos = []; 

btnCargar.addEventListener('click', cargarProductos);

async function cargarProductos() {
    mensaje.textContent = 'Cargando productos...';
    listaProductos.innerHTML = '';
    
    try {
        const respuesta = await fetch('/api/productos');
        
        if (!respuesta.ok) {
            throw new Error('No se pudo obtener la información');
        }
        
        todosLosProductos = await respuesta.json();
        
        mensaje.textContent = 'Productos cargados correctamente';
        
        // Habilitar el input de búsqueda
        document.getElementById('inputBusqueda').disabled = false;
        
        // Renderizado inicial
        mostrarProductos(todosLosProductos);

    } catch (error) {
        mensaje.textContent = 'Ocurrió un error al cargar los productos';
        console.error(error);
    }
}

// Función para renderizar las tarjetas (basada en la lógica del PDF)
function mostrarProductos(productosAMostrar) {
    listaProductos.innerHTML = '';
    
    if (productosAMostrar.length === 0) {
        listaProductos.innerHTML = '<p class="sin-resultados">No se encontraron productos.</p>';
        return;
    }

    productosAMostrar.forEach(producto => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        
        tarjeta.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p><strong>Precio:</strong> $${producto.precio}</p>
            <p><strong>Categoría:</strong> ${producto.categoria}</p>
        `;
        
        listaProductos.appendChild(tarjeta);
    });
}

// Escucha de eventos para el buscador
document.getElementById('inputBusqueda').addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = todosLosProductos.filter(p => 
        p.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(filtrados);
});
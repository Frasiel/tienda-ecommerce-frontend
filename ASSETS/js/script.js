// Espera a que todo el contenido de la página se cargue
document.addEventListener('DOMContentLoaded', () => {
    // Busca el botón "Agregar al carrito" en la página
    const addToCartButton = document.getElementById('add-to-cart-btn');
    
    // Si el botón existe, le asignamos una función al hacer clic
    if (addToCartButton) {
        addToCartButton.addEventListener('click', () => {
            // 1. Obtener los datos del producto desde los atributos 'data-*'
            const productDetailContainer = document.getElementById('product-detail');
            const product = {
                id: productDetailContainer.dataset.productId,
                name: productDetailContainer.dataset.productName,
                price: parseFloat(productDetailContainer.dataset.productPrice),
                image: productDetailContainer.dataset.productImage
            };

            // 2. Obtener el carrito actual desde localStorage (si no existe, crea un array vacío)
            let cart = JSON.parse(localStorage.getItem('cart')) || [];

            // 3. Agregar el nuevo producto al carrito
            cart.push(product);

            // 4. Guardar el carrito actualizado en localStorage
            localStorage.setItem('cart', JSON.stringify(cart));

            // 5. Avisar al usuario que el producto fue agregado
            alert(`"${product.name}" ha sido agregado al carrito.`);
        });
    }

    // Busca el contenedor donde se mostrarán los productos del carrito
    const cartContainer = document.getElementById('cart-items-container');
    
    // Si el contenedor existe (es decir, estamos en la página del carrito)
    if (cartContainer) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const cartSummary = document.getElementById('cart-summary');
        const emptyCartMessage = document.getElementById('cart-empty-message');
        const clearCartButton = document.getElementById('clear-cart-btn');

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block'; // Muestra el mensaje "Tu carrito está vacío"
            cartSummary.style.display = 'none'; // Oculta el resumen
        } else {
            cartSummary.style.display = 'block'; // Muestra el resumen
            let totalPrice = 0;

            // Si hay productos, los recorremos y creamos una tarjeta para cada uno
            cart.forEach(product => {
                totalPrice += product.price; // Suma el precio de cada producto
                const cartItemHtml = `
                    <div class="col-md-4 mb-4">
                        <div class="card h-100">
                            <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: contain; padding: 10px;">
                            <div class="card-body">
                                <h5 class="card-title">${product.name}</h5>
                                <p class="card-text">Precio: $${product.price.toLocaleString('es-CL')}</p>
                            </div>
                        </div>
                    </div>
                `;
                cartContainer.innerHTML += cartItemHtml; // Agrega la tarjeta al contenedor
            });

            // Actualiza el precio total en la página
            document.getElementById('cart-total-price').innerText = `$${totalPrice.toLocaleString('es-CL')}`;
        }

        // Lógica para el botón de vaciar carrito
        if (clearCartButton) {
            clearCartButton.addEventListener('click', () => {
                if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
                    // Borra los datos del carrito del almacenamiento local
                    localStorage.removeItem('cart');
                    // Recarga la página para que se muestre el carrito vacío
                    location.reload();
                }
            });
        }
    }
});
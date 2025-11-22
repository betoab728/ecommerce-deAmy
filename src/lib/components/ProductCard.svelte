<script lang="ts">
    import type { Product } from '../data/products';
    import { cart } from '../stores/cart';

    export let product: Product;

    function handleAdd() {
        cart.addToCart(product);
    }
</script>

<div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <div class="h-48 overflow-hidden">
        <img src={product.image} alt={product.name} class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
    </div>
    <div class="p-4">
        <h3 class="text-lg font-bold text-amber-900">{product.name}</h3>
        <p class="text-gray-600 text-sm mt-1 h-10 line-clamp-2">{product.description}</p>
        <div class="mt-4 flex items-center justify-between">
            <span class="text-xl font-bold text-amber-700">S/.{product.price}</span>
            <button 
                on:click={handleAdd}
                class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
                <span>Agregar</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </button>
        </div>
    </div>
</div>

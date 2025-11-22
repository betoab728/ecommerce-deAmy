<script lang="ts">
    import { products } from '$lib/data/products';
    import ProductCard from '$lib/components/ProductCard.svelte';
    import Navbar from '$lib/components/Navbar.svelte';
    import Cart from '$lib/components/Cart.svelte';

    let isCartOpen = false;

    function toggleCart() {
        isCartOpen = !isCartOpen;
    }
</script>

<div class="min-h-screen bg-gray-50">
    <Navbar onCartClick={toggleCart} />
    
    <Cart isOpen={isCartOpen} onClose={() => isCartOpen = false} />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
               Panaderia D'amy - Iniciamos la campaña Navideña
            </h2>
            <p class="mt-4 text-xl text-gray-500">
                Horneados diariamente con los mejores ingredientes.
            </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each products as product (product.id)}
                <ProductCard {product} />
            {/each}
        </div>
    </main>
</div>

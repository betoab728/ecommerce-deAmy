<script lang="ts">
    import { cart, cartTotal } from '$lib/stores/cart';
    import Navbar from '$lib/components/Navbar.svelte';
    import Cart from '$lib/components/Cart.svelte';

    let isCartOpen = false;
    
    // Form data
    let formData = {
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        postalCode: ''
    };

    function toggleCart() {
        isCartOpen = !isCartOpen;
    }

    function handleSubmit() {
        alert('¡Gracias por tu compra! Esta es solo una demo.');
        // Aquí iría la lógica real de procesamiento
    }
</script>

<div class="min-h-screen bg-gray-50">
    <Navbar onCartClick={toggleCart} />
    <Cart isOpen={isCartOpen} onClose={() => isCartOpen = false} />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="max-w-2xl mx-auto lg:max-w-none">
            <h1 class="sr-only">Checkout</h1>

            <form on:submit|preventDefault={handleSubmit} class="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                <div>
                    <h2 class="text-lg font-medium text-gray-900">Información de Contacto y Envío</h2>

                    <div class="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                        <div>
                            <label for="first-name" class="block text-sm font-medium text-gray-700">Nombre</label>
                            <div class="mt-1">
                                <input type="text" id="first-name" bind:value={formData.firstName} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>

                        <div>
                            <label for="last-name" class="block text-sm font-medium text-gray-700">Apellidos</label>
                            <div class="mt-1">
                                <input type="text" id="last-name" bind:value={formData.lastName} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>

                        <div class="sm:col-span-2">
                            <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                            <div class="mt-1">
                                <input type="email" id="email" bind:value={formData.email} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>

                        <div class="sm:col-span-2">
                            <label for="address" class="block text-sm font-medium text-gray-700">Dirección</label>
                            <div class="mt-1">
                                <input type="text" id="address" bind:value={formData.address} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>

                        <div>
                            <label for="city" class="block text-sm font-medium text-gray-700">Ciudad</label>
                            <div class="mt-1">
                                <input type="text" id="city" bind:value={formData.city} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>

                        <div>
                            <label for="postal-code" class="block text-sm font-medium text-gray-700">Código Postal</label>
                            <div class="mt-1">
                                <input type="text" id="postal-code" bind:value={formData.postalCode} required class="block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm border p-2">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Order Summary -->
                <div class="mt-10 lg:mt-0">
                    <h2 class="text-lg font-medium text-gray-900">Resumen del Pedido</h2>

                    <div class="mt-4 rounded-lg border border-gray-200 bg-white shadow-sm">
                        <ul role="list" class="divide-y divide-gray-200">
                            {#each $cart as item}
                                <li class="flex py-6 px-4 sm:px-6">
                                    <div class="flex-shrink-0">
                                        <img src={item.image} alt={item.name} class="w-20 rounded-md">
                                    </div>

                                    <div class="ml-6 flex flex-1 flex-col">
                                        <div class="flex">
                                            <div class="min-w-0 flex-1">
                                                <h4 class="text-sm font-medium text-gray-700 hover:text-gray-800">{item.name}</h4>
                                            </div>
                                        </div>

                                        <div class="flex flex-1 items-end justify-between pt-2">
                                            <p class="mt-1 text-sm font-medium text-gray-900">${item.price}</p>
                                            <div class="ml-4">
                                                <p class="text-sm text-gray-500">Cant: {item.quantity}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            {/each}
                            
                            {#if $cart.length === 0}
                                <li class="py-6 px-4 sm:px-6 text-center text-gray-500">
                                    No hay productos en el carrito.
                                </li>
                            {/if}
                        </ul>
                        <dl class="border-t border-gray-200 py-6 px-4 sm:px-6 space-y-6">
                            <div class="flex items-center justify-between">
                                <dt class="text-base font-medium">Total</dt>
                                <dd class="text-base font-medium text-gray-900">${$cartTotal}</dd>
                            </div>
                        </dl>

                        <div class="border-t border-gray-200 py-6 px-4 sm:px-6">
                            <button type="submit" disabled={$cart.length === 0} class="w-full rounded-md border border-transparent bg-amber-600 py-3 px-4 text-base font-medium text-white shadow-sm hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-50 disabled:bg-gray-300 disabled:cursor-not-allowed">
                                Confirmar Pedido
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    </main>
</div>

<script lang="ts">
    import { cart, cartTotal, type CartItem } from '../stores/cart';
    import { fade, fly } from 'svelte/transition';

    export let isOpen = false;
    export let onClose: () => void;
</script>

{#if isOpen}
    <div class="fixed inset-0 z-50" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
        <!-- Background backdrop -->
        <div class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" on:click={onClose} transition:fade></div>

        <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div class="pointer-events-auto w-screen max-w-md" transition:fly={{ x: 300, duration: 300 }}>
                <div class="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div class="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                        <div class="flex items-start justify-between">
                            <h2 class="text-lg font-medium text-gray-900" id="slide-over-title">Tu Pedido</h2>
                            <div class="ml-3 flex h-7 items-center">
                                <button type="button" class="-m-2 p-2 text-gray-400 hover:text-gray-500" on:click={onClose}>
                                    <span class="sr-only">Cerrar panel</span>
                                    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div class="mt-8">
                            <div class="flow-root">
                                <ul role="list" class="-my-6 divide-y divide-gray-200">
                                    {#if $cart.length === 0}
                                        <li class="py-6 text-center text-gray-500">
                                            Tu Pedido está vacío. ¡Agrega algo delicioso!
                                        </li>
                                    {:else}
                                        {#each $cart as item (item.id)}
                                            <li class="flex py-6">
                                                <div class="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                                    <img src={item.image} alt={item.name} class="h-full w-full object-cover object-center">
                                                </div>

                                                <div class="ml-4 flex flex-1 flex-col">
                                                    <div>
                                                        <div class="flex justify-between text-base font-medium text-gray-900">
                                                            <h3>{item.name}</h3>
                                                            <p class="ml-4">S/.{item.price * item.quantity}</p>
                                                        </div>
                                                    </div>
                                                    <div class="flex flex-1 items-end justify-between text-sm">
                                                        <div class="flex items-center border rounded-md">
                                                            <button class="px-2 py-1 hover:bg-gray-100" on:click={() => cart.decreaseQuantity(item.id)}>-</button>
                                                            <p class="px-2 text-gray-500">{item.quantity}</p>
                                                            <button class="px-2 py-1 hover:bg-gray-100" on:click={() => cart.addToCart(item)}>+</button>
                                                        </div>

                                                        <button type="button" class="font-medium text-amber-600 hover:text-amber-500" on:click={() => cart.removeFromCart(item.id)}>Eliminar</button>
                                                    </div>
                                                </div>
                                            </li>
                                        {/each}
                                    {/if}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-gray-200 px-4 py-6 sm:px-6">
                        <div class="flex justify-between text-base font-medium text-gray-900">
                            <p>Subtotal</p>
                            <p>S/. {$cartTotal}</p>
                        </div>
                        <p class="mt-0.5 text-sm text-gray-500">Envío e impuestos calculados al finalizar.</p>
                        <div class="mt-6">
                            <a href="/checkout" on:click={onClose} class="flex items-center justify-center rounded-md border border-transparent bg-amber-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-amber-700">Pagar</a>
                        </div>
                        <div class="mt-6 flex justify-center text-center text-sm text-gray-500">
                            <p>
                                o
                                <button type="button" class="font-medium text-amber-600 hover:text-amber-500" on:click={onClose}>
                                    Continuar Comprando
                                    <span aria-hidden="true"> &rarr;</span>
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
{/if}

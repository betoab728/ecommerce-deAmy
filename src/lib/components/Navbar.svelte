<script lang="ts">
    import { cartCount } from '../stores/cart';
    export let onCartClick: () => void;
</script>

<nav class="bg-amber-50 border-b border-amber-100 sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
            <div class="flex items-center">
                <div class="flex-shrink-0 flex items-center gap-2">
                    <span class="text-2xl">🥐</span>
                    <h1 class="text-xl font-bold text-amber-900">D' AMY</h1>
                </div>
            </div>
            <div class="flex items-center">
                <button 
                    on:click={onCartClick}
                    class="p-2 rounded-full text-amber-900 hover:bg-amber-100 relative transition-colors"
                >
                    <span class="sr-only">Ver carrito</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                    {#if $cartCount > 0}
                        <span class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                            {$cartCount}
                        </span>
                    {/if}
                </button>
            </div>
        </div>
    </div>
</nav>

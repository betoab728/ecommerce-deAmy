import { writable, derived } from 'svelte/store';
import type { Product } from '../data/products';

export interface CartItem extends Product {
    quantity: number;
}

function createCart() {
    const { subscribe, update, set } = writable<CartItem[]>([]);

    return {
        subscribe,
        addToCart: (product: Product) => update(items => {
            const existingItem = items.find(item => item.id === product.id);
            if (existingItem) {
                return items.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...items, { ...product, quantity: 1 }];
        }),
        removeFromCart: (productId: number) => update(items => {
            return items.filter(item => item.id !== productId);
        }),
        decreaseQuantity: (productId: number) => update(items => {
            const existingItem = items.find(item => item.id === productId);
            if (existingItem && existingItem.quantity > 1) {
                return items.map(item =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }
            return items.filter(item => item.id !== productId);
        }),
        clear: () => set([])
    };
}

export const cart = createCart();

export const cartTotal = derived(cart, $cart =>
    $cart.reduce((total, item) => total + (item.price * item.quantity), 0)
);

export const cartCount = derived(cart, $cart =>
    $cart.reduce((count, item) => count + item.quantity, 0)
);

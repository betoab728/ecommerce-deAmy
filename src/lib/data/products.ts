export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Queque de Vainilla",
        price: 15,
        description: "Clásico queque con cubierta dulce de vainilla.",
        image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Croissant de Mantequilla",
        price: 25,
        description: "Hojaldre crujiente hecho con mantequilla 100% natural.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Dona de Chocolate",
        price: 20,
        description: "Dona esponjosa cubierta con chocolate semiamargo.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Baguette Artesanal",
        price: 35,
        description: "Pan de corteza crujiente y miga suave, fermentación lenta.",
        image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Muffin de Arándanos",
        price: 28,
        description: "Muffin suave repleto de arándanos frescos.",
        image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Rol de Canela",
        price: 30,
        description: "Rollo glaseado con un toque intenso de canela.",
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop"
    }
];

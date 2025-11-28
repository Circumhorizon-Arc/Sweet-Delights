
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    rating: number;
    reviews: number;
    popular: boolean;
    ingredients?: string[];
}

export const categories = [
    { id: 'cakes', name: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop' },
    { id: 'cupcakes', name: 'Cupcakes', image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=1000&auto=format&fit=crop' },
    { id: 'pastries', name: 'Pastries', image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=1000&auto=format&fit=crop' },
    { id: 'bread', name: 'Bread', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop' },
    { id: 'cookies', name: 'Cookies', image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf38a?q=80&w=1000&auto=format&fit=crop' },
];

export const products: Product[] = [
    {
        id: '1',
        name: 'Strawberry Bliss Cake',
        description: 'A light and airy sponge cake layered with fresh strawberries and whipped cream.',
        price: 35.00,
        category: 'cakes',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1000&auto=format&fit=crop',
        rating: 4.8,
        reviews: 124,
        popular: true,
        ingredients: ['Flour', 'Sugar', 'Eggs', 'Strawberries', 'Cream'],
    },
    {
        id: '2',
        name: 'Chocolate Fudge Cupcake',
        description: 'Rich chocolate cupcake topped with decadent fudge frosting.',
        price: 4.50,
        category: 'cupcakes',
        image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=1000&auto=format&fit=crop',
        rating: 4.9,
        reviews: 89,
        popular: true,
        ingredients: ['Flour', 'Cocoa Powder', 'Sugar', 'Butter', 'Eggs'],
    },
    {
        id: '3',
        name: 'Butter Croissant',
        description: 'Classic French croissant with a flaky, golden-brown crust.',
        price: 3.50,
        category: 'pastries',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f40388085?q=80&w=1000&auto=format&fit=crop',
        rating: 4.7,
        reviews: 210,
        popular: true,
        ingredients: ['Flour', 'Butter', 'Yeast', 'Sugar', 'Salt'],
    },
    {
        id: '4',
        name: 'Sourdough Loaf',
        description: 'Artisanal sourdough bread with a crispy crust and soft interior.',
        price: 8.00,
        category: 'bread',
        image: 'https://images.unsplash.com/photo-1585478402431-3118513bd111?q=80&w=1000&auto=format&fit=crop',
        rating: 4.9,
        reviews: 156,
        popular: false,
        ingredients: ['Flour', 'Water', 'Salt', 'Sourdough Starter'],
    },
    {
        id: '5',
        name: 'Choco Chip Cookies',
        description: 'Chewy cookies loaded with premium chocolate chips.',
        price: 12.00,
        category: 'cookies',
        image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf38a?q=80&w=1000&auto=format&fit=crop',
        rating: 4.8,
        reviews: 342,
        popular: true,
        ingredients: ['Flour', 'Butter', 'Sugar', 'Chocolate Chips', 'Eggs'],
    },
    {
        id: '6',
        name: 'Red Velvet Cake',
        description: 'Classic red velvet cake with cream cheese frosting.',
        price: 40.00,
        category: 'cakes',
        image: 'https://images.unsplash.com/photo-1586788680434-30d32443d516?q=80&w=1000&auto=format&fit=crop',
        rating: 4.7,
        reviews: 98,
        popular: false,
        ingredients: ['Flour', 'Sugar', 'Cocoa Powder', 'Buttermilk', 'Cream Cheese'],
    },
    {
        id: '7',
        name: 'Blueberry Muffin',
        description: 'Moist muffin bursting with fresh blueberries.',
        price: 3.75,
        category: 'pastries',
        image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=1000&auto=format&fit=crop',
        rating: 4.6,
        reviews: 76,
        popular: false,
        ingredients: ['Flour', 'Sugar', 'Blueberries', 'Butter', 'Eggs'],
    },
    {
        id: '8',
        name: 'Macarons Box',
        description: 'Assorted French macarons in various flavors.',
        price: 25.00,
        category: 'cookies',
        image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=1000&auto=format&fit=crop',
        rating: 4.9,
        reviews: 180,
        popular: true,
        ingredients: ['Almond Flour', 'Sugar', 'Egg Whites', 'Butter', 'Flavorings'],
    },
];

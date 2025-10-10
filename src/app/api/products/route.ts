import { NextResponse } from 'next/server';

export async function GET() {
    const products = [
            { id: 1, name: 'Nebula Headphones Pro', price: 299, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', category: 'Audio', rating: 4.8, reviews: 1247, sales: 3542, trending: true },
            { id: 2, name: 'Crystal Timepiece', price: 899, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', category: 'Luxury', rating: 4.9, reviews: 892, sales: 1203, trending: false },
            { id: 3, name: 'Zen Echo Speaker', price: 199, img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', category: 'Audio', rating: 4.7, reviews: 2134, sales: 5621, trending: true },
            { id: 4, name: 'Prism Smart Lamp', price: 149, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop', category: 'Home', rating: 4.6, reviews: 1567, sales: 4231, trending: false },
            { id: 5, name: 'Quantum Precision Mouse', price: 79, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', category: 'Tech', rating: 4.8, reviews: 3421, sales: 8934, trending: true },
            { id: 6, name: 'Velvet Luxe Bag', price: 599, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop', category: 'Fashion', rating: 4.9, reviews: 654, sales: 892, trending: false },
            { id: 8, name: 'Neon Wave Keyboard', price: 259, img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop', category: 'Tech', rating: 4.8, reviews: 1923, sales: 4567, trending: false },
            { id: 9, name: 'Solar Charge Station', price: 189, img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop', category: 'Tech', rating: 4.6, reviews: 1432, sales: 3214, trending: false },
            { id: 10, name: 'Silk Touch Scarf', price: 129, img: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop', category: 'Fashion', rating: 4.5, reviews: 876, sales: 2134, trending: false },
            { id: 12, name: 'Studio Webcam 4K', price: 349, img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop', category: 'Tech', rating: 4.9, reviews: 2341, sales: 4123, trending: true }
        ];
    return NextResponse.json(products);
}
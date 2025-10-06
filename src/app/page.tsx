'use client';
import React, { useState, useEffect, useRef } from 'react';
import { MagnifyingGlass, ShoppingCart, User, Star, TrendUp, Fire } from 'phosphor-react';
import { Sparkle } from 'lucide-react';

export default function Home() {
  const [scrollPos, setScrollPos] = useState(0);
  const [aiOrbPos, setAiOrbPos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('all');
  const scrollRef = useRef<HTMLDivElement>(null);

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

  const categories = ['all', 'Audio', 'Tech', 'Home', 'Fashion', 'Luxury'];

  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter(p => p.category === activeTab);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        setScrollPos(scrollRef.current.scrollTop);
      }
    };

    const interval = setInterval(() => {
      setAiOrbPos({
        x: Math.sin(Date.now() / 2000) * 10,
        y: Math.cos(Date.now() / 3000) * 10
      });
    }, 50);

    if (scrollRef.current) {
      scrollRef.current.addEventListener('scroll', handleScroll);
    }

    return () => {
      clearInterval(interval);
      if (scrollRef.current) {
        scrollRef.current.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-y-auto" ref={scrollRef}>
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-emerald-50"></div>
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-300 rounded-full opacity-10 blur-3xl"
          style={{ transform: `translateY(${scrollPos * 0.3}px)` }}
        ></div>
        <div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-300 rounded-full opacity-10 blur-3xl"
          style={{ transform: `translateY(${-scrollPos * 0.2}px)` }}
        ></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 px-8 py-6 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-12">
            <h1 className="text-2xl font-bold tracking-wider text-slate-900">
              EN<span className="text-emerald-500">-</span>CART
            </h1>
            <div className="hidden md:flex gap-8 text-sm text-slate-600">
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">Products</a>
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">Collections</a>
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">About</a>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-10 blur transition-opacity"></div>
              <div className="relative flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 hover:border-emerald-300 transition-colors">
                <MagnifyingGlass className="w-4 h-4 text-slate-500" weight="bold" />
                <input 
                  type="text" 
                  placeholder="Search products..."
                  className="bg-transparent border-none outline-none text-sm w-48 placeholder-slate-400"
                />
              </div>
            </div>
            
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-slate-700" weight="bold" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full text-xs flex items-center justify-center text-white font-bold">3</span>
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <User className="w-5 h-5 text-slate-700" weight="bold" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-12 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight text-slate-900">
            Discover Products<br />Powered by <span className="text-emerald-600">Intelligence</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            AI-curated shopping experience with real-time insights and personalized recommendations
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap ${
                activeTab === cat
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 hover:border-emerald-300'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              className="group relative"
              style={{
                animation: `fadeIn 0.5s ease-out ${idx * 0.1}s both`
              }}
            >
              <div className="absolute inset-0 bg-emerald-400 rounded-3xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity"></div>
              <div className="relative bg-white border border-slate-200 rounded-3xl p-6 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 h-full flex flex-col group-hover:-translate-y-1">
                <div className="mb-4 transform group-hover:scale-105 transition-transform duration-300 overflow-hidden rounded-2xl">
                  <img src={product.img} alt={product.name} className="w-full h-48 object-cover" />
                </div>
                <div className="flex-grow space-y-2">
                  <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400" weight="fill" />
                      <span className="text-sm font-medium text-slate-700">{product.rating}</span>
                    </div>
                    <span className="text-xs text-slate-500">({product.reviews.toLocaleString()})</span>
                  </div>
                  
                  <div className="text-xs text-slate-500">
                    {product.sales.toLocaleString()} sold
                  </div>
                  
                  <p className="text-2xl font-bold text-emerald-600">${product.price}</p>
                </div>
                <button className="mt-4 w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-all shadow-md hover:shadow-lg">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Assistant Orb */}
      <div 
        className="fixed bottom-8 right-8 z-50"
        style={{
          transform: `translate(${aiOrbPos.x}px, ${aiOrbPos.y}px)`
        }}
      >
        <div className="relative group cursor-pointer">
          <div className="absolute inset-0 bg-emerald-400 rounded-full opacity-30 blur-2xl animate-pulse"></div>
          <div className="relative w-16 h-16 bg-white border-2 border-emerald-200 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
            <Sparkle className="w-7 h-7 text-emerald-500" />
          </div>
          <div className="absolute bottom-full right-0 mb-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 w-64 shadow-xl">
              <p className="text-sm text-slate-700">
                Hi! I'm your AI assistant. Need help finding the perfect product?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Star } from 'phosphor-react';
import axios from 'axios';
import AIorb from './components/ORB';
import Navbar from './components/homepage/Navbar';



export default function Home() {
  const [scrollPos, setScrollPos] = useState(0);
  const [aiOrbPos, setAiOrbPos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('all');
  const scrollRef = useRef<HTMLDivElement>(null);

  const [products , setProducts] = useState<any>([]);

  const categories = ['all', 'Audio', 'Tech', 'Home', 'Fashion', 'Luxury'];

  useEffect(() => {
    (async () =>{
    const response = await axios.get(`/api/products`);
    setProducts(response.data);
    })();
  }, []);

  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter((p : any) => p.category === activeTab);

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
      <Navbar />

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
          {filteredProducts.map((product : any, idx : number) => (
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

      <AIorb aiOrbPos={aiOrbPos} />
    </div>
  );
}
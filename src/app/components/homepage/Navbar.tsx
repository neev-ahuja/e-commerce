import React from 'react'
import { MagnifyingGlass, ShoppingCart, User } from 'phosphor-react';
const Navbar = () => {
  return (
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
  )
}

export default Navbar

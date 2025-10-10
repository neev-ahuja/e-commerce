import React from 'react'
import { Sparkle } from 'phosphor-react'

const AIorb = ({aiOrbPos} : {aiOrbPos :{x : number , y : number}}) => {
  return (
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
  )
}

export default AIorb

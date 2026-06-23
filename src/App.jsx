import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';

// Dynamic specifications dataset
const carSpecs = {
  'Model S': {
    range: '405 mi',
    acceleration: '1.99 s 0-60 mph',
    topSpeed: '200 mph',
    peakPower: '1,020 hp',
    price: '$89,990',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800'
  },
  'Model 3': {
    range: '341 mi',
    acceleration: '4.2 s 0-60 mph',
    topSpeed: '125 mph',
    peakPower: '394 hp',
    price: '$38,990',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
  },
  'Model X': {
    range: '326 mi',
    acceleration: '2.5 s 0-60 mph',
    topSpeed: '149 mph',
    peakPower: '1,020 hp',
    price: '$94,990',
    image: 'https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?auto=format&fit=crop&q=80&w=800'
  },
  'Model Y': {
    range: '320 mi',
    acceleration: '3.5 s 0-60 mph',
    topSpeed: '155 mph',
    peakPower: '455 hp',
    price: '$44,990',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800'
  },
  'Cybertruck': {
    range: '340 mi',
    acceleration: '2.6 s 0-60 mph',
    topSpeed: '130 mph',
    peakPower: '845 hp',
    price: '$79,990',
    image: 'https://images.unsplash.com/photo-1605558202076-747220a27329?auto=format&fit=crop&q=80&w=800'
  }
};

export default function App() {
  const [selectedModel, setSelectedModel] = useState('Model S');
  const activeCar = carSpecs[selectedModel];

  return (
    <div className="bg-black text-white min-h-screen font-sans antialiased scroll-smooth">
      <Navbar />
      <HeroSection />

      {/* Interactive Specifications Section */}
      <section id="specs" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-wide">
            Compare Models & Specifications
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto text-sm">
            Select a model below to explore performance metrics, range configurations, and structural layouts.
          </p>
          
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {Object.keys(carSpecs).map((model) => (
              <button
                key={model}
                onClick={() => setSelectedModel(model)}
                className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  selectedModel === model
                    ? 'bg-white text-black shadow-md'
                    : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800'
                }`}
              >
                {model}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-zinc-950 p-8 md:p-12 rounded-3xl border border-zinc-900">
          
          {/* Left: Car Image Display */}
          <div className="overflow-hidden rounded-2xl bg-zinc-900 aspect-video flex items-center justify-center relative group shadow-2xl">
            <img 
              src={activeCar.image} 
              alt={selectedModel} 
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-xs font-semibold px-3 py-1.5 rounded border border-white/10">
              Est. Base MSRP: {activeCar.price}
            </div>
          </div>

          {/* Right: Technical Stats Grid */}
          <div className="flex flex-col justify-between h-full space-y-8">
            <div>
              <span className="text-[#3e6ae1] font-semibold text-xs tracking-widest uppercase">Performance Specs</span>
              <h3 className="text-4xl font-bold mt-1 tracking-tight">{selectedModel}</h3>
            </div>

            <div className="grid grid-cols-2 gap-y-8 gap-x-4 border-y border-zinc-900 py-6">
              <div>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Range (EPA est.)</p>
                <p className="text-2xl md:text-3xl font-semibold text-zinc-100 mt-1">{activeCar.range}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Acceleration</p>
                <p className="text-2xl md:text-3xl font-semibold text-zinc-100 mt-1">{activeCar.acceleration}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Top Speed</p>
                <p className="text-2xl md:text-3xl font-semibold text-zinc-100 mt-1">{activeCar.topSpeed}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Peak Power</p>
                <p className="text-2xl md:text-3xl font-semibold text-zinc-100 mt-1">{activeCar.peakPower}</p>
              </div>
            </div>

            <div className="w-full">
              <button className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-3 px-6 rounded-md transition text-center text-sm shadow-md">
                Order {selectedModel} Now
              </button>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
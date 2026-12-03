/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Award, Sparkles, Layout, Eye, Layers, Settings, BookOpen, 
  Linkedin, Globe, Mail, ChevronRight, Menu, X, Check, Heart
} from 'lucide-react';
import { CartItem } from './types';

// Panel components
import CaseStudyPanel from './components/CaseStudyPanel';
import BrandingPanel from './components/BrandingPanel';
import UXResearchPanel from './components/UXResearchPanel';
import WireframePanel from './components/WireframePanel';
import HighFidelityPanel from './components/HighFidelityPanel';
import DesignSystemPanel from './components/DesignSystemPanel';
import DeveloperHandoffPanel from './components/DeveloperHandoffPanel';

type ActivePanel = 'case-study' | 'branding' | 'ux-research' | 'wireframes' | 'hifi' | 'design-system' | 'handoff';

export default function App() {
  const [activePanel, setActivePanel] = useState<ActivePanel>('case-study');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Unified shopping cart state for interactive prototype
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      // Check if duplicate item exists
      const existingIdx = prevCart.findIndex(
        (item) => 
          item.product.id === newItem.product.id && 
          item.selectedSize === newItem.selectedSize &&
          item.selectedColor.name === newItem.selectedColor.name
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [...prevCart, newItem];
    });
  };

  const handleRemoveFromCart = (idx: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== idx));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const panelsInfo = [
    { id: 'case-study' as ActivePanel, label: '01 / Case Study', icon: Award, description: 'Comprehensive portfolio review' },
    { id: 'branding' as ActivePanel, label: '02 / Brand Identity', icon: BookOpen, description: 'Logos, guidelines, typographies' },
    { id: 'ux-research' as ActivePanel, label: '03 / UX Research', icon: Sparkles, description: 'SWOT, personas, sitemaps' },
    { id: 'wireframes' as ActivePanel, label: '04 / 21 Wireframes', icon: Layout, description: 'Lo-Fi blueprint schematics' },
    { id: 'hifi' as ActivePanel, label: '05 / Live Prototype', icon: Eye, description: 'Interactive luxury catalog' },
    { id: 'design-system' as ActivePanel, label: '06 / Component Library', icon: Layers, description: 'Active responsive controls' },
    { id: 'handoff' as ActivePanel, label: '07 / Dev Handoff', icon: Settings, description: 'Automated tokens & CSS classes' }
  ];

  return (
    <div className="min-h-screen bg-luxury-sand text-luxury-black font-sans flex flex-col antialiased">
      
      {/* Upper Portfolio Banner (Professional Identity) */}
      <header className="bg-luxury-black text-white border-b border-luxury-charcoal py-4.5 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 z-40 relative">
        <div className="flex items-center gap-4">
          <div className="h-9 w-9 bg-gold-400 flex items-center justify-center font-serif text-sm font-bold text-luxury-black">
            LC
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tighter">LuxeCart<span className="text-gold-500">.</span> Design Platform</h1>
            <p className="font-sans text-[10px] text-gold-400 uppercase tracking-[0.2em] font-semibold mt-0.5">Coalition Technologies Portfolio — Senior Web/UI Designer candidate</p>
          </div>
        </div>

        {/* Portfolio quick links */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <a 
            href="https://www.linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 text-gray-300 hover:text-gold-400 transition-colors"
          >
            <Linkedin className="h-4 w-4" />
            <span className="hidden md:inline">LinkedIn</span>
          </a>
          <a 
            href="mailto:jitenmoni8@gmail.com" 
            className="flex items-center gap-1.5 text-gray-300 hover:text-gold-400 transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden md:inline">Contact</span>
          </a>
          <span className="bg-luxury-charcoal border border-gold-400/20 text-gold-400 px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold">
            Status: ATS Premium
          </span>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col xl:flex-row relative">
        
        {/* Left Navigation Sidebar (Desktop) */}
        <aside className="hidden xl:flex flex-col w-80 bg-white border-r border-luxury-cream p-8 justify-between shrink-0">
          <div className="space-y-8">
            <div className="space-y-1">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold-600 font-bold">PORTFOLIO INDEX</span>
              <h2 className="font-serif text-xl font-medium tracking-wide text-luxury-black">Platform Navigator</h2>
            </div>

            <nav className="space-y-1" aria-label="Main Navigation Panels Selector">
              {panelsInfo.map((p) => {
                const Icon = p.icon;
                const isActive = activePanel === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActivePanel(p.id)}
                    className={`w-full text-left px-4 py-3 rounded-sm transition-all flex items-start gap-4 group relative ${
                      isActive 
                        ? 'bg-luxury-cream text-luxury-black font-semibold' 
                        : 'text-gray-500 hover:bg-luxury-sand/40 hover:text-luxury-black'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/4 h-1/2 w-1 bg-gold-500 rounded-r-sm"></span>
                    )}
                    <Icon className={`h-5 w-5 mt-0.5 shrink-0 transition-colors ${isActive ? 'text-gold-600' : 'text-gray-400 group-hover:text-gold-500'}`} />
                    <div className="min-w-0">
                      <span className="font-display text-xs uppercase tracking-wider block">{p.label.split(' / ')[1]}</span>
                      <span className="font-mono text-[9px] text-gray-400 block mt-0.5 group-hover:text-gray-600 truncate">{p.description}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer Metadata */}
          <div className="border-t border-luxury-cream pt-6 space-y-3">
            <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
              <span>DESIGN SYSTEM</span>
              <span>v1.0.0 (2026)</span>
            </div>
            <p className="font-sans text-[11px] text-gray-500 leading-normal">
              Every detail optimized for high fidelity rendering. Compatible with standard viewport and touch inputs.
            </p>
          </div>
        </aside>

        {/* Mobile Navigation Header */}
        <div className="xl:hidden bg-white border-b border-luxury-cream px-6 py-4 flex justify-between items-center z-30 relative shadow-xs">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-sm uppercase tracking-widest text-gold-600">LuxeCart</span>
            <span className="text-gray-300">|</span>
            <span className="font-display text-xs text-gray-500 uppercase tracking-wider">
              {panelsInfo.find(p => p.id === activePanel)?.label.split(' / ')[1]}
            </span>
          </div>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-luxury-black hover:bg-luxury-sand rounded-sm"
            aria-label="Open directory panel"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Slide-down Directory Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden absolute top-[57px] inset-x-0 bg-white border-b border-luxury-cream z-20 shadow-xl p-6 space-y-4 animate-slide-down">
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold-600 font-bold block mb-2">DIRECTORY INDEX</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {panelsInfo.map((p) => {
                const Icon = p.icon;
                const isActive = activePanel === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActivePanel(p.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-sm transition-all flex items-start gap-3 ${
                      isActive ? 'bg-luxury-cream text-luxury-black font-semibold' : 'text-gray-500 hover:bg-luxury-sand/30'
                    }`}
                  >
                    <Icon className="h-5 w-5 mt-0.5 text-gold-600 shrink-0" />
                    <div>
                      <span className="font-display text-xs uppercase tracking-wider block">{p.label.split(' / ')[1]}</span>
                      <span className="font-mono text-[8px] text-gray-400 block mt-0.5">{p.description}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Content Panel Canvas */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto max-w-7xl mx-auto w-full">
          {activePanel === 'case-study' && <CaseStudyPanel />}
          {activePanel === 'branding' && <BrandingPanel />}
          {activePanel === 'ux-research' && <UXResearchPanel />}
          {activePanel === 'wireframes' && <WireframePanel />}
          {activePanel === 'hifi' && (
            <HighFidelityPanel 
              onAddToCartGlobal={handleAddToCart}
              cart={cart}
              onRemoveFromCart={handleRemoveFromCart}
              onClearCart={handleClearCart}
            />
          )}
          {activePanel === 'design-system' && <DesignSystemPanel />}
          {activePanel === 'handoff' && <DeveloperHandoffPanel />}
        </main>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, CartItem } from '../types';
import { initialProducts } from '../designSystemData';
import { 
  Laptop, Tablet as TabletIcon, Smartphone, Heart, ShoppingBag, 
  ChevronRight, Filter, Star, Info, Check, Trash2, ArrowLeft,
  Lock, CreditCard, Sparkles, Send, X, AlertCircle
} from 'lucide-react';
import React, { useState, useMemo } from 'react';

interface HighFidelityPanelProps {
  onAddToCartGlobal: (item: CartItem) => void;
  cart: CartItem[];
  onRemoveFromCart: (idx: number) => void;
  onClearCart: () => void;
}

export default function HighFidelityPanel({ 
  onAddToCartGlobal, 
  cart, 
  onRemoveFromCart, 
  onClearCart 
}: HighFidelityPanelProps) {
  // Device Frame State
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  
  // Page Navigation inside Prototype
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'details' | 'checkout' | 'success'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProducts[0]);
  
  // Shop Filters
  const [shopCategory, setShopCategory] = useState<string>('All');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('All');
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('curated');

  // Detail Page selectors
  const [detailSize, setDetailSize] = useState<string>('S');
  const [detailColorIdx, setDetailColorIdx] = useState<number>(0);
  const [isAccordionOpen, setIsAccordionOpen] = useState<{ materials: boolean; shipping: boolean }>({
    materials: true,
    shipping: false
  });

  // Checkout inputs
  const [checkoutStep, setCheckoutStep] = useState<number>(1); // 1 = shipping, 2 = payment
  const [shippingForm, setShippingForm] = useState({
    email: 'elena@ux.com',
    fullName: 'Elena Rostova',
    address: '12 Mercer Street',
    city: 'New York',
    zip: '10013',
    cardNo: '4111 2222 3333 4444',
    cardExp: '12/28',
    cardCvv: '382'
  });

  // Feedback notifications
  const [notification, setNotification] = useState<string | null>(null);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [subscriberEmail, setSubscriberEmail] = useState('');

  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleToggleWishlist = (pId: string, name: string) => {
    if (wishlistIds.includes(pId)) {
      setWishlistIds(wishlistIds.filter(id => id !== pId));
      triggerToast(`Removed "${name}" from your archive.`);
    } else {
      setWishlistIds([...wishlistIds, pId]);
      triggerToast(`Saved "${name}" to your archive.`);
    }
  };

  const handleAddProductToCart = (product: Product, size: string, colorIdx: number) => {
    const item: CartItem = {
      product,
      quantity: 1,
      selectedSize: size,
      selectedColor: {
        name: product.colors[colorIdx]?.name || product.colors[0].name,
        hex: product.colors[colorIdx]?.hex || product.colors[0].hex
      }
    };
    onAddToCartGlobal(item);
    triggerToast(`Added ${product.name} (${size}) to your bag.`);
  };

  // Filtered Products for Shop
  const filteredProducts = useMemo(() => {
    return initialProducts.filter(p => {
      const matchCategory = shopCategory === 'All' || p.category === shopCategory;
      const matchSize = selectedSizeFilter === 'All' || p.sizes.includes(selectedSizeFilter);
      const matchColor = selectedColorFilter === 'All' || p.colors.some(c => c.name.includes(selectedColorFilter));
      return matchCategory && matchSize && matchColor;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0; // Curated default
    });
  }, [shopCategory, selectedSizeFilter, selectedColorFilter, sortBy]);

  // Pricing summaries
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscriberEmail.trim()) {
      setEmailSubscribed(true);
      setSubscriberEmail('');
      triggerToast('Thank you for subscribing to LuxeCart newsletters.');
    }
  };

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="hifi-playground-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume IV — Responsive Prototypes</span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
            High-Fidelity<br />
            <span className="italic font-normal text-gold-500">Interaction Playground.</span>
          </h1>
          <p className="font-sans text-sm text-luxury-darkgray max-w-xl mt-4 leading-relaxed">
            Test responsive states and interactive scenarios directly. Toggle viewports to see custom containers, bento grids, and the full single-page transactional checkout flow.
          </p>
        </div>

        {/* Viewport Toggles */}
        <div className="flex bg-luxury-cream border border-luxury-cream p-1 rounded-sm gap-1 self-start md:self-end">
          <button 
            onClick={() => setViewport('desktop')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-display font-medium rounded-sm transition-all ${
              viewport === 'desktop' ? 'bg-luxury-black text-white shadow-sm' : 'text-gray-500 hover:text-luxury-black'
            }`}
            aria-label="Desktop viewport mockup mode"
          >
            <Laptop className="h-4 w-4" />
            <span className="hidden sm:inline">Desktop (1200px)</span>
          </button>
          <button 
            onClick={() => setViewport('tablet')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-display font-medium rounded-sm transition-all ${
              viewport === 'tablet' ? 'bg-luxury-black text-white shadow-sm' : 'text-gray-500 hover:text-luxury-black'
            }`}
            aria-label="Tablet viewport mockup mode"
          >
            <TabletIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Tablet (768px)</span>
          </button>
          <button 
            onClick={() => setViewport('mobile')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-display font-medium rounded-sm transition-all ${
              viewport === 'mobile' ? 'bg-luxury-black text-white shadow-sm' : 'text-gray-500 hover:text-luxury-black'
            }`}
            aria-label="Mobile viewport mockup mode"
          >
            <Smartphone className="h-4 w-4" />
            <span className="hidden sm:inline">Mobile (390px)</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Workspace */}
      <div className="flex flex-col items-center">
        {/* Toast Notification */}
        {notification && (
          <div className="fixed bottom-6 right-6 bg-luxury-black text-white px-5 py-3 rounded-sm border border-gold-400 shadow-xl flex items-center gap-3 z-50 animate-slide-up text-xs font-display">
            <Check className="h-4 w-4 text-gold-400" />
            <span>{notification}</span>
          </div>
        )}

        {/* Mockup Frame Wrapper */}
        <div 
          className={`bg-white border border-gray-300 rounded-lg shadow-2xl transition-all overflow-hidden relative flex flex-col`}
          style={{
            width: viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '768px' : '390px',
            maxWidth: '100%',
            height: '740px'
          }}
        >
          {/* Mock Browser/Device Header */}
          <div className="bg-luxury-cream border-b border-luxury-cream px-4 py-3 flex items-center justify-between select-none">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-400 block"></span>
              <span className="h-3 w-3 rounded-full bg-amber-400 block"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-400 block"></span>
            </div>
            <div className="bg-white border border-luxury-cream px-4 py-1 rounded-full text-[10px] font-mono text-gray-400 w-1/2 text-center truncate">
              https://www.luxecart.co/{activeTab === 'home' ? '' : activeTab}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-gold-700 font-bold">
              <span>EST. 2026</span>
            </div>
          </div>

          {/* Prototype Internal Navigation Bar */}
          <nav className="bg-luxury-sand border-b border-luxury-cream px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <button 
                onClick={() => setActiveTab('home')}
                className="font-serif text-2xl font-bold tracking-tighter text-luxury-black"
              >
                LuxeCart<span className="text-gold-500">.</span>
              </button>
              {viewport === 'desktop' && (
                <div className="flex items-center gap-6">
                  <button onClick={() => setActiveTab('shop')} className={`font-display text-xs uppercase tracking-wider ${activeTab === 'shop' ? 'text-gold-500 font-bold' : 'text-gray-600 hover:text-luxury-black'}`}>Shop All</button>
                  <button onClick={() => { setShopCategory('Womenswear'); setActiveTab('shop'); }} className="font-display text-xs uppercase tracking-wider text-gray-600 hover:text-luxury-black">Womenswear</button>
                  <button onClick={() => { setShopCategory('Menswear'); setActiveTab('shop'); }} className="font-display text-xs uppercase tracking-wider text-gray-600 hover:text-luxury-black">Menswear</button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => { setActiveTab('shop'); setShopCategory('All'); }} 
                className="p-1.5 text-gray-600 hover:text-luxury-black relative"
                aria-label="Filter or search catalogue"
              >
                <Filter className="h-4.5 w-4.5" />
              </button>
              <button 
                onClick={() => { setActiveTab('shop'); triggerToast("Reviewing your saved archive list."); }} 
                className="p-1.5 text-gray-600 hover:text-luxury-black relative"
                aria-label="Wishlist folder"
              >
                <Heart className="h-4.5 w-4.5" />
                {wishlistIds.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-500 text-white font-mono text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistIds.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => {
                  if (cart.length > 0) setActiveTab('checkout');
                  else triggerToast("Your bag is currently empty.");
                }}
                className="p-1.5 text-gray-600 hover:text-luxury-black relative"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-luxury-black text-white font-mono text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold border border-white">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* INNER CANVAS - Viewport responsive layout */}
          <div className="flex-1 overflow-y-auto bg-luxury-sand text-luxury-black font-sans scroll-smooth custom-scrollbar relative">
            
            {/* TAB: HOME */}
            {activeTab === 'home' && (
              <div className="animate-fade-in space-y-12 pb-16">
                {/* Hero Editorial Banner */}
                <div className="relative bg-luxury-cream h-[380px] flex items-center overflow-hidden">
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80" 
                      alt="Seasonal coat editorial background" 
                      className="w-full h-full object-cover opacity-85 object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-cream/90 via-luxury-cream/40 to-transparent"></div>
                  </div>

                  <div className="relative z-10 px-8 max-w-lg space-y-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500 mb-2">The Pre-Fall Capsule</p>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-black font-light tracking-tight leading-[0.95]">
                      Sartorial<br />
                      <span className="italic font-normal text-gold-500">Precision.</span>
                    </h2>
                    <p className="font-sans text-xs text-gray-700 leading-relaxed max-w-sm">
                      Invest in permanence. Exquisitely draped virgin wool trench coats tailored in Italy. Built for generational wardrobes.
                    </p>
                    <button 
                      onClick={() => { setActiveTab('shop'); setShopCategory('All'); }}
                      className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-[11px] uppercase tracking-[0.2em] font-semibold px-8 py-4 hover:bg-gold-500 transition-colors duration-500"
                    >
                      Explore Edit
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Categories Bento Grid */}
                <div className="px-6 space-y-4">
                  <h3 className="font-serif text-xl font-medium tracking-tight border-b border-luxury-cream pb-2">The Taxonomy</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div 
                      onClick={() => { setShopCategory('Womenswear'); setActiveTab('shop'); }}
                      className="group cursor-pointer relative bg-luxury-cream h-40 overflow-hidden flex items-end p-4 border border-luxury-cream"
                    >
                      <img src="https://images.unsplash.com/photo-1574164904299-3a102b110380?auto=format&fit=crop&w=400&q=80" alt="Womenswear department" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent z-10"></div>
                      <span className="relative z-20 font-display text-xs text-white uppercase tracking-widest font-semibold">Womenswear &gt;</span>
                    </div>

                    <div 
                      onClick={() => { setShopCategory('Menswear'); setActiveTab('shop'); }}
                      className="group cursor-pointer relative bg-luxury-cream h-40 overflow-hidden flex items-end p-4 border border-luxury-cream"
                    >
                      <img src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=400&q=80" alt="Menswear suiting" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent z-10"></div>
                      <span className="relative z-20 font-display text-xs text-white uppercase tracking-widest font-semibold">Menswear &gt;</span>
                    </div>

                    <div 
                      onClick={() => { setShopCategory('Accessories'); setActiveTab('shop'); }}
                      className="group cursor-pointer relative bg-luxury-cream h-40 overflow-hidden flex items-end p-4 border border-luxury-cream"
                    >
                      <img src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=400&q=80" alt="Atelier accessories" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent z-10"></div>
                      <span className="relative z-20 font-display text-xs text-white uppercase tracking-widest font-semibold">Accessories &gt;</span>
                    </div>
                  </div>
                </div>

                {/* Featured Products Showcase */}
                <div className="px-6 space-y-6">
                  <div className="flex justify-between items-end border-b border-luxury-cream pb-2">
                    <h3 className="font-serif text-xl font-medium tracking-tight">Atelier Essentials</h3>
                    <button onClick={() => { setActiveTab('shop'); setShopCategory('All'); }} className="font-display text-[10px] uppercase tracking-wider text-gold-600 font-bold hover:text-luxury-black">View All</button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {initialProducts.slice(0, 3).map((product) => (
                      <article key={product.id} className="group relative bg-white border border-luxury-cream p-3 rounded-sm flex flex-col justify-between">
                        <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream mb-4 cursor-pointer" onClick={() => { setSelectedProduct(product); setActiveTab('details'); }}>
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleToggleWishlist(product.id, product.name); }}
                            className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full text-luxury-black shadow-sm transition-colors z-20"
                            aria-label="Archive or favorite product"
                          >
                            <Heart className={`h-4 w-4 ${wishlistIds.includes(product.id) ? 'fill-rose-600 text-rose-600' : 'text-gray-500'}`} />
                          </button>
                        </div>
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <p className="font-mono text-[9px] text-gray-400 uppercase tracking-wider">{product.category}</p>
                              <h4 
                                onClick={() => { setSelectedProduct(product); setActiveTab('details'); }}
                                className="font-serif text-sm font-semibold text-luxury-black hover:text-gold-600 cursor-pointer transition-colors"
                              >
                                {product.name}
                              </h4>
                            </div>
                            <span className="font-mono text-sm font-semibold text-luxury-black">${product.price}</span>
                          </div>

                          <button 
                            onClick={() => handleAddProductToCart(product, product.sizes[0], 0)}
                            className="w-full mt-4 border border-luxury-black py-2 text-[10px] uppercase tracking-wider font-display font-medium hover:bg-luxury-black hover:text-white transition-colors"
                          >
                            Quick Add
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Newsletter Form section */}
                <div className="bg-luxury-cream/60 border-y border-luxury-cream py-12 px-8 text-center space-y-4">
                  <h3 className="font-serif text-2xl font-medium tracking-tight">Atelier Subscriptions</h3>
                  <p className="font-sans text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                    Subscribe to receive invitations to private capsule drops, seasonal lookbooks, and sustainable atelier stories.
                  </p>
                  {emailSubscribed ? (
                    <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-sm text-xs text-emerald-800 max-w-md mx-auto">
                      ✓ Welcome to LuxeCart Atelier database.
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
                      <input 
                        type="email" 
                        required
                        value={subscriberEmail}
                        onChange={(e) => setSubscriberEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="bg-white border border-luxury-cream px-4 py-2.5 text-xs text-luxury-black flex-1 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                      <button 
                        type="submit"
                        className="bg-luxury-black text-white px-6 py-2.5 text-[10px] uppercase tracking-widest font-display hover:bg-gold-500 transition-colors rounded-sm"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* TAB: SHOP */}
            {activeTab === 'shop' && (
              <div className="animate-fade-in p-6 space-y-8 pb-16">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-luxury-cream pb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-luxury-black">Shop All Collections</h2>
                    <p className="font-sans text-xs text-gray-500 mt-1">Showing {filteredProducts.length} Premium Pieces</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-white border border-luxury-cream text-xs px-3 py-1.5 rounded-sm focus:outline-none font-display text-gray-700"
                    >
                      <option value="curated">Sort By: Curated</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Left Filters Sidebar */}
                  <div className="lg:col-span-1 space-y-6">
                    {/* Category Filter */}
                    <div className="space-y-2">
                      <span className="font-display text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Department</span>
                      <div className="space-y-1.5 text-xs font-sans text-gray-700">
                        {['All', 'Womenswear', 'Menswear', 'Footwear', 'Accessories'].map(cat => (
                          <label key={cat} className="flex items-center gap-2 cursor-pointer hover:text-luxury-black">
                            <input 
                              type="radio" 
                              name="categoryFilter" 
                              checked={shopCategory === cat}
                              onChange={() => setShopCategory(cat)}
                              className="accent-luxury-black"
                            />
                            <span className={shopCategory === cat ? 'font-semibold text-luxury-black' : ''}>{cat}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Sizing Filter */}
                    <div className="space-y-2">
                      <span className="font-display text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Size Select</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['All', 'XS', 'S', 'M', 'L', 'XL', 'One Size'].map(sz => (
                          <button
                            key={sz}
                            onClick={() => setSelectedSizeFilter(sz)}
                            className={`px-2 py-1 text-[10px] font-mono border rounded-sm transition-all ${
                              selectedSizeFilter === sz ? 'bg-luxury-black text-white border-luxury-black' : 'bg-white border-luxury-cream text-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Filter */}
                    <div className="space-y-2">
                      <span className="font-display text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Colorway</span>
                      <div className="space-y-1.5 text-xs font-sans text-gray-700">
                        {['All', 'Sand', 'Charcoal', 'Olive', 'Cream', 'Brown', 'Navy', 'Camel'].map(clr => (
                          <label key={clr} className="flex items-center gap-2 cursor-pointer hover:text-luxury-black">
                            <input 
                              type="radio" 
                              name="colorFilter"
                              checked={selectedColorFilter === clr}
                              onChange={() => setSelectedColorFilter(clr)}
                              className="accent-luxury-black"
                            />
                            <span className={selectedColorFilter === clr ? 'font-semibold text-luxury-black' : ''}>{clr}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Products Catalog */}
                  <div className="lg:col-span-3">
                    {filteredProducts.length === 0 ? (
                      <div className="border border-luxury-cream p-12 text-center space-y-3 bg-white">
                        <Info className="h-8 w-8 text-gold-500 mx-auto" />
                        <h4 className="font-serif text-lg font-semibold text-luxury-black">No matching pieces found</h4>
                        <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                          Try relaxing your filters or select a different department.
                        </p>
                        <button 
                          onClick={() => { setShopCategory('All'); setSelectedSizeFilter('All'); setSelectedColorFilter('All'); }}
                          className="bg-luxury-black text-white px-4 py-2 text-[10px] uppercase tracking-widest font-display hover:bg-gold-500 transition-colors"
                        >
                          Reset Filters
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                          <article key={product.id} className="group relative bg-white border border-luxury-cream p-3 rounded-sm flex flex-col justify-between">
                            <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream mb-4 cursor-pointer" onClick={() => { setSelectedProduct(product); setActiveTab('details'); }}>
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleToggleWishlist(product.id, product.name); }}
                                className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full text-luxury-black shadow-sm transition-colors z-20"
                              >
                                <Heart className={`h-4 w-4 ${wishlistIds.includes(product.id) ? 'fill-rose-600 text-rose-600' : 'text-gray-500'}`} />
                              </button>
                            </div>
                            <div>
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <p className="font-mono text-[9px] text-gray-400 uppercase tracking-wider">{product.category}</p>
                                  <h4 
                                    onClick={() => { setSelectedProduct(product); setActiveTab('details'); }}
                                    className="font-serif text-sm font-semibold text-luxury-black hover:text-gold-600 cursor-pointer transition-colors"
                                  >
                                    {product.name}
                                  </h4>
                                </div>
                                <span className="font-mono text-sm font-semibold text-luxury-black">${product.price}</span>
                              </div>

                              <button 
                                onClick={() => handleAddProductToCart(product, product.sizes[0], 0)}
                                className="w-full mt-4 border border-luxury-black py-2 text-[10px] uppercase tracking-wider font-display font-medium hover:bg-luxury-black hover:text-white transition-colors"
                              >
                                Quick Add
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: PRODUCT DETAILS */}
            {activeTab === 'details' && (
              <div className="animate-fade-in p-6 space-y-12 pb-16">
                <button 
                  onClick={() => setActiveTab('shop')} 
                  className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-luxury-black font-display font-medium"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Shop
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {/* Gallery Column */}
                  <div className="space-y-4">
                    <div className="aspect-[3/4] overflow-hidden bg-luxury-cream border border-luxury-cream">
                      <img 
                        src={selectedProduct.image} 
                        alt={selectedProduct.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Specifications and selectors Column */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-semibold">{selectedProduct.category} | SKU-{(selectedProduct.id).toUpperCase()}</span>
                      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-luxury-black leading-tight">{selectedProduct.name}</h2>
                      
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xl font-bold text-luxury-black">${selectedProduct.price}</span>
                        <div className="flex items-center gap-1.5 text-xs text-gold-600 font-display font-semibold">
                          <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
                          <span>{selectedProduct.rating} / 5.0</span>
                          <span className="text-gray-400">({selectedProduct.reviewsCount} Reviews)</span>
                        </div>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-gray-700 leading-relaxed">
                      {selectedProduct.description}
                    </p>

                    {/* Size Selector */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-display">
                        <span className="font-semibold text-luxury-black">Select Size</span>
                        <button onClick={() => triggerToast("Directing to digital sizing matrix recommendation chart.")} className="text-gold-600 underline">Size Chart</button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map(sz => (
                          <button
                            key={sz}
                            onClick={() => setDetailSize(sz)}
                            className={`h-11 w-11 border rounded-sm font-mono text-xs transition-all flex items-center justify-center ${
                              detailSize === sz ? 'bg-luxury-black text-white border-luxury-black font-semibold' : 'bg-white border-luxury-cream text-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Selector */}
                    <div className="space-y-3">
                      <span className="font-display text-xs font-semibold text-luxury-black block">Selected Color: <strong className="text-gray-600">{selectedProduct.colors[detailColorIdx]?.name}</strong></span>
                      <div className="flex gap-3">
                        {selectedProduct.colors.map((clr, i) => (
                          <button
                            key={i}
                            onClick={() => setDetailColorIdx(i)}
                            className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${clr.class} ${
                              detailColorIdx === i ? 'ring-2 ring-gold-500 border-white' : 'border-gray-300'
                            }`}
                            style={{ backgroundColor: clr.hex }}
                            aria-label={`Select colorway ${clr.name}`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Dynamic Add triggers */}
                    <div className="flex gap-4 pt-4 border-t border-luxury-cream">
                      <button 
                        onClick={() => handleAddProductToCart(selectedProduct, detailSize, detailColorIdx)}
                        className="flex-1 bg-luxury-black text-white py-3.5 text-xs uppercase tracking-widest font-display font-medium hover:bg-gold-500 transition-colors rounded-sm"
                      >
                        Add to Shopping Bag
                      </button>
                      <button 
                        onClick={() => handleToggleWishlist(selectedProduct.id, selectedProduct.name)}
                        className="p-3.5 border border-luxury-cream hover:border-gray-400 rounded-sm text-gray-500 transition-colors"
                        aria-label="Toggle archive item"
                      >
                        <Heart className={`h-5 w-5 ${wishlistIds.includes(selectedProduct.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                      </button>
                    </div>

                    {/* Accordion Panels for materials & transparency */}
                    <div className="space-y-2 pt-4">
                      {/* Accordion 1 */}
                      <div className="border border-luxury-cream rounded-sm overflow-hidden bg-white">
                        <button 
                          onClick={() => setIsAccordionOpen({ ...isAccordionOpen, materials: !isAccordionOpen.materials })}
                          className="w-full text-left px-4 py-3 text-xs font-display font-semibold uppercase tracking-wider flex justify-between items-center bg-luxury-cream/40"
                        >
                          <span>Materials &amp; Traceability</span>
                          <span>{isAccordionOpen.materials ? '−' : '+'}</span>
                        </button>
                        {isAccordionOpen.materials && (
                          <div className="p-4 space-y-2 text-xs font-sans text-gray-600 leading-relaxed border-t border-luxury-cream">
                            <p>We believe in absolute material transparency. Here are the specific parameters of this luxury piece:</p>
                            <ul className="list-disc list-inside space-y-1">
                              {selectedProduct.details.map((dt, j) => <li key={j}>{dt}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Accordion 2 */}
                      <div className="border border-luxury-cream rounded-sm overflow-hidden bg-white">
                        <button 
                          onClick={() => setIsAccordionOpen({ ...isAccordionOpen, shipping: !isAccordionOpen.shipping })}
                          className="w-full text-left px-4 py-3 text-xs font-display font-semibold uppercase tracking-wider flex justify-between items-center bg-luxury-cream/40"
                        >
                          <span>Complimentary Logistics &amp; Returns</span>
                          <span>{isAccordionOpen.shipping ? '−' : '+'}</span>
                        </button>
                        {isAccordionOpen.shipping && (
                          <div className="p-4 text-xs font-sans text-gray-600 leading-relaxed border-t border-luxury-cream space-y-2">
                            <p><strong>Logistics:</strong> We offer complimentary secure carbon-neutral express global shipping on all atelier deliveries. Estimated transit time: 2-3 business days.</p>
                            <p><strong>Returns:</strong> LuxeCart is proud of its craftsmanship. We invite you to enjoy complimentary 30-day return shipping if your piece does not fit or satisfy perfectly.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: CHECKOUT */}
            {activeTab === 'checkout' && (
              <div className="animate-fade-in p-6 space-y-8 pb-16">
                <div className="flex items-center justify-between border-b border-luxury-cream pb-4">
                  <h2 className="font-serif text-2xl font-semibold text-luxury-black flex items-center gap-2">
                    <Lock className="h-5 w-5 text-gold-600" /> Secure Checkout
                  </h2>
                  <button onClick={() => setActiveTab('shop')} className="text-xs text-gray-500 font-display hover:text-luxury-black">Cancel &amp; Shop</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  {/* Left Column: Checkout step forms */}
                  <div className="lg:col-span-2 bg-white border border-luxury-cream p-6 rounded-sm space-y-6">
                    {/* Stepper Header */}
                    <div className="flex gap-4 border-b border-luxury-cream pb-4">
                      <div className={`flex items-center gap-2 text-xs font-display ${checkoutStep === 1 ? 'font-bold text-luxury-black' : 'text-gray-400'}`}>
                        <span className="h-5 w-5 rounded-full bg-luxury-cream flex items-center justify-center font-mono font-bold text-[10px]">1</span>
                        <span>Shipping Details</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-300" />
                      <div className={`flex items-center gap-2 text-xs font-display ${checkoutStep === 2 ? 'font-bold text-luxury-black' : 'text-gray-400'}`}>
                        <span className="h-5 w-5 rounded-full bg-luxury-cream flex items-center justify-center font-mono font-bold text-[10px]">2</span>
                        <span>Secure Payment</span>
                      </div>
                    </div>

                    {/* Step 1: Shipping Details Form */}
                    {checkoutStep === 1 && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Contact Email *</label>
                            <input 
                              type="email" 
                              value={shippingForm.email}
                              onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                              className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-gold-400"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Recipient Full Name *</label>
                            <input 
                              type="text" 
                              value={shippingForm.fullName}
                              onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                              className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-gold-400"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Delivery Address *</label>
                          <input 
                            type="text" 
                            value={shippingForm.address}
                            onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                            className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-gold-400"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">City *</label>
                            <input 
                              type="text" 
                              value={shippingForm.city}
                              onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                              className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-gold-400"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">ZIP Code *</label>
                            <input 
                              type="text" 
                              value={shippingForm.zip}
                              onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                              className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-gold-400"
                            />
                          </div>
                        </div>

                        <button 
                          onClick={() => {
                            if (shippingForm.fullName && shippingForm.address && shippingForm.zip) setCheckoutStep(2);
                            else triggerToast("Please complete all required shipping fields.");
                          }}
                          className="w-full bg-luxury-black text-white py-3.5 text-xs uppercase tracking-widest font-display font-medium hover:bg-gold-500 transition-colors mt-4"
                        >
                          Continue to Payment Details
                        </button>
                      </div>
                    )}

                    {/* Step 2: Payment secure form */}
                    {checkoutStep === 2 && (
                      <div className="space-y-4">
                        <div className="bg-luxury-cream/40 p-4 border border-luxury-cream rounded-sm space-y-1.5 text-xs">
                          <p className="font-display font-bold text-luxury-black uppercase text-[10px] tracking-widest">Selected Delivery Info:</p>
                          <p className="font-sans text-gray-600">{shippingForm.fullName}</p>
                          <p className="font-sans text-gray-600">{shippingForm.address}, {shippingForm.city}, {shippingForm.zip}</p>
                          <button onClick={() => setCheckoutStep(1)} className="text-gold-600 underline font-display text-[10px] tracking-wider uppercase font-bold block pt-1">Edit Address</button>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-luxury-cream">
                          <div className="space-y-1">
                            <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Card Number (16-digits)</label>
                            <div className="relative">
                              <input 
                                type="text" 
                                value={shippingForm.cardNo}
                                onChange={(e) => setShippingForm({ ...shippingForm, cardNo: e.target.value })}
                                className="w-full bg-luxury-sand border border-luxury-cream pl-10 pr-4 py-2.5 text-xs rounded-sm focus:outline-none focus:border-gold-400 font-mono"
                              />
                              <CreditCard className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-400" />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Expiration (MM/YY)</label>
                              <input 
                                type="text" 
                                value={shippingForm.cardExp}
                                onChange={(e) => setShippingForm({ ...shippingForm, cardExp: e.target.value })}
                                placeholder="MM/YY"
                                className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2.5 text-xs rounded-sm focus:outline-none focus:border-gold-400 font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Security Code (CVV)</label>
                              <input 
                                type="password" 
                                value={shippingForm.cardCvv}
                                onChange={(e) => setShippingForm({ ...shippingForm, cardCvv: e.target.value })}
                                placeholder="***"
                                className="w-full bg-luxury-sand border border-luxury-cream px-3 py-2.5 text-xs rounded-sm focus:outline-none focus:border-gold-400 font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 space-y-3">
                          <button 
                            onClick={() => {
                              setActiveTab('success');
                              onClearCart();
                              triggerToast("Order placed successfully. Secure billing authorized.");
                            }}
                            className="w-full bg-luxury-black text-white py-4 text-xs uppercase tracking-widest font-display font-medium hover:bg-gold-500 transition-colors"
                          >
                            Place Secure Order (${total})
                          </button>
                          <button onClick={() => setCheckoutStep(1)} className="w-full border border-luxury-cream py-2.5 text-xs font-display text-gray-500 hover:text-luxury-black">
                            Back to Shipping Address
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Dynamic Order Summary */}
                  <div className="lg:col-span-1 bg-luxury-cream/40 border border-luxury-cream p-5 rounded-sm space-y-4">
                    <span className="font-display text-[10px] uppercase tracking-widest font-bold text-gray-400 block">Your Order Summary</span>
                    
                    <div className="divide-y divide-luxury-cream overflow-y-auto max-h-48 custom-scrollbar">
                      {cart.map((item, idx) => (
                        <div key={idx} className="py-3 flex gap-3 items-start">
                          <img src={item.product.image} alt={item.product.name} className="h-12 w-9 object-cover rounded-sm border border-luxury-cream" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-xs font-semibold text-luxury-black truncate">{item.product.name}</h4>
                            <p className="font-mono text-[9px] text-gray-500 mt-0.5">Size: {item.selectedSize} | Qty: {item.quantity}</p>
                          </div>
                          <span className="font-mono text-xs font-semibold text-luxury-black">${item.product.price}</span>
                          <button 
                            onClick={() => onRemoveFromCart(idx)} 
                            className="text-gray-400 hover:text-rose-600 p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-luxury-cream pt-3 space-y-2 text-xs">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-mono">${subtotal}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Fulfillment Logistics</span>
                        <span className="font-display uppercase tracking-wider text-gold-600 font-bold">Complimentary</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Taxes (8%)</span>
                        <span className="font-mono">${tax}</span>
                      </div>
                      <div className="flex justify-between font-bold text-luxury-black border-t border-luxury-cream pt-3 text-sm">
                        <span>Total Invoice</span>
                        <span className="font-mono">${total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SUCCESS */}
            {activeTab === 'success' && (
              <div className="animate-fade-in p-8 text-center max-w-md mx-auto space-y-6 py-16 pb-24">
                <div className="h-14 w-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100">
                  <Check className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-bold">Order Confirmed</span>
                  <h2 className="font-serif text-3xl font-semibold text-luxury-black">Sartorial Gratitude</h2>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed">
                    Thank you for your order. A secure, itemized invoice and fulfillment link have been dispatched to <strong>{shippingForm.email}</strong>.
                  </p>
                </div>

                <div className="bg-white border border-luxury-cream p-4 rounded-sm text-left text-xs font-sans space-y-2">
                  <div className="flex justify-between text-gray-500 font-mono text-[10px]">
                    <span>ORDER SKU:</span>
                    <span>#LX-94021</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-mono text-[10px]">
                    <span>SHIPPED VIA:</span>
                    <span>DHL Premium Express</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-mono text-[10px]">
                    <span>EST. DELIVERY:</span>
                    <span className="text-luxury-black font-semibold">July 15, 2026</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-2">
                  <button 
                    onClick={() => { setActiveTab('home'); setCheckoutStep(1); }}
                    className="w-full bg-luxury-black text-white py-3 text-xs uppercase tracking-widest font-display font-medium hover:bg-gold-500 transition-colors rounded-sm"
                  >
                    Continue Browsing
                  </button>
                  <button 
                    onClick={() => triggerToast("Launching real-time carrier delivery coordinate monitor.")}
                    className="w-full border border-luxury-cream py-2.5 text-xs font-display text-gray-600 hover:text-luxury-black"
                  >
                    Track Shipment Details
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

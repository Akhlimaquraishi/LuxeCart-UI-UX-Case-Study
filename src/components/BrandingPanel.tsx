/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { colorTokens, typographyTokens } from '../designSystemData';
import { Copy, Sparkles, Check, Heart, Shield, Compass, BookOpen } from 'lucide-react';
import { useState } from 'react';

export default function BrandingPanel() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(label);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div className="space-y-16 py-4 animate-fade-in" id="branding-panel-root">
      {/* Brand Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume I — Brand Guide</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          Brand Identity &amp;<br />
          <span className="italic font-normal text-gold-500">Visual Guidelines.</span>
        </h1>
        <p className="font-sans text-base text-luxury-darkgray max-w-2xl mt-4 leading-relaxed">
          The visual soul of LuxeCart. Our identity is constructed on the principles of quiet confidence, material integrity, and spatial spaciousness.
        </p>
      </div>

      {/* Brand Logo Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-luxury-black text-luxury-sand p-12 flex flex-col justify-between rounded-sm relative">
          <div className="absolute top-4 right-4">
            <span className="font-mono text-[10px] text-gold-400 border border-gold-400/30 px-2 py-0.5 uppercase tracking-widest">Primary Signature</span>
          </div>
          <div>
            <span className="font-mono text-xs text-gold-400">01 / LOGOTYPE DARK</span>
          </div>
          <div className="my-16 text-center">
            <h2 className="font-serif text-6xl tracking-tighter text-white font-bold">LuxeCart<span className="text-gold-500">.</span></h2>
            <p className="font-sans text-[11px] text-gold-400 uppercase tracking-[0.3em] mt-4 font-semibold">Atelier &amp; Couture</p>
          </div>
          <div className="flex justify-between items-center text-xs font-mono text-gray-400 border-t border-luxury-charcoal pt-4">
            <span>Font: Georgia Bold</span>
            <span>Ref: Brand-Logo-Classic</span>
          </div>
        </div>

        <div className="bg-luxury-sand border border-luxury-cream p-12 flex flex-col justify-between rounded-sm relative">
          <div className="absolute top-4 right-4">
            <span className="font-mono text-[10px] text-gold-600 border border-gold-600/30 px-2 py-0.5 uppercase tracking-widest">Secondary Monogram</span>
          </div>
          <div>
            <span className="font-mono text-xs text-gold-600">02 / BRAND MONOGRAM LIGHT</span>
          </div>
          <div className="my-16 text-center flex flex-col items-center">
            <div className="h-20 w-20 border border-gold-400 flex items-center justify-center rounded-full mb-3 relative group">
              <span className="font-serif text-3xl tracking-widest text-luxury-black font-semibold pl-[0.1em]">LC</span>
              <div className="absolute inset-0.5 border border-gold-400/30 rounded-full"></div>
            </div>
            <p className="font-sans text-[10px] text-luxury-darkgray uppercase tracking-[0.3em] mt-2">The Golden Seal</p>
          </div>
          <div className="flex justify-between items-center text-xs font-mono text-gray-500 border-t border-luxury-cream pt-4">
            <span>Ratio: 1:1 Aspect Circular</span>
            <span>Ref: Brand-Monogram</span>
          </div>
        </div>
      </div>

      {/* Brand Identity Pillars */}
      <div>
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mb-8">Brand Pillars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="h-10 w-10 bg-gold-100/50 rounded-full flex items-center justify-center text-gold-700">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">Quiet Luxury</h3>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              We never scream, flash, or demand attention. We rely on the natural elegance of generous space, immaculate margins, and delicate lines to speak for us.
            </p>
          </div>

          <div className="space-y-4">
            <div className="h-10 w-10 bg-gold-100/50 rounded-full flex items-center justify-center text-gold-700">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">Material Integrity</h3>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              We highlight the true origins of our fibers. From Biella wool to organic French flax, we display our specs like fine coordinates, holding transparency as a supreme luxury.
            </p>
          </div>

          <div className="space-y-4">
            <div className="h-10 w-10 bg-gold-100/50 rounded-full flex items-center justify-center text-gold-700">
              <Heart className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">Functional Romance</h3>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              Shopping must feel romantic. We use fluid micro-animations and intuitive navigation to weave a rich narrative without adding artificial friction.
            </p>
          </div>
        </div>
      </div>

      {/* The Design Philosophy */}
      <div className="bg-luxury-cream/50 border border-luxury-cream p-8 md:p-12 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1 space-y-3">
          <BookOpen className="h-8 w-8 text-gold-500" />
          <h3 className="font-serif text-2xl text-luxury-black font-semibold">Design Philosophy</h3>
          <p className="font-sans text-xs text-gray-500 leading-relaxed">
            Principles guiding our creative team across digital platforms, print packaging, and atelier spaces.
          </p>
        </div>
        <div className="md:col-span-2 space-y-6 text-sm font-sans text-gray-700 leading-relaxed">
          <p>
            <strong>Spatial Abundance:</strong> Give every element room to breathe. Margins and blank space are active design choices, not empty gaps. If an interface feels dense, remove elements until only the absolute core remains.
          </p>
          <p>
            <strong>Typographic Gravity:</strong> Paired typography holds our aesthetic stable. Display elements use Playfair Display to signal heritage, while UI widgets are styled in Space Grotesk and Inter for absolute digital utility.
          </p>
          <p>
            <strong>Intentional Contrasts:</strong> We avoid flat layouts. High contrast backgrounds serve to anchor and highlight products, creating a gallery-like showcase of exquisite collections.
          </p>
        </div>
      </div>

      {/* Interactive Color Palette */}
      <div>
        <div className="flex justify-between items-end mb-8 border-b border-luxury-cream pb-4">
          <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight">Master Color Palette</h2>
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">Click Color to Copy HEX</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {colorTokens.map((color, i) => (
            <div
              key={i}
              onClick={() => copyToClipboard(color.hex, color.name)}
              className="group cursor-pointer bg-white border border-luxury-cream p-3 rounded-sm hover:border-gold-400 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div className="aspect-square w-full rounded-sm mb-3 border border-luxury-cream flex items-end p-2" style={{ backgroundColor: color.hex }}>
                <span className="text-[10px] font-mono bg-white/95 px-2 py-0.5 rounded-sm text-luxury-black flex items-center gap-1">
                  {copiedToken === color.name ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5 text-gray-400" />
                      <span>{color.hex}</span>
                    </>
                  )}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-xs text-luxury-black font-semibold truncate">{color.name}</h4>
                <p className="font-mono text-[10px] text-gray-500 truncate">{color.token}</p>
                <p className="font-sans text-[10px] text-gray-400 leading-normal line-clamp-3 mt-1 h-12">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Typography Demo */}
      <div>
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mb-8">Typography System</h2>
        <div className="border border-luxury-cream divide-y divide-luxury-cream bg-white">
          {typographyTokens.map((token, i) => (
            <div key={i} className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-gold-600 uppercase tracking-wider">{token.element}</span>
                <h4 className="font-display text-sm text-luxury-black font-bold">{token.name}</h4>
                <p className="font-mono text-xs text-gray-500">{token.spec}</p>
              </div>
              <div className="lg:col-span-2 bg-luxury-sand/40 p-4 border border-luxury-cream/40 rounded-sm">
                <p className="font-sans text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Visual Preview</p>
                {token.element === 'h1' && (
                  <h1 className="font-serif text-4xl text-luxury-black font-medium leading-tight">Sartorial Precision</h1>
                )}
                {token.element === 'h2' && (
                  <h2 className="font-display text-2xl text-luxury-black font-medium">Cashmere Ribbed Knitwear</h2>
                )}
                {token.element === 'h3' && (
                  <h3 className="font-display text-sm uppercase tracking-widest text-luxury-black font-semibold">01 / MATERIAL CONTEXT</h3>
                )}
                {token.element === 'p, span' && (
                  <p className="font-sans text-sm text-gray-700 leading-relaxed">
                    Designed for comfort, our organic linen blazer features hand-pressed lapels and classic unstructured shoulders.
                  </p>
                )}
                {token.element === 'code, span' && (
                  <code className="font-mono text-xs text-gold-700 font-medium">LX-92801_ATELIER_GOLD</code>
                )}
              </div>
              <div className="font-sans text-xs text-gray-600 leading-relaxed">
                <span className="font-display font-semibold text-luxury-black block mb-1">Standard Placement</span>
                {token.usage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

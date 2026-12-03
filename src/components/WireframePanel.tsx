/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { wireframeScreens } from '../uxResearchData';
import { Eye, Layers, Compass, HelpCircle, Layout, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function WireframePanel() {
  const [selectedScreenIdx, setSelectedScreenIdx] = useState(0);
  const activeScreen = wireframeScreens[selectedScreenIdx];

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="wireframe-panel-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume III — Low-Fidelity Blueprints</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          21-Screen Wireframe<br />
          <span className="italic font-normal text-gold-500">Blueprint Explorer.</span>
        </h1>
        <p className="font-sans text-base text-luxury-darkgray max-w-2xl mt-4 leading-relaxed">
          The structural skeleton of the e-commerce ecosystem. Explore wireframe layouts for all 21 critical views, complete with architectural annotations.
        </p>
      </div>

      {/* Main Explorer Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Screens Sidebar Index */}
        <div className="lg:col-span-1 border border-luxury-cream rounded-sm overflow-hidden bg-white">
          <div className="bg-luxury-cream px-4 py-3 border-b border-luxury-cream">
            <h3 className="font-display text-xs font-bold text-luxury-black uppercase tracking-wider flex items-center gap-2">
              <Layout className="h-4 w-4 text-gold-600" />
              Sitemap Index
            </h3>
          </div>
          <div className="divide-y divide-luxury-cream/60 max-h-[640px] overflow-y-auto custom-scrollbar">
            {wireframeScreens.map((screen, idx) => (
              <button
                key={screen.id}
                onClick={() => setSelectedScreenIdx(idx)}
                className={`w-full text-left px-4 py-3 text-xs font-display transition-all flex items-center justify-between ${
                  selectedScreenIdx === idx
                    ? 'bg-luxury-black text-luxury-sand font-semibold'
                    : 'text-gray-600 hover:bg-luxury-sand/40 hover:text-luxury-black'
                }`}
              >
                <span className="truncate">{screen.title}</span>
                <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-sm opacity-80" style={{
                  backgroundColor: selectedScreenIdx === idx ? 'rgba(193, 158, 113, 0.2)' : 'rgba(0, 0, 0, 0.05)'
                }}>
                  {screen.category}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Wireframe Viewer Column */}
        <div className="lg:col-span-3 space-y-8">
          <div className="border border-luxury-cream bg-white p-6 rounded-sm space-y-6">
            {/* Metadata Card */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-luxury-cream">
              <div>
                <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-semibold">
                  PAGE BLUEPRINT: {activeScreen.category}
                </span>
                <h2 className="font-serif text-3xl text-luxury-black font-semibold mt-1">
                  {activeScreen.title.split('. ')[1]}
                </h2>
              </div>
              <div className="bg-luxury-sand border border-luxury-cream px-4 py-2 rounded-sm text-xs text-gray-500 font-mono">
                REF-ID: LX-WF-{activeScreen.id.toUpperCase()}
              </div>
            </div>

            <p className="font-sans text-sm text-gray-700 leading-relaxed">
              {activeScreen.description}
            </p>

            {/* Schematic Terminal Container */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-gray-500 bg-luxury-cream/50 px-4 py-2 rounded-t-sm border border-luxury-cream border-b-0">
                <span>LAYOUT SCHEMATIC BLUEPRINT</span>
                <span className="text-[10px] text-gold-600 font-bold uppercase tracking-widest">Lo-Fi State</span>
              </div>
              <div className="bg-[#0f1115] text-[#b4bece] p-6 rounded-b-sm font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre border border-luxury-cream">
                {activeScreen.layoutBlueprint}
              </div>
            </div>

            {/* Design Specifications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-luxury-cream">
              <div className="bg-luxury-sand p-5 border border-luxury-cream/80 space-y-3">
                <h4 className="font-display text-xs uppercase tracking-wider text-luxury-black font-semibold flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold-500"></span>
                  UX Rationale &amp; Layout Strategy
                </h4>
                <ul className="space-y-2 text-xs font-sans text-gray-600 leading-relaxed">
                  {activeScreen.uxRationale.map((rat, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-gold-500 mt-0.5">•</span>
                      <span>{rat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-luxury-sand p-5 border border-luxury-cream/80 space-y-3">
                <h4 className="font-display text-xs uppercase tracking-wider text-luxury-black font-semibold flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold-500"></span>
                  Key Blueprint Elements
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeScreen.keyElements.map((el, i) => (
                    <span key={i} className="font-mono text-[10px] text-luxury-black bg-white border border-luxury-cream px-2.5 py-1 rounded-sm">
                      {el}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

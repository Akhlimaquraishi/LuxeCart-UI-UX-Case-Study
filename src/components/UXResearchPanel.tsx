/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { problemStatement, marketResearch, swotData, competitors, personas, journeyMap, sitemap } from '../uxResearchData';
import { Users, HelpCircle, ArrowRight, Compass, Eye, Heart, MapPin, Layers, FileText } from 'lucide-react';
import { useState } from 'react';

export default function UXResearchPanel() {
  const [selectedPersonaIdx, setSelectedPersonaIdx] = useState(0);
  const activePersona = personas[selectedPersonaIdx];

  return (
    <div className="space-y-16 py-4 animate-fade-in" id="ux-research-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume II — UX Research &amp; Blueprint</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          UX Research &amp;<br />
          <span className="italic font-normal text-gold-500">System Blueprint.</span>
        </h1>
        <p className="font-sans text-base text-luxury-darkgray max-w-2xl mt-4 leading-relaxed">
          The rigorous strategic core. We mapped out every persona, emotional milestone, and system node before laying down a single pixel.
        </p>
      </div>

      {/* Grid: Problem Statement and Market Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm space-y-4">
          <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-bold">The Problem Spectrum</span>
          <h3 className="font-serif text-2xl text-luxury-black font-semibold">{problemStatement.title}</h3>
          <p className="font-sans text-sm text-gray-700 leading-relaxed">
            {problemStatement.description}
          </p>
        </div>

        <div className="bg-luxury-black text-luxury-sand p-8 rounded-sm space-y-6">
          <span className="font-mono text-[10px] text-gold-400 uppercase tracking-widest block font-bold">Market Intelligence</span>
          <p className="font-sans text-sm text-gray-300 leading-relaxed italic">
            &ldquo;{marketResearch.summary}&rdquo;
          </p>
          <div className="space-y-4 pt-4 border-t border-luxury-charcoal">
            <span className="font-mono text-[10px] text-gold-400 uppercase tracking-widest block font-bold">User Research Takeaways</span>
            <ul className="space-y-2 text-xs font-sans text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-gold-400">•</span>
                <span><strong>Minimalism is speed:</strong> Users equated clean layouts with fast operations. Overlaid coupon codes degrade trust.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-400">•</span>
                <span><strong>Sizing reassurance:</strong> 42% of luxury apparel returns stem from sizing anxiety. Visualizing size metrics inline reduces bounce rates.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-400">•</span>
                <span><strong>Payment transparency:</strong> Users demand clear taxes, secure gates, and single-tap checkout options.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Personas and Empathy Mapping */}
      <div>
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mb-8">User Personas &amp; Empathy Matrix</h2>
        <div className="flex gap-4 border-b border-luxury-cream pb-4 mb-6">
          {personas.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPersonaIdx(idx)}
              className={`font-display text-xs uppercase tracking-wider px-4 py-2 border-b-2 transition-all ${
                selectedPersonaIdx === idx ? 'border-gold-500 text-luxury-black font-semibold' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {p.name} ({p.archetype})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Persona Card */}
          <div className="bg-white border border-luxury-cream p-6 rounded-sm space-y-4 lg:col-span-1">
            <div className="flex items-center gap-4">
              <img src={activePersona.avatar} alt={activePersona.name} className="h-16 w-16 rounded-full object-cover border border-luxury-cream" referrerPolicy="no-referrer" />
              <div>
                <h4 className="font-serif text-xl text-luxury-black font-semibold">{activePersona.name}</h4>
                <p className="font-mono text-[10px] text-gold-600 mt-0.5">{activePersona.role}</p>
              </div>
            </div>
            <p className="font-sans text-xs text-gray-600 leading-relaxed italic border-l-2 border-gold-400 pl-3">
              &ldquo;{activePersona.quote}&rdquo;
            </p>
            <div className="space-y-2 text-xs font-sans text-gray-700">
              <p><strong>Demographics:</strong> {activePersona.age} Years, Based in {activePersona.location}</p>
              <p><strong>Income:</strong> {activePersona.income}</p>
              <p><strong>Bio:</strong> {activePersona.bio}</p>
            </div>
          </div>

          {/* Empathy Map Card */}
          <div className="bg-luxury-sand border border-luxury-cream p-6 rounded-sm lg:col-span-2 space-y-4">
            <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-bold">Interactive Empathy Mapping</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 border border-luxury-cream/60">
                <span className="font-display font-semibold text-xs text-luxury-black uppercase block mb-2">SAYS &amp; DOES</span>
                <ul className="list-disc list-inside space-y-1 text-xs text-gray-600 leading-normal">
                  <li>"I need to know exact dimensions before paying $1,200."</li>
                  <li>Prefers shopping via dedicated premium interfaces on high-speed tablets.</li>
                  <li>Saves collections to the archive for seasonal comparison.</li>
                </ul>
              </div>

              <div className="bg-white p-4 border border-luxury-cream/60">
                <span className="font-display font-semibold text-xs text-luxury-black uppercase block mb-2">THINKS &amp; FEELS</span>
                <ul className="list-disc list-inside space-y-1 text-xs text-gray-600 leading-normal">
                  <li>Feels overwhelmed by loud, flashing discounts on standard stores.</li>
                  <li>Appreciates when a luxury brand respects their focus and timeline.</li>
                  <li>Worries that product photography might hide material flaws.</li>
                </ul>
              </div>

              <div className="bg-white p-4 border border-luxury-cream/60">
                <span className="font-display font-semibold text-xs text-luxury-black uppercase block mb-2">HEARS &amp; SEES</span>
                <ul className="list-disc list-inside space-y-1 text-xs text-gray-600 leading-normal">
                  <li>Sees elite design publications reviewing sustainable ateliers.</li>
                  <li>Hears peers discussing curated investment capsule wardrobing.</li>
                  <li>Immersed in clean, high-art digital portfolios daily.</li>
                </ul>
              </div>

              <div className="bg-white p-4 border border-luxury-cream/60">
                <span className="font-display font-semibold text-xs text-luxury-black uppercase block mb-2">PAINS &amp; GAINS</span>
                <p className="text-xs text-gray-600 font-semibold mb-1">Frustrations:</p>
                <ul className="list-disc list-inside text-[11px] text-gray-500 mb-2 leading-tight">
                  {activePersona.painPoints.map((p, idx) => <li key={idx}>{p}</li>)}
                </ul>
                <p className="text-xs text-gray-600 font-semibold mb-1">Aspirations:</p>
                <ul className="list-disc list-inside text-[11px] text-gray-500 leading-tight">
                  {activePersona.goals.map((g, idx) => <li key={idx}>{g}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Journey Map */}
      <div>
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mb-8">Customer Journey Mapping</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {journeyMap.map((step, idx) => (
            <div key={idx} className="bg-luxury-sand border border-luxury-cream p-6 rounded-sm relative">
              <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-gold-100 flex items-center justify-center font-mono text-xs text-gold-700 font-bold">
                {idx + 1}
              </div>
              <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest block font-bold mb-3">STAGE: {step.stage}</span>
              
              <div className="space-y-4 text-xs font-sans text-gray-700">
                <div>
                  <h4 className="font-display font-semibold text-luxury-black uppercase">User Actions:</h4>
                  <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
                    {step.userActions.map((action, i) => <li key={i}>{action}</li>)}
                  </ul>
                </div>

                <div className="pt-2 border-t border-luxury-cream/50">
                  <h4 className="font-display font-semibold text-luxury-black uppercase">Touchpoints:</h4>
                  <p className="text-gray-500 italic mt-0.5">{step.touchpoints.join(', ')}</p>
                </div>

                <div className="pt-2 border-t border-luxury-cream/50">
                  <h4 className="font-display font-semibold text-luxury-black uppercase">Opportunities:</h4>
                  <ul className="list-disc list-inside text-gold-700 mt-1">
                    {step.opportunities.map((opp, i) => <li key={i}>{opp}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Information Architecture & Sitemap Visualizer */}
      <div>
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mb-8">Sitemap &amp; Information Architecture</h2>
        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-luxury-cream">
            <div>
              <span className="font-display font-bold text-xs text-luxury-black uppercase block mb-3">01 / HEADER NAVIGATION</span>
              <ul className="space-y-1 text-xs text-gray-600 font-mono">
                {sitemap.header.map((item, idx) => <li key={idx} className="flex items-center gap-1"><ArrowRight className="h-3 w-3 text-gold-500" /> {item}</li>)}
              </ul>
            </div>
            <div>
              <span className="font-display font-bold text-xs text-luxury-black uppercase block mb-3">02 / SHOP TAXONOMY</span>
              <ul className="space-y-1 text-xs text-gray-600 font-mono">
                {sitemap.shopCategories.map((item, idx) => <li key={idx} className="flex items-center gap-1"><ArrowRight className="h-3 w-3 text-gold-500" /> {item}</li>)}
              </ul>
            </div>
            <div>
              <span className="font-display font-bold text-xs text-luxury-black uppercase block mb-3">03 / USER UTILITIES</span>
              <ul className="space-y-1 text-xs text-gray-600 font-mono">
                {sitemap.utilities.map((item, idx) => <li key={idx} className="flex items-center gap-1"><ArrowRight className="h-3 w-3 text-gold-500" /> {item}</li>)}
              </ul>
            </div>
          </div>

          <div>
            <span className="font-display font-bold text-xs text-luxury-black uppercase block mb-4">04 / FOOTER ARCHITECTURE</span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {sitemap.footer.map((section, idx) => (
                <div key={idx}>
                  <h4 className="font-display text-xs font-bold text-gold-700 uppercase mb-2">{section.section}</h4>
                  <ul className="space-y-1 text-[11px] text-gray-500 font-sans">
                    {section.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

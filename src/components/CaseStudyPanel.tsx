/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { problemStatement, marketResearch, swotData, competitors, personas } from '../uxResearchData';
import { Award, Target, Users, BarChart3, AlertCircle, ShieldAlert, Sparkles, Accessibility } from 'lucide-react';

export default function CaseStudyPanel() {
  return (
    <div className="space-y-16 py-4 animate-fade-in" id="case-study-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Atelier Portfolio Series</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          LuxeCart: Redefining<br />
          <span className="italic font-normal text-gold-500">Luxury E-Commerce.</span>
        </h1>
        <p className="font-sans text-lg text-luxury-darkgray max-w-3xl mt-6 leading-relaxed">
          How we engineered a high-performance, WCAG AA compliant design system and shopping ecosystem that honors the sensory romance of high-end fashion while maintaining frictionless conversion pathways.
        </p>
      </div>

      {/* Grid: Overview / Challenge / Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-3 text-gold-500 mb-4">
            <Award className="h-6 w-6" id="award-icon" />
            <h3 className="font-display text-lg uppercase tracking-wider text-luxury-black font-semibold">Project Overview</h3>
          </div>
          <p className="font-sans text-sm text-gray-700 leading-relaxed">
            <strong>Client:</strong> LuxeCart (Fictional Premium Atelier)<br />
            <strong>Role:</strong> Lead UX Researcher, Principal Product Designer, Brand Architect<br />
            <strong>Duration:</strong> 12 Weeks (End-to-End Delivery)<br />
            <strong>Deliverables:</strong> Brand Identity, Complete WCAG AA Design System, 21-Screen Wireframe Blueprint, Multi-Viewport High Fidelity Prototype, Developer Handoff Tokens.
          </p>
        </div>

        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-3 text-gold-500 mb-4">
            <Target className="h-6 w-6" id="target-icon" />
            <h3 className="font-display text-lg uppercase tracking-wider text-luxury-black font-semibold">The Challenge</h3>
          </div>
          <p className="font-sans text-sm text-gray-700 leading-relaxed">
            Luxury buyers are deeply responsive to brand cachet and detail. Yet most luxury e-commerce sites suffer from <strong>high bounce rates (54%+)</strong> due to sluggish loading speeds, confusing experimental layouts, and poor accessibility. We needed to solve the classic UX paradox: retaining a premium feeling of exclusiveness while simplifying the path to purchase.
          </p>
        </div>

        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-3 text-gold-500 mb-4">
            <Sparkles className="h-6 w-6" id="sparkles-icon" />
            <h3 className="font-display text-lg uppercase tracking-wider text-luxury-black font-semibold">Strategic Goals</h3>
          </div>
          <p className="font-sans text-sm text-gray-700 leading-relaxed">
            Establish a <strong>signature visual voice</strong> using quiet luxury aesthetics (warm off-whites, neutral sands, high-contrast charcoal typography). Ensure 100% compliance with <strong>WCAG 2.1 AA guidelines</strong>. Deliver a streamlined, 3-step checkout that outperforms standard templates, driving a projected <strong>30% increase in checkout conversions</strong>.
          </p>
        </div>
      </div>

      {/* Problem Statement Section */}
      <div className="bg-luxury-black text-luxury-sand p-8 md:p-12 rounded-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Sparkles className="h-64 w-64 text-gold-200" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-gold-400 font-semibold">THE SYSTEM CORE</span>
          <h2 className="font-serif text-3xl md:text-4xl mt-3 font-medium leading-snug">{problemStatement.title}</h2>
          <p className="font-sans text-base text-gray-300 mt-6 leading-relaxed">
            {problemStatement.description}
          </p>
        </div>
      </div>

      {/* Market Research & Trends */}
      <div>
        <h2 className="font-serif text-3xl text-luxury-black font-medium tracking-tight mb-6">Market Research & Directives</h2>
        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm">
          <p className="font-sans text-base text-gray-800 leading-relaxed mb-6 italic">
            &ldquo;{marketResearch.summary}&rdquo;
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {marketResearch.keyTrends.map((trend, idx) => {
              const [title, desc] = trend.split(':');
              return (
                <div key={idx} className="border-l-2 border-gold-400 pl-4 space-y-2">
                  <h4 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">{title}</h4>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SWOT Analysis */}
      <div>
        <h2 className="font-serif text-3xl text-luxury-black font-medium tracking-tight mb-6">SWOT Matrix</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-emerald-100 bg-emerald-50/20 p-6 rounded-sm">
            <div className="flex items-center gap-2 text-emerald-700 mb-4">
              <Sparkles className="h-5 w-5" />
              <h3 className="font-display text-sm uppercase tracking-wider font-semibold">Strengths</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 font-sans text-sm text-gray-700">
              {swotData.strengths.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>

          <div className="border border-rose-100 bg-rose-50/10 p-6 rounded-sm">
            <div className="flex items-center gap-2 text-rose-700 mb-4">
              <AlertCircle className="h-5 w-5" />
              <h3 className="font-display text-sm uppercase tracking-wider font-semibold">Weaknesses</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 font-sans text-sm text-gray-700">
              {swotData.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>

          <div className="border border-indigo-100 bg-indigo-50/20 p-6 rounded-sm">
            <div className="flex items-center gap-2 text-indigo-700 mb-4">
              <BarChart3 className="h-5 w-5" />
              <h3 className="font-display text-sm uppercase tracking-wider font-semibold">Opportunities</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 font-sans text-sm text-gray-700">
              {swotData.opportunities.map((o, i) => <li key={i}>{o}</li>)}
            </ul>
          </div>

          <div className="border border-amber-100 bg-amber-50/20 p-6 rounded-sm">
            <div className="flex items-center gap-2 text-amber-700 mb-4">
              <ShieldAlert className="h-5 w-5" />
              <h3 className="font-display text-sm uppercase tracking-wider font-semibold">Threats</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 font-sans text-sm text-gray-700">
              {swotData.threats.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Competitor Analysis Chart */}
      <div>
        <h2 className="font-serif text-3xl text-luxury-black font-medium tracking-tight mb-6">Competitor Landscape</h2>
        <div className="overflow-x-auto border border-luxury-cream">
          <table className="min-w-full divide-y divide-luxury-cream text-left">
            <thead className="bg-luxury-cream">
              <tr>
                <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-luxury-black font-semibold">Brand</th>
                <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-luxury-black font-semibold">Positioning</th>
                <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-luxury-black font-semibold">UX Strengths</th>
                <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-luxury-black font-semibold">UX Weaknesses</th>
                <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-luxury-black font-semibold">Market Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-cream bg-white font-sans text-sm text-gray-700">
              {competitors.map((comp, i) => (
                <tr key={i} className="hover:bg-luxury-sand/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-luxury-black">{comp.name}</td>
                  <td className="px-6 py-4 text-xs font-medium text-gold-700 font-display">{comp.positioning}</td>
                  <td className="px-6 py-4">
                    <ul className="list-disc list-inside text-xs space-y-1">
                      {comp.strengths.map((str, j) => <li key={j}>{str}</li>)}
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="list-disc list-inside text-xs space-y-1 text-gray-500">
                      {comp.weaknesses.map((weak, j) => <li key={j}>{weak}</li>)}
                    </ul>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">{comp.marketShare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Personas */}
      <div>
        <h2 className="font-serif text-3xl text-luxury-black font-medium tracking-tight mb-6">Target User Archetypes</h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {personas.map((persona, i) => (
            <div key={i} className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm space-y-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img src={persona.avatar} alt={persona.name} className="h-20 w-20 rounded-full object-cover border border-luxury-cream shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <h3 className="font-serif text-2xl text-luxury-black font-semibold">{persona.name}</h3>
                  <p className="font-mono text-xs text-gold-600 mt-1 uppercase tracking-wider">{persona.role} ({persona.age} yrs, {persona.location})</p>
                  <div className="flex gap-4 mt-2 text-xs font-mono text-gray-500">
                    <span>Income: {persona.income}</span>
                    <span>Archetype: {persona.archetype}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-luxury-cream pt-4">
                <p className="font-sans text-sm text-gray-800 leading-relaxed italic">
                  &ldquo;{persona.quote}&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="bg-white p-4 border border-luxury-cream/60">
                  <span className="font-display font-semibold uppercase tracking-wide text-luxury-black block mb-2">Primary Goals</span>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {persona.goals.map((g, idx) => <li key={idx}>{g}</li>)}
                  </ul>
                </div>
                <div className="bg-white p-4 border border-luxury-cream/60">
                  <span className="font-display font-semibold uppercase tracking-wide text-rose-800 block mb-2">Frustrations & Pain Points</span>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {persona.painPoints.map((p, idx) => <li key={idx}>{p}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessibility & UX Quality Decisions */}
      <div className="bg-gold-50/20 border border-gold-200 p-8 md:p-12 rounded-sm space-y-8">
        <div className="flex items-center gap-3 text-gold-700">
          <Accessibility className="h-8 w-8" />
          <h2 className="font-serif text-3xl text-luxury-black font-semibold">Universal Accessibility Decisions</h2>
        </div>
        <p className="font-sans text-sm text-gray-700 max-w-3xl leading-relaxed">
          Throughout the LuxeCart development, accessibility was treated as a fundamental luxury parameter. Premium fashion must not discriminate. By adopting WCAG 2.1 AA benchmarks, we ensured every consumer is invited:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h4 className="font-display text-sm uppercase tracking-wider text-luxury-black font-bold">Contrast Ratios</h4>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              We selected color combinations that satisfy at least 4.5:1 ratio, ensuring all copy is instantly legible, even under broad daylight conditions.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-display text-sm uppercase tracking-wider text-luxury-black font-bold">Frictionless Semantics</h4>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              ARIA roles, button labels, explicit form labels, and focus indicators have been thoroughly integrated to support users using assistive keyboard devices.
            </p>
          </div>
        </div>
      </div>

      {/* Closing Summary */}
      <div className="border-t border-luxury-cream pt-12 text-center max-w-2xl mx-auto space-y-4">
        <h3 className="font-serif text-2xl text-luxury-black font-semibold">Lessons & Key Learnings</h3>
        <p className="font-sans text-sm text-gray-600 leading-relaxed">
          This project proves that e-commerce aesthetic elegance and strict UX utility are not mutually exclusive. When design tokens are engineered methodically from the brand's DNA up to the HTML structures, we secure both emotional beauty and robust system conversion metrics.
        </p>
      </div>
    </div>
  );
}

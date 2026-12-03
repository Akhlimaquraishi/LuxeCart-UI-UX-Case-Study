/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { developerHandoffNotes, colorTokens } from '../designSystemData';
import { Code, Terminal, Copy, Check, FileCode, Layers, Settings, Compass } from 'lucide-react';
import { useState } from 'react';

export default function DeveloperHandoffPanel() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const jsonColorTokens = JSON.stringify(colorTokens, null, 2);

  return (
    <div className="space-y-16 py-4 animate-fade-in" id="developer-handoff-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume VI — Developer Specifications</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          Developer Specs &amp;<br />
          <span className="italic font-normal text-gold-500">Handoff Platform.</span>
        </h1>
        <p className="font-sans text-base text-luxury-darkgray max-w-2xl mt-4 leading-relaxed">
          Zero friction from design to code. We provide automated style declarations, structured variables, and semantic layouts to support direct React and Tailwind implementation.
        </p>
      </div>

      {/* Grid: Layout Specification & Grid specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm space-y-4">
          <div className="flex items-center gap-3 text-gold-600">
            <Compass className="h-6 w-6" id="compass-specs" />
            <h3 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">Grid System &amp; Responsive Layouts</h3>
          </div>
          <p className="font-sans text-xs text-gray-600 leading-relaxed">
            {developerHandoffNotes.gridSystem}
          </p>
          <div className="space-y-2 pt-2 text-xs font-mono text-gray-500">
            <p>• Max-Container: <code className="text-luxury-black font-bold">1200px (max-w-7xl)</code></p>
            <p>• Fluid Gutter: <code className="text-luxury-black font-bold">24px (gap-6)</code></p>
            <p>• Margins Desktop: <code className="text-luxury-black font-bold">40px (px-10)</code></p>
            <p>• Margins Mobile: <code className="text-luxury-black font-bold">16px (px-4)</code></p>
          </div>
        </div>

        <div className="bg-luxury-sand border border-luxury-cream p-8 rounded-sm space-y-4">
          <div className="flex items-center gap-3 text-gold-600">
            <Settings className="h-6 w-6" id="settings-specs" />
            <h3 className="font-display text-sm uppercase tracking-wider text-luxury-black font-semibold">Asset Guidelines &amp; Naming Rules</h3>
          </div>
          <p className="font-sans text-xs text-gray-600 leading-relaxed">
            All design layers are categorized according to BEM structures. Layout elements use strict lowercase dash notation (e.g. <code className="font-mono text-luxury-black text-[11px] font-bold">btn-primary-luxury</code>).
          </p>
          <div className="space-y-2 pt-2 text-xs font-sans text-gray-500">
            <p>• <strong>Vector Assets:</strong> Must be exported as pure flat SVGs, omitting unused metadata or inline style tags.</p>
            <p>• <strong>Editorial Photography:</strong> Standardized aspect ratio of 3:4 or 1:1, exported as compressed WebP (&gt;80% quality compression) to achieve page speeds below 1.2s.</p>
          </div>
        </div>
      </div>

      {/* Copy Code Section 1: Color Tokens JSON */}
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-luxury-cream/50 border border-luxury-cream px-4 py-2.5 rounded-t-sm">
          <span className="font-mono text-xs text-luxury-black font-semibold uppercase flex items-center gap-1.5">
            <Terminal className="h-4 w-4 text-gold-600" /> Color Tokens JSON
          </span>
          <button 
            onClick={() => copyText(jsonColorTokens, 'json-colors')}
            className="text-[10px] font-mono uppercase tracking-wider text-gold-700 hover:text-luxury-black flex items-center gap-1 font-bold"
          >
            {copiedSection === 'json-colors' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copiedSection === 'json-colors' ? 'Copied' : 'Copy Token Object'}</span>
          </button>
        </div>
        <pre className="bg-[#0f1115] text-[#b4bece] p-6 rounded-b-sm font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre border border-luxury-cream mt-0 max-h-64 scrollbar-thin">
          {jsonColorTokens}
        </pre>
      </div>

      {/* Copy Code Section 2: CSS Declarations */}
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-luxury-cream/50 border border-luxury-cream px-4 py-2.5 rounded-t-sm">
          <span className="font-mono text-xs text-luxury-black font-semibold uppercase flex items-center gap-1.5">
            <Code className="h-4 w-4 text-gold-600" /> CSS Rules Specification
          </span>
          <button 
            onClick={() => copyText(developerHandoffNotes.componentSpecs, 'css-specs')}
            className="text-[10px] font-mono uppercase tracking-wider text-gold-700 hover:text-luxury-black flex items-center gap-1 font-bold"
          >
            {copiedSection === 'css-specs' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copiedSection === 'css-specs' ? 'Copied' : 'Copy Classes'}</span>
          </button>
        </div>
        <pre className="bg-[#0f1115] text-[#b4bece] p-6 rounded-b-sm font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre border border-luxury-cream mt-0">
          {developerHandoffNotes.componentSpecs}
        </pre>
      </div>

      {/* Copy Code Section 3: Semantic HTML skeleton markup */}
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-luxury-cream/50 border border-luxury-cream px-4 py-2.5 rounded-t-sm">
          <span className="font-mono text-xs text-luxury-black font-semibold uppercase flex items-center gap-1.5">
            <FileCode className="h-4 w-4 text-gold-600" /> HTML Semantic Architecture
          </span>
          <button 
            onClick={() => copyText(developerHandoffNotes.htmlSkeleton, 'html-skeleton')}
            className="text-[10px] font-mono uppercase tracking-wider text-gold-700 hover:text-luxury-black flex items-center gap-1 font-bold"
          >
            {copiedSection === 'html-skeleton' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copiedSection === 'html-skeleton' ? 'Copied' : 'Copy Skeleton'}</span>
          </button>
        </div>
        <pre className="bg-[#0f1115] text-[#b4bece] p-6 rounded-b-sm font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre border border-luxury-cream mt-0">
          {developerHandoffNotes.htmlSkeleton}
        </pre>
      </div>
    </div>
  );
}

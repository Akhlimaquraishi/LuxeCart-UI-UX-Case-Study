/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { spacingTokens, accessibilityGuidelines } from '../designSystemData';
import { 
  Check, Info, X, ChevronRight, ArrowRight, User, Sparkles, 
  Trash2, Plus, AlertTriangle, Eye, Loader2, ArrowLeft
} from 'lucide-react';
import { useState } from 'react';

export default function DesignSystemPanel() {
  // Toast trigger state
  const [showDemoToast, setShowDemoToast] = useState(false);
  const [demoToastMsg, setDemoToastMsg] = useState('');
  
  // Modal trigger state
  const [showDemoModal, setShowDemoModal] = useState(false);

  // Input states
  const [formName, setFormName] = useState('Elena Rostova');
  const [formEmail, setFormEmail] = useState('invalid-email-format');
  const [formChecked, setFormChecked] = useState(false);
  const [formRadio, setFormRadio] = useState('standard');

  const triggerToast = (msg: string) => {
    setDemoToastMsg(msg);
    setShowDemoToast(true);
    setTimeout(() => setShowDemoToast(false), 3000);
  };

  return (
    <div className="space-y-16 py-4 animate-fade-in" id="design-system-root">
      {/* Editorial Header */}
      <div className="border-b border-luxury-cream pb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-500">Volume V — Design System Components</span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] text-luxury-black mt-4 font-light tracking-tight leading-[0.9]">
          Design System<br />
          <span className="italic font-normal text-gold-500">Component Library.</span>
        </h1>
        <p className="font-sans text-base text-luxury-darkgray max-w-2xl mt-4 leading-relaxed">
          The programmatic building blocks. Explore interactive components styled with custom Tailwind utility parameters and fully compliant with accessibility requirements.
        </p>
      </div>

      {/* Buttons System */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight border-b border-luxury-cream pb-2">01 / Interactive Buttons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-gray-400 block font-bold">PRIMARY LUXURY BUTTON</span>
            <button 
              onClick={() => triggerToast("Primary Luxury Button activated.")}
              className="w-full bg-luxury-black text-white hover:bg-gold-500 border border-luxury-black hover:border-gold-500 py-3 text-xs uppercase tracking-widest font-display font-medium transition-colors rounded-sm"
            >
              Add to Bag
            </button>
            <p className="font-sans text-[11px] text-gray-500 leading-normal">Used for primary checkout, transaction buttons, and main discovery prompts.</p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] text-gray-400 block font-bold">SECONDARY HOVER ACCENT</span>
            <button 
              onClick={() => triggerToast("Secondary Border Button activated.")}
              className="w-full bg-transparent text-luxury-black border border-luxury-black hover:bg-luxury-black hover:text-white py-3 text-xs uppercase tracking-widest font-display font-medium transition-colors rounded-sm"
            >
              Explore Atelier
            </button>
            <p className="font-sans text-[11px] text-gray-500 leading-normal">Used for filters, configuration tools, and secondary editorial indexes.</p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] text-gray-400 block font-bold">TEXT ICON BUTTON</span>
            <button 
              onClick={() => triggerToast("Text Link Icon Button activated.")}
              className="w-full flex items-center justify-center gap-2 text-gold-700 hover:text-luxury-black font-display text-xs uppercase tracking-wider font-semibold transition-colors py-3"
            >
              <span>View Materials</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="font-sans text-[11px] text-gray-500 leading-normal">Used for navigation linkages, view all triggers, and inline detail reveals.</p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] text-gray-400 block font-bold">DISABLED / OUT OF STOCK</span>
            <button 
              disabled
              className="w-full bg-gray-100 text-gray-400 border border-gray-200 py-3 text-xs uppercase tracking-widest font-display font-medium rounded-sm cursor-not-allowed"
            >
              Size Out of Stock
            </button>
            <p className="font-sans text-[11px] text-gray-500 leading-normal">Used for unavailable garment options and retired collections.</p>
          </div>
        </div>
      </div>

      {/* Forms & Validation States */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight border-b border-luxury-cream pb-2">02 / Forms &amp; Inputs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Success Validation */}
          <div className="space-y-3">
            <span className="font-mono text-[10px] text-emerald-700 block font-bold">✓ VALID / SUCCESS FOCUS</span>
            <div className="space-y-1">
              <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Billing Recipient</label>
              <input 
                type="text" 
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full bg-white border border-emerald-500 px-3 py-2.5 text-xs rounded-sm focus:outline-none text-luxury-black font-sans"
              />
            </div>
            <p className="text-[11px] font-sans text-emerald-600 leading-normal">✓ Recipient is verified inside Atelier global registries.</p>
          </div>

          {/* Error Validation */}
          <div className="space-y-3">
            <span className="font-mono text-[10px] text-rose-700 block font-bold">✗ INVALID / ERROR STATE</span>
            <div className="space-y-1">
              <label className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block">Delivery Email</label>
              <input 
                type="text" 
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                className="w-full bg-white border border-rose-500 px-3 py-2.5 text-xs rounded-sm focus:outline-none text-rose-700 font-sans"
              />
            </div>
            <p className="text-[11px] font-sans text-rose-600 leading-normal">✗ Format requires valid email symbols (e.g. name@domain.com).</p>
          </div>

          {/* Interactive Checkbox & Radios */}
          <div className="space-y-4">
            <span className="font-mono text-[10px] text-gray-400 block font-bold">COMPLEX CONTROLS</span>
            <div className="space-y-3">
              <label className="flex items-center gap-3 text-xs font-sans text-gray-700 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formChecked}
                  onChange={(e) => setFormChecked(e.target.checked)}
                  className="h-4.5 w-4.5 accent-luxury-black rounded border-gray-300"
                />
                <span className={formChecked ? 'font-bold text-luxury-black' : ''}>Opt-in to custom printed catalogs</span>
              </label>

              <div className="space-y-1.5 pt-1">
                <span className="font-display text-[10px] uppercase tracking-widest text-gray-400 block">Fulfillment Method</span>
                <div className="flex gap-4 text-xs font-sans text-gray-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="demoRadio"
                      value="standard"
                      checked={formRadio === 'standard'}
                      onChange={() => setFormRadio('standard')}
                      className="accent-luxury-black"
                    />
                    <span>Complimentary Express</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="demoRadio"
                      value="courier"
                      checked={formRadio === 'courier'}
                      onChange={() => setFormRadio('courier')}
                      className="accent-luxury-black"
                    />
                    <span>White-Glove Delivery ($150)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Triggers and Interactive Utilities */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight border-b border-luxury-cream pb-2">03 / Interactive Triggers</h2>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => triggerToast("Interactive Live Toast fired successfully!")}
            className="bg-luxury-black text-white px-5 py-2.5 text-xs uppercase tracking-wider font-display hover:bg-gold-500 transition-colors"
          >
            Launch Sample Toast
          </button>

          <button 
            onClick={() => setShowDemoModal(true)}
            className="border border-luxury-black px-5 py-2.5 text-xs uppercase tracking-wider font-display hover:bg-luxury-sand transition-colors"
          >
            Launch Sample Modal
          </button>
        </div>

        {/* Dynamic Modal View */}
        {showDemoModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-luxury-sand border border-luxury-cream p-8 max-w-sm w-full rounded-sm space-y-6 shadow-2xl relative animate-slide-up">
              <button 
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-luxury-black p-1"
                aria-label="Close dialog modal"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-gold-600 uppercase tracking-widest block font-bold">Atelier Privilege Confirmation</span>
                <h3 className="font-serif text-xl font-semibold text-luxury-black">White Glove Tailoring</h3>
                <p className="font-sans text-xs text-gray-600 leading-relaxed">
                  LuxeCart premium VIP members receive complimentary tailoring. Would you like to select bespoke shoulder fitting for your items?
                </p>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => { setShowDemoModal(false); triggerToast("Applied complimentary tailoring to order."); }}
                  className="flex-1 bg-luxury-black text-white py-2 text-xs uppercase tracking-widest font-display hover:bg-gold-500 transition-colors"
                >
                  Yes, Apply
                </button>
                <button 
                  onClick={() => setShowDemoModal(false)}
                  className="flex-1 border border-luxury-cream py-2 text-xs font-display text-gray-500 hover:text-luxury-black"
                >
                  Skip Tailoring
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic demo Toast */}
        {showDemoToast && (
          <div className="fixed bottom-6 left-6 bg-luxury-black text-white px-5 py-3 border border-gold-400 shadow-xl flex items-center gap-3 z-50 animate-slide-up text-xs font-display rounded-sm">
            <Sparkles className="h-4.5 w-4.5 text-gold-400" />
            <span>{demoToastMsg}</span>
          </div>
        )}
      </div>

      {/* Spacing & Layout Tokens */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight border-b border-luxury-cream pb-2">04 / Layout Spacing Matrix</h2>
        <div className="overflow-x-auto border border-luxury-cream">
          <table className="min-w-full divide-y divide-luxury-cream text-left text-xs bg-white">
            <thead className="bg-luxury-cream">
              <tr>
                <th className="px-6 py-4 font-display font-semibold uppercase tracking-wider text-luxury-black">Token Name</th>
                <th className="px-6 py-4 font-display font-semibold uppercase tracking-wider text-luxury-black">Value</th>
                <th className="px-6 py-4 font-display font-semibold uppercase tracking-wider text-luxury-black">Intended Layout Usage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-cream font-sans text-gray-700">
              {spacingTokens.map((t, i) => (
                <tr key={i} className="hover:bg-luxury-sand/40">
                  <td className="px-6 py-4 font-mono font-semibold text-gold-700">{t.token}</td>
                  <td className="px-6 py-4 font-mono">{t.value}</td>
                  <td className="px-6 py-4">{t.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* System State Demonstrators */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-luxury-black font-medium tracking-tight border-b border-luxury-cream pb-2">05 / Page States</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* State: Loading */}
          <div className="border border-luxury-cream bg-white p-8 text-center space-y-3 rounded-sm">
            <Loader2 className="h-8 w-8 text-gold-500 animate-spin mx-auto" />
            <h4 className="font-serif text-sm font-semibold text-luxury-black">Authenticating Atelier Credentials</h4>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              We are connecting you securely to our master collections ledger. Please keep your window active.
            </p>
          </div>

          {/* State: Error */}
          <div className="border border-luxury-cream bg-white p-8 text-center space-y-3 rounded-sm">
            <AlertTriangle className="h-8 w-8 text-rose-500 mx-auto" />
            <h4 className="font-serif text-sm font-semibold text-luxury-black">Connection Desynchronized</h4>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Our servers in Biella are temporarily undergoing seasonal catalog maintenance. Please try again.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

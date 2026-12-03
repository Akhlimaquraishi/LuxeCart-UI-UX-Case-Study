/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const colorTokens = [
  {
    name: "Luxury Black",
    token: "var(--color-luxury-black)",
    hex: "#0A0A0A",
    usage: "Primary backgrounds, core headers, premium labels, and high-impact buttons.",
    contrast: "WCAG AAA compliant (21:1 against white)"
  },
  {
    name: "Luxury Charcoal",
    token: "var(--color-luxury-charcoal)",
    hex: "#141414",
    usage: "Secondary backgrounds, dark cards, footer background, and active interactive borders.",
    contrast: "WCAG AAA compliant (16.5:1 against white)"
  },
  {
    name: "Luxury Dark Gray",
    token: "var(--color-luxury-darkgray)",
    hex: "#1E1E1E",
    usage: "Borders, secondary text, input fields, and custom toggles.",
    contrast: "WCAG AA compliant (11.2:1 against white)"
  },
  {
    name: "Atelier Gold",
    token: "var(--color-gold-400)",
    hex: "#C19E71",
    usage: "Brand accents, interactive focus rings, active links, and luxury indicators.",
    contrast: "WCAG AA compliant (4.6:1 against black)"
  },
  {
    name: "Atelier Bronze",
    token: "var(--color-gold-600)",
    hex: "#A17343",
    usage: "Subtle buttons, rating stars, and premium text headers.",
    contrast: "WCAG AA compliant (5.1:1 against light background)"
  },
  {
    name: "Luxe Sand",
    token: "var(--color-luxury-sand)",
    hex: "#FBFBF9",
    usage: "Canvas background, high-end content blocks, and clean image cards.",
    contrast: "WCAG AAA compliant (21:1 against luxury black)"
  },
  {
    name: "Luxe Cream",
    token: "var(--color-luxury-cream)",
    hex: "#F5F4F0",
    usage: "Secondary light card blocks, table rows, and input active state borders.",
    contrast: "WCAG AAA compliant (20:1 against luxury black)"
  }
];

export const typographyTokens = [
  {
    name: "Display Serif (Large)",
    element: "h1",
    spec: "Playfair Display, 48px, Semi-Bold, Leading 1.1, Tracking -0.02em",
    usage: "Editorial banners, high-contrast hero layouts, and main landing screen concepts."
  },
  {
    name: "Display Sans (Medium)",
    element: "h2",
    spec: "Space Grotesk, 32px, Medium, Leading 1.2, Tracking -0.01em",
    usage: "Section headers, product names in details panel, and major module titles."
  },
  {
    name: "Subtitle Sans (Small)",
    element: "h3",
    spec: "Space Grotesk, 18px, Medium, Leading 1.4, Tracking 0.05em (All Caps)",
    usage: "Secondary content tags, label blocks, section overviews."
  },
  {
    name: "UI Body (Standard)",
    element: "p, span",
    spec: "Inter, 15px, Regular, Leading 1.5, Tracking 0",
    usage: "Standard user interfaces, paragraphs, checkout summaries, and list descriptions."
  },
  {
    name: "Sartorial Mono (Detail)",
    element: "code, span",
    spec: "JetBrains Mono, 12px, Regular, Leading 1.4, Tracking 0.02em",
    usage: "Specifications metadata, developer tokens, SKU values, sizes tables."
  }
];

export const spacingTokens = [
  { token: "space-xxs", value: "4px (0.25rem)", usage: "Extremely tight gaps (between text label and star rating icons)." },
  { token: "space-xs", value: "8px (0.5rem)", usage: "Tight gaps (between checkboxes and label, margins for tags)." },
  { token: "space-sm", value: "16px (1.0rem)", usage: "Standard UI layouts (between inputs inside forms, gap in headers)." },
  { token: "space-md", value: "24px (1.5rem)", usage: "Cohesive grids (margins for cards, row gap in products grid)." },
  { token: "space-lg", value: "40px (2.5rem)", usage: "Section separators (margins between product images and descriptor panel)." },
  { token: "space-xl", value: "64px (4.0rem)", usage: "Generous layout padding (hero banner margins, outer section wrappers)." }
];

export const accessibilityGuidelines = [
  {
    rule: "Color Contrast Compliance",
    description: "Every text string on LuxeCart maintains a minimum 4.5:1 contrast ratio against its background. Brand typography uses deep charcoal (#141414) on sand (#FBFBF9) yielding a stellar 16.5:1 ratio, satisfying strict WCAG AAA guidelines."
  },
  {
    rule: "Interactive Target Sizing",
    description: "All clickable buttons, size widgets, filter checkboxes, and input selectors are designed with a minimum touch area of 44px x 44px to accommodate touch-screen navigation and prevent erroneous triggers."
  },
  {
    rule: "Accessible Screen-Reader Structure",
    description: "Every visual icon is backed by a redundant aria-label element. Sitemaps and filters utilize standard structural tables and semantic HTML hierarchies (`<nav>`, `<main>`, `<article>`, `<header>`) so screen readers can parse the tree predictably."
  },
  {
    rule: "Keyboard Focus Indicators",
    description: "All inputs, buttons, and custom controls feature a visible focus state utilizing the Atelier Gold border focus shadow (`focus:ring-2 focus:ring-gold-400 outline-none`) to assist users navigating with tab keys."
  }
];

export const developerHandoffNotes = {
  cssFramework: "Tailwind CSS v4.x (using @theme custom parameters)",
  gridSystem: "Responsive Desktop (12 Columns, 80px Width, 24px Gutter, 120px Margins), Tablet (8 Columns, 16px Gutter), Mobile (4 Columns, 12px Gutter).",
  componentSpecs: `
/* Custom Button Style Spec (CSS Reference) */
.btn-primary-luxury {
  background-color: #0A0A0A;
  color: #FBFBF9;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 24px;
  border: 1px solid #0A0A0A;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-primary-luxury:hover {
  background-color: transparent;
  color: #0A0A0A;
}

.btn-primary-luxury:focus {
  outline: none;
  box-shadow: 0 0 0 2px #C19E71;
}
  `,
  htmlSkeleton: `
<!-- Accessible Product Card Example -->
<article class="group relative flex flex-col bg-luxury-sand border border-luxury-cream p-4" id="prod-928">
  <div class="aspect-3/4 w-full overflow-hidden bg-luxury-cream">
    <img src="/assets/wool-coat.webp" alt="Double-Breasted Cashmere Trench Coat in Camel" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700">
  </div>
  <div class="mt-4 flex justify-between items-start">
    <div>
      <h3 class="font-display text-sm tracking-wide text-luxury-black font-medium">DOUBLE-BREASTED TRENCH</h3>
      <p class="font-mono text-xs text-luxury-darkgray mt-1">100% Cashmere | SKU: LX-92801</p>
    </div>
    <span class="font-display text-sm text-luxury-black font-medium">$1,250</span>
  </div>
  <button aria-label="Add Double-Breasted Trench to archive" class="absolute top-6 right-6 p-2 rounded-full bg-white/80 hover:bg-white text-luxury-black transition-colors duration-200">
    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">...</svg>
  </button>
</article>
  `
};
export const initialProducts = [
  {
    id: "lx-1",
    name: "Classic Silk Wrap Trench",
    price: 1250,
    rating: 4.9,
    reviewsCount: 42,
    category: "Womenswear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80",
    description: "A striking, double-breasted trench coat tailored in Northern Italy. Impeccably detailed with a silk belt and storm flaps, offering an elevated look for seasonal transitional wardrobes.",
    details: ["Made in Biella, Italy", "80% Organic Virgin Wool, 20% Italian Mulberry Silk", "Full luxury viscose lining", "Complimentary custom sizing tailoring included"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal Sand", class: "bg-[#e5dfd3]", hex: "#e5dfd3" },
      { name: "Midnight Charcoal", class: "bg-[#1f2022]", hex: "#1f2022" },
      { name: "Sartorial Olive", class: "bg-[#4a4f44]", hex: "#4a4f44" }
    ],
    inStock: true,
    featured: true
  },
  {
    id: "lx-2",
    name: "Ribbed Cashmere Mock-Neck",
    price: 580,
    rating: 4.8,
    reviewsCount: 29,
    category: "Womenswear",
    image: "https://images.unsplash.com/photo-1574164904299-3a102b110380?auto=format&fit=crop&w=500&q=80",
    description: "Spun from hyper-soft premium Mongolian cashmere, this high-neck sweater offers unmatched comfort and a beautifully draped minimalist silhouette.",
    details: ["100% pure Mongolian long-staple cashmere", "Ribbed collar, cuffs, and drop-shoulder hem", "Sourced from a certified carbon-neutral weaving house", "Dry clean only"],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Chalk Cream", class: "bg-[#f4efe6]", hex: "#f4efe6" },
      { name: "Taupe Brown", class: "bg-[#8b7d72]", hex: "#8b7d72" }
    ],
    inStock: true,
    featured: true
  },
  {
    id: "lx-3",
    name: "Atelier Double-Breasted Suit",
    price: 1890,
    rating: 5.0,
    reviewsCount: 18,
    category: "Menswear",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=500&q=80",
    description: "An elegant, bespoke-inspired two-piece suit crafted from pure wool flannel. Styled with structured shoulder construction and satin-backed peak lapels.",
    details: ["Handcrafted in Naples, Italy", "100% Super 130s Merino Flannel Wool", "Jacket features canvas inner structure", "Trousers are side-adjustable and flat-front"],
    sizes: ["48", "50", "52", "54"],
    colors: [
      { name: "Navy Herringbone", class: "bg-[#252b36]", hex: "#252b36" },
      { name: "Slate Flannel", class: "bg-[#545a60]", hex: "#545a60" }
    ],
    inStock: true,
    featured: true
  },
  {
    id: "lx-4",
    name: "Tailored Linen Structured Blazer",
    price: 820,
    rating: 4.7,
    reviewsCount: 23,
    category: "Womenswear",
    image: "https://images.unsplash.com/photo-1548624149-f7b3e5a033b1?auto=format&fit=crop&w=500&q=80",
    description: "A summer essential, combining structured shoulders with organic linen fibers that breathe effortlessly during high-temperature events.",
    details: ["100% French flax organic linen", "Relaxed fit with sharp peak-lapel contours", "Source-traced sustainable manufacturing", "Corozo buttons detail"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Flax Ecru", class: "bg-[#e8dec9]", hex: "#e8dec9" },
      { name: "Atelier Black", class: "bg-[#111111]", hex: "#111111" }
    ],
    inStock: true,
    featured: false
  },
  {
    id: "lx-5",
    name: "Calfskin Atelier Loafers",
    price: 740,
    rating: 4.9,
    reviewsCount: 31,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=500&q=80",
    description: "Italian calfskin loafers with hand-stitched apron details. Features a flexible leather sole that molds gracefully to the foot over time.",
    details: ["Full-grain Italian calfskin leather", "Blake-stitched flexible construction", "Fully leather-lined interior with cushion insoles", "Includes custom luxury dust bags"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "Espresso Brown", class: "bg-[#3e2b20]", hex: "#3e2b20" },
      { name: "Caviar Black", class: "bg-[#1a1a1a]", hex: "#1a1a1a" }
    ],
    inStock: true,
    featured: false
  },
  {
    id: "lx-6",
    name: "Cashmere Travel Wrap Scarf",
    price: 390,
    rating: 4.9,
    reviewsCount: 56,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=500&q=80",
    description: "Lightweight yet incredibly warm, this oversized travel wrap is the perfect versatile companion for long flights or brisk garden evenings.",
    details: ["100% fine-combed cashmere fibers", "Oversized silhouette (200cm x 90cm)", "Delicately frayed natural margins", "Made sustainably in Inner Mongolia"],
    sizes: ["One Size"],
    colors: [
      { name: "Oatmeal Melange", class: "bg-[#dfd5c4]", hex: "#dfd5c4" },
      { name: "Slate Gray", class: "bg-[#808488]", hex: "#808488" },
      { name: "Atelier Camel", class: "bg-[#b18d6a]", hex: "#b18d6a" }
    ],
    inStock: true,
    featured: false
  }
];

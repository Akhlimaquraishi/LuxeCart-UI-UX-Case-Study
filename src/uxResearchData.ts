/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Persona, SWOTItem, Competitor, CustomerJourneyStep, WireframeScreen } from './types';

export const problemStatement = {
  title: "The Friction of Luxury in Digital Spaces",
  description: "Modern luxury consumers expect more than utility; they expect an elevated, sensory-rich experience. Standard e-commerce templates strip away the brand narrative, resulting in sterile, transactional interfaces. Conversely, high-end fashion sites often prioritize avant-garde aesthetics over conversion, introducing complex navigation, slow load times, and frustrating checkout patterns. LuxeCart's mission is to resolve this tension by architecting a high-performance, accessible, and emotionally engaging premium e-commerce platform that pairs modern minimalist aesthetics with frictionless user journeys."
};

export const marketResearch = {
  summary: "The premium and luxury digital retail sector is projected to reach $130B by 2028, driven primarily by digitally-native Gen Z and Millennial cohorts who demand authenticity, extreme page speed, mobile-first responsiveness, and uncompromising accessibility (WCAG AA compliance).",
  keyTrends: [
    "Silent Luxury / Quiet Luxury Aesthetic: Shift from heavy branding to subtle textures, refined typography, and premium micro-interactions.",
    "Bento Grid Layouts & Visual Storytelling: Editorial layouts mixing premium editorial photography with contextual product interactions.",
    "Accessibility & Performance as Brand Luxury: Slow loading and poor contrast are now viewed as poor customer service. High contrast, clean screen-reader structures, and <1.2s page loads are the standard."
  ]
};

export const swotData: SWOTItem = {
  strengths: [
    "Highly polished, custom-tailored visual hierarchy representing an elite fashion editor's table.",
    "Universal accessibility compliance (WCAG 2.1 AA) built into the design tokens.",
    "Modular design system enabling rapid product iteration and brand consistency.",
    "Frictionless single-page routing and animated transaction feedback."
  ],
  weaknesses: [
    "High dependency on extremely premium editorial assets and photography.",
    "Minimalist style limits the dense display of low-margin bulk promotional banners.",
    "Higher initial implementation and designer-developer handoff coordination cost."
  ],
  opportunities: [
    "Capturing the underserved digitally-native Gen Z and Millennial high-income demographic.",
    "Expanding the design system to support interactive, AR-based virtual try-on layouts.",
    "Building conversational luxury shopping assistants powered by high-tier client-side integrations."
  ],
  threats: [
    "Saturated luxury marketplace with established competitors (Farfetch, Net-A-Porter, SSENSE).",
    "Rapidly shifting fashion micro-trends requiring high agility in layout presentation.",
    "Macroeconomic fluctuations affecting discretionary spending on premium luxury goods."
  ]
};

export const competitors: Competitor[] = [
  {
    name: "SSENSE",
    positioning: "Avant-Garde & High-Fashion Brutalism",
    strengths: ["Highly recognizable, bold styling", "Clear typography", "Excellent curated content"],
    weaknesses: ["Cold, utilitarian look and feel", "Brutalist grid can confuse casual luxury shoppers", "Poor mobile space utilization"],
    marketShare: "22%"
  },
  {
    name: "Net-A-Porter",
    positioning: "Digital Luxury Editorial Magazine",
    strengths: ["Rich magazine-style articles", "High-touch customer trust", "Premium packaging and visuals"],
    weaknesses: ["Cluttered navigation on tablet/mobile", "Confusing checkout progression", "Slower loading performance due to image bloat"],
    marketShare: "28%"
  },
  {
    name: "Farfetch",
    positioning: "Global Boutique Aggregator Platform",
    strengths: ["Immense product catalog", "Highly optimized search and filtering", "Multi-boutique logistics"],
    weaknesses: ["Inconsistent product photography", "Transactional feel lacking strong brand loyalty", "Overwhelming layout with visual noise"],
    marketShare: "35%"
  }
];

export const personas: Persona[] = [
  {
    name: "Elena Rostova",
    role: "Senior UX Architect & Art Collector",
    age: 32,
    location: "New York, NY",
    income: "$185,000 / yr",
    archetype: "The Connoisseur",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    bio: "Elena values design purity, high-craft manufacturing, and zero-clutter living. She shops for curated wardrobe statement pieces and believes that an e-commerce interface is a direct representation of a brand's craftsmanship.",
    goals: [
      "Acquire investment-grade capsule pieces.",
      "Browse seamlessly without aggressive, loud promotional overlays.",
      "Understand the material details, source ethics, and sizing context instantly."
    ],
    painPoints: [
      "Cluttered, ad-filled digital shopping templates.",
      "Sizing inconsistency and lack of interactive, readable charts.",
      "Clunky and multi-step checkouts that waste her time."
    ],
    behaviors: [
      "Shops primarily on mobile during travel or late-night downtime.",
      "Relies heavily on wishlist features to build curated seasonal ensembles.",
      "Reads detailed material lists and brand philosophy sections before purchasing."
    ],
    quote: "Simplicity is not the lack of clutter, but the presence of clarity."
  },
  {
    name: "Marcus Vance",
    role: "Creative Director & Tech Advisor",
    age: 28,
    location: "San Francisco, CA",
    income: "$210,000 / yr",
    archetype: "The Modernist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    bio: "Marcus lives at the intersection of technology and fashion. He is always on the move and expects high-speed web apps that work flawlessly under keyboard-only or single-tap operations. He wants minimalist aesthetics without losing powerful utility.",
    goals: [
      "Purchase high-quality minimal streetwear and technical tailoring.",
      "Utilize super-fast search and filter shortcuts to find specific collections.",
      "Have a completely transparent and trackable checkout and delivery lifecycle."
    ],
    painPoints: [
      "Slow, sluggish performance and HMR errors on e-commerce websites.",
      "Low contrast interfaces where product details are illegible.",
      "Complex, forced accounts setup before being allowed to buy."
    ],
    behaviors: [
      "Filters search results precisely by designer, material, and fit.",
      "Saves favorite brands and sets smart alerts for new releases.",
      "Uses high-speed digital wallets (Apple Pay, Google Pay) exclusively."
    ],
    quote: "If a digital transaction feels sluggish, the brand feels outdated."
  }
];

export const journeyMap: CustomerJourneyStep[] = [
  {
    stage: "Discovery",
    userActions: [
      "Discovers LuxeCart through high-end digital editorial references.",
      "Enters the Home page and appreciates the elegant, minimal layout.",
      "Engages with the hero slider and category banners."
    ],
    touchpoints: ["Instagram editorial link", "LuxeCart Home Page Hero Banner"],
    thoughts: [
      "This feels more like an exhibition or art book than a standard online store.",
      "The layout is extremely elegant. I don't feel overwhelmed."
    ],
    emotions: "high",
    painPoints: ["None, but requires immediate aesthetic hook to prevent bouncing."],
    opportunities: ["Ensure editorial typography and hero image quality are jaw-dropping."]
  },
  {
    stage: "Evaluation",
    userActions: [
      "Filters collections by material, color, and size.",
      "Views Product Details page.",
      "Interacts with interactive image zoom and accordion specs (materials, shipping)."
    ],
    touchpoints: ["Shop Filter Sidebar", "Product Details Card", "Size Guide Accordion"],
    thoughts: [
      "The detail views are very sharp. I can almost feel the silk and wool textures.",
      "The size guide is clear, showing exact metrics."
    ],
    emotions: "medium",
    painPoints: ["Fear of incorrect fit", "Uncertainty of true fabric weight and color tones."],
    opportunities: ["Incorporate interactive 3D model previews or hyper-detailed 4K video clips."]
  },
  {
    stage: "Transaction",
    userActions: [
      "Adds item to Cart with side-drawer sliding feedback.",
      "Proceeds to a clean, single-page, multi-step progress checkout.",
      "Saves order with safe, authenticated checkout options."
    ],
    touchpoints: ["Cart Side Drawer", "Checkout Page", "Order Success Animation"],
    thoughts: [
      "Adding to cart was instant. I love the micro-animation on the cart count.",
      "The checkout is so clean. It removed all headers and footers so I can focus."
    ],
    emotions: "high",
    painPoints: ["Hidden taxes, fees, or unexpected shipping charges.", "Slow processing wheel."],
    opportunities: ["Always display transparent summary with zero hidden fees.", "Implement beautiful progress toasts."]
  }
];

export const sitemap = {
  header: ["Home", "Shop All", "Collections (Capsule, Minimalist, Tailoring)", "About", "Blog"],
  shopCategories: ["Womenswear (Coats, Knitwear, Dresses, Footwear)", "Menswear (Suits, Outerwear, Cashmere, Accessories)", "Exclusives"],
  utilities: ["Search", "Wishlist", "Cart", "User Profile / Dashboard", "Support Center"],
  footer: [
    { section: "Collections", items: ["New Arrivals", "Pre-Fall Capsule", "Modern Atelier", "Sustainable Essentials"] },
    { section: "Our Story", items: ["About LuxeCart", "Material Transparency", "Ethical Craftsmanship", "Press"] },
    { section: "Customer Care", items: ["Contact & Support", "Sizing Matrix", "Complimentary Returns", "Store Locator"] },
    { section: "Connect", items: ["Instagram", "Pinterest", "Journal", "Newsletter Signup"] }
  ]
};

export const wireframeScreens: WireframeScreen[] = [
  {
    id: "home",
    title: "1. Home Page",
    category: "Marketing & Discovery",
    description: "The primary brand gateway. Prioritizes editorial narrative, minimal branding, and quick access to top-tier collections.",
    layoutBlueprint: `
+--------------------------------------------------------+
| [Logo: LuxeCart]      [Shop] [Collections] [About] [Cart(0)] |
+--------------------------------------------------------+
|                                                        |
|   [ EDITORIAL IMAGE HERO: SEASONAL CAPSULE COATS ]     |
|   "Sartorial Precision, Quiet Luxury"                  |
|   [ Explore Collection ]                               |
|                                                        |
+--------------------------------------------------------+
|  [Category A]         [Category B]         [Category C] |
|  - Coats              - Knitwear           - Footwear  |
+--------------------------------------------------------+
|  [FEATURED BENTO GRID: Curated Premium Products]       |
|  +--------------+  +--------------+  +--------------+  |
|  | [Prod Card]  |  | [Prod Card]  |  | [Prod Card]  |  |
|  +--------------+  +--------------+  +--------------+  |
+--------------------------------------------------------+
|  [Newsletter Sign-up: Minimal Input] [Subscribe]       |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Centered, lowercase/uppercase high-end serif header for luxury vibe.",
      "Hero slider utilizes high contrast with generous negative space.",
      "Category cards serve as rapid visual routing cues."
    ],
    keyElements: ["Minimal Top Bar Nav", "Hero Editorial Callout", "Category Bento Grid", "Promotional Grid", "Newsletter Form"]
  },
  {
    id: "shop",
    title: "2. Shop Page",
    category: "Browse",
    description: "The primary product catalog. Combines persistent filtering with an editorial visual layout.",
    layoutBlueprint: `
+--------------------------------------------------------+
| Navigation Bar (LuxeCart, Search, Wishlist, Cart)      |
+--------------------------------------------------------+
| Breadcrumbs: Home > Shop All Collections               |
+--------------------------------------------------------+
| Title: ALL COLLECTIONS (84 Items)    [Sort By: Curated] |
+--------------------------------------------------------+
| [ FILTER SIDEBAR ] | [ PRODUCT GRID ]                   |
| - Categories       | +---------------+ +---------------+|
| - Price Range      | | [Image]       | | [Image]       ||
| - Sizes            | | Brand         | | Brand         ||
| - Colors (Circles) | | Silk Blazer   | | Cashmere Knit ||
|                    | | $890          | | $640          ||
|                    | +---------------+ +---------------+|
+--------------------------------------------------------+
`,
    uxRationale: [
      "Filters are modular, and collapsable to prioritize full imagery on mobile.",
      "Card hover reveals secondary angle photo to reduce bounce rates.",
      "Prices are clean, omitting extra currency symbols or cents where redundant."
    ],
    keyElements: ["Breadcrumbs", "Sort Dropdown", "Filter Sidebar", "Responsive Product Grid", "Pagination"]
  },
  {
    id: "categories",
    title: "3. Categories Page",
    category: "Browse",
    description: "An editorial table of contents guiding users to specific departments and capsule releases.",
    layoutBlueprint: `
+--------------------------------------------------------+
| Navigation Bar                                         |
+--------------------------------------------------------+
| Editorial Header: "The Sartorial Taxonomy"             |
+--------------------------------------------------------+
|  +------------------------+  +----------------------+  |
|  | WOMENSWEAR             |  | MENSWEAR             |  |
|  | [Explore Coats]        |  | [Explore Suits]      |  |
|  | [Explore Knitwear]     |  | [Explore Cashmere]   |  |
|  +------------------------+  +----------------------+  |
|  +------------------------+  +----------------------+  |
|  | ACCESSORIES            |  | ATELIER CAPSULES     |  |
|  | [Explore Leather]      |  | [Explore Pre-Fall]   |  |
|  +------------------------+  +----------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Large interactive image panels that respond elegantly to mouse position.",
      "Clean lists of subcategories directly below each block for direct navigation."
    ],
    keyElements: ["Large Split-Panels", "Subcategory Hover Menus", "Collection Banners"]
  },
  {
    id: "search",
    title: "4. Search Page / Drawer",
    category: "Utility",
    description: "High-speed modal and results layout targeting intent-driven buyers.",
    layoutBlueprint: `
+--------------------------------------------------------+
| Search bar: [ Type designer, material, style... ]  (X) |
+--------------------------------------------------------+
| POPULAR SEARCHES:      | RECENT VIEWS:                 |
| - Silk Slip Dress      | - Trench Coat                 |
| - Cashmere Wrap        | - Leather Boot                |
| - Tailored Trouser     | - Gold Link Ring              |
+--------------------------------------------------------+
| INSTANT RESULTS (Grid of matching cards matching query)|
+--------------------------------------------------------+
`,
    uxRationale: [
      "Predictive search results pop up instantly to avoid full page load frustration.",
      "Displays popular and recent queries for friction-free recall."
    ],
    keyElements: ["Auto-focus Search Field", "Recent Search Badges", "Instant Image Results", "Clear Search Trigger"]
  },
  {
    id: "product_details",
    title: "5. Product Details",
    category: "Shop",
    description: "A split-screen layout combining immersive visual gallery with high-hierarchy functional selectors.",
    layoutBlueprint: `
+--------------------------------------------------------+
| Navigation Bar                                         |
+--------------------------------------------------------+
| [ BREADCRUMB: Shop > Womenswear > Coats ]              |
+--------------------------------------------------------+
| [ GALLERY PANEL ]      | [ SPECIFICATIONS PANEL ]      |
|                        | Brand Name                    |
| +--------------------+ | DOUBLE-BREASTED TRENCH COAT   |
| |                    | | $1,250                      |
| |                    | |                             |
| |   High-Res Image   | | SIZES:                      |
| |                    | | [ XS ] [ S ] [ M* ] [ L ]   |
| |                    | |                             |
| |                    | | COLORS:                     |
| +--------------------+ | (Sand) (Charcoal) (Olive)     |
| [Thumb1] [Thumb2]      |                               |
|                        | [ ADD TO CART ]  [ WISHLIST ] |
|                        |                               |
|                        | [ + Materials & Transparency ]|
|                        | [ + Shipping & Return Policy ]|
+--------------------------------------------------------+
`,
    uxRationale: [
      "Sticky product information panel on desktop while the user scrolls through tall editorial shots.",
      "Size selections highlight standard, low stock, or out of stock with elegant state shifts.",
      "Detailed transparency accordion highlights source materials (e.g. 100% Organic Loro Piana Wool)."
    ],
    keyElements: ["Sticky Product Details Column", "Multi-Image Editorial Grid", "Interactive Size Selection", "Material Specs Accordions"]
  },
  {
    id: "wishlist",
    title: "6. Wishlist Page",
    category: "User Utility",
    description: "A curated space where users save objects of interest for future assembly.",
    layoutBlueprint: `
+--------------------------------------------------------+
| Navigation Bar                                         |
+--------------------------------------------------------+
| Title: YOUR ARCHIVE (3 Items)                          |
+--------------------------------------------------------+
| +----------------------------------------------------+ |
| | [Img] Cashmere Vest | $490 | [ Add to Cart ] | (X) | |
| +----------------------------------------------------+ |
| | [Img] Silk Scarf    | $180 | [ Add to Cart ] | (X) | |
| +----------------------------------------------------+ |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Direct action buttons to move items to cart without having to visit details page.",
      "Simple delete trigger to maintain a tidy and curated wishlist archive."
    ],
    keyElements: ["Wishlist Table/Grid", "Move-to-Cart Controls", "Share Wishlist Link"]
  },
  {
    id: "cart",
    title: "7. Cart Drawer / Page",
    category: "Checkout Utility",
    description: "A secondary sliding interaction representing the waiting room of the transaction.",
    layoutBlueprint: `
+------------------------------------+
| YOUR CART (2)                  (X) |
+------------------------------------+
| +--------------------------------+ |
| | [Img] Silk Trench   Size: S    | |
| |       $1,250        [ - 1 + ]  | |
| +--------------------------------+ |
| Subtotal: $1,250                   |
| Shipping: Complimentary            |
| Taxes calculated at checkout       |
+------------------------------------+
| [ PROCEED TO SECURE CHECKOUT ]     |
| [ Or Continue Shopping ]           |
+------------------------------------+
`,
    uxRationale: [
      "Side drawer slides over screen to keep context intact.",
      "Clear indicators of complimentary perks (e.g. complimentary global express shipping) to reduce cart abandonment.",
      "Instant quantity adjustment triggers immediate price recalculation."
    ],
    keyElements: ["Sliding Panel Container", "Item Row with sizing tags", "Complimentary shipping counter", "Action button"]
  },
  {
    id: "checkout",
    title: "8. Checkout Page",
    category: "Transaction",
    description: "A distraction-free, zero-clutter single page interface optimized for high checkout ratios.",
    layoutBlueprint: `
+--------------------------------------------------------+
| [ LuxeCart Logo ]                   [ Secure Connection ]|
+--------------------------------------------------------+
|  SHIPPING DETAILS       | YOUR ORDER SUMMARY           |
|  - Email Address        | +--------------------------+ |
|  - Full Name            | | Silk Trench  S   $1,250  | |
|  - Delivery Address     | | Subtotal         $1,250  | |
|                         | | Shipping          Compl. | |
|  SHIPPING METHOD        | | Tax                 $125 | |
|  ( ) Express  Compl.    | | Total            $1,375  | |
|                         | +--------------------------+ |
|  [ Continue to Payment ]|                              |
+--------------------------------------------------------+
`,
    uxRationale: [
      "All persistent header nav links, footer columns, and promo triggers are entirely hidden to keep focus pure.",
      "Responsive checkout columns adapt cleanly to tablet/mobile stacking."
    ],
    keyElements: ["Distraction-free Header", "Multi-Step Shipping Form", "Order Summary Column", "Express Checkout Shortcut Buttons"]
  },
  {
    id: "payment",
    title: "9. Payment Page",
    category: "Transaction",
    description: "Secure, elegant inputs supporting premium payment gateways.",
    layoutBlueprint: `
+--------------------------------------------------------+
| SHIPPING: Elena Rostova, 12 Mercer St, NY (Edit)       |
+--------------------------------------------------------+
|  PAYMENT METHOD                                        |
|  (•) Credit Card       ( ) Apple Pay / Google Pay      |
|  +--------------------------------------------------+  |
|  | Card Number: [ 4111 2222 3333 4444 ]             |  |
|  | Exp Date: [ 12/28 ]   Security Code: [ *** ]     |  |
|  +--------------------------------------------------+  |
|                                                        |
|  [ PLACE SECURE ORDER ($1,375) ]                       |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Clear edit toggles for previous shipping steps so the buyer never has to press browser back buttons.",
      "Inputs are clearly structured with spacing matching card layouts."
    ],
    keyElements: ["Previous steps breadcrumbs", "Payment option tabs", "CVV/Exp secure formatted inputs"]
  },
  {
    id: "order_success",
    title: "10. Order Success",
    category: "Transaction",
    description: "The emotional peak of the transaction. Confirms security, order summary, and next-steps delivery expectations.",
    layoutBlueprint: `
+--------------------------------------------------------+
|                     [ CHECKMARK ICON ]                 |
|                Thank you for your order.               |
|                     Order #LX-94021                    |
|                                                        |
|  A confirmation email has been sent to elena@ux.com    |
|  Est. Delivery: July 15, 2026                          |
|                                                        |
|  [ Track Your Shipment ]   [ Continue Browsing ]       |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Immediate visual celebration (delicate minimalist fade-in checkmark).",
      "Clear delivery estimates reduce post-purchase customer anxiety."
    ],
    keyElements: ["Success Icon", "Order confirmation metadata", "Dynamic delivery estimator", "Tracking shortcuts"]
  },
  {
    id: "login",
    title: "11. Login Page",
    category: "Authentication",
    description: "Sleek credentials input framing the brand's aesthetic upon entry.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  [ LuxeCart Logo ]                                     |
|  Welcome back.                                         |
|  Email:    [ elena@ux.com ]                            |
|  Password: [ ************* ]   [ Forgot Password? ]    |
|                                                        |
|  [ SIGN IN ]                                           |
|  Don't have an account? [ Create Account ]             |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Inline password recovery linkages.",
      "Large, touch-friendly primary action buttons."
    ],
    keyElements: ["Email/Password fields", "Forgot Password link", "Signup link", "Brand quote background on desktop"]
  },
  {
    id: "signup",
    title: "12. Signup Page",
    category: "Authentication",
    description: "Sleek registration form that collects essential details without overwhelming.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Create Your Atelier Account.                          |
|  Name:     [ Elena Rostova ]                           |
|  Email:    [ elena@ux.com ]                            |
|  Password: [ ************* ] (Must be at least 8 chars)|
|  [x] Subscribe to capsule announcements and news.      |
|                                                        |
|  [ REGISTRATION ]                                      |
+--------------------------------------------------------+
`,
    uxRationale: [
      "Sizing requirement rules shown cleanly without alarming tooltips.",
      "Optional marketing checkbox is pre-selected but highly transparent."
    ],
    keyElements: ["Multi-field form", "Inline validators", "Opt-in checks"]
  },
  {
    id: "forgot_password",
    title: "13. Forgot Password",
    category: "Authentication",
    description: "Friction-free password recovery with inline secure instructions.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Reset Password.                                       |
|  Enter your email below. We'll send a secure link.     |
|  Email: [ elena@ux.com ]                               |
|                                                        |
|  [ SEND RECOVERY LINK ]                                |
|  [ Return to Login ]                                   |
+--------------------------------------------------------+
`,
    uxRationale: ["Simple, clear layout focused on a single action to prevent anxiety."],
    keyElements: ["Recovery input", "Submit button", "Back-to-login shortcut"]
  },
  {
    id: "profile",
    title: "14. Profile Dashboard",
    category: "User Space",
    description: "An elegant home base for the buyer's account details, order history, and preferences.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Welcome, Elena Rostova                                |
|  Atelier Member since 2024                             |
|  +--------------------+  +--------------------------+  |
|  | ACTIVE ORDERS (1)  |  | PROFILE ARCHIVE          |  |
|  | Trench Coat        |  | Edit Account Details     |  |
|  | Est: July 15, 2026 |  | Manage Addresses (2)     |  |
|  | [ Track Package ]  |  | VIP Rewards Status: Gold |  |
|  +--------------------+  +--------------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: ["Dashboard layout prioritizes active pending events over static administrative menus."],
    keyElements: ["Profile header card", "Pending orders status list", "Quick links matrix"]
  },
  {
    id: "settings",
    title: "15. Settings",
    category: "User Space",
    description: "Sleek forms for editing email preferences, addresses, payment cards, and security credentials.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Account Settings                                      |
|  [ General ]  [ Security ]  [ Notifications ]  [ Atelier ] |
|  +--------------------------------------------------+  |
|  | [x] Email notifications for custom capsule drops|  |
|  | [x] Direct catalog postal seasonal print books   |  |
|  | [ ] SMS immediate tracking and shipping alerts   |  |
|  +--------------------------------------------------+  |
|  [ Save Preferences ]                                  |
+--------------------------------------------------------+
`,
    uxRationale: ["Tabbed configuration columns to prevent tall, fat scrolling forms."],
    keyElements: ["Setting section tabs", "Notification toggle checklist", "Save confirmation toast hook"]
  },
  {
    id: "orders",
    title: "16. Orders History",
    category: "User Space",
    description: "An archive of previous transactions, letting users easily re-order or access invoices.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Your Order Archive                                    |
|  +--------------------------------------------------+  |
|  | Order #LX-94021 - July 12, 2026 - Delivered       |  |
|  | 1x Double-Breasted Trench Coat - $1,250           |  |
|  | [ View Invoice ] [ Order Again ] [ Return ]      |  |
|  +--------------------------------------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: ["Direct linkage to invoices and immediate repeat purchase vectors."],
    keyElements: ["Delivered status indicators", "Collapsible line items details", "Support & Return links"]
  },
  {
    id: "tracking",
    title: "17. Order Tracking",
    category: "User Space",
    description: "A highly visual progress monitor reflecting fulfillment and courier stages.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Fulfillment Tracker: Order #LX-94021                  |
|  Carrier: DHL Express   | Tracking No: DHL-984021      |
|  +--------------------------------------------------+  |
|  | [•] Order Confirmed                  July 12 16:05|  |
|  | [•] Handed to DHL Premium Courier    July 13 09:00|  |
|  | [ ] Out for Delivery                 July 15      |  |
|  +--------------------------------------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: ["Clean vertical stepper tracking milestones with times and locations."],
    keyElements: ["Vertical progress stepper", "Courier tracking numbers", "Real-time delivery countdown"]
  },
  {
    id: "support",
    title: "18. Support Center",
    category: "Knowledge",
    description: "A self-service archive answering questions about sizing, delivery, and ethics.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  How can we assist your Atelier experience?            |
|  [ Search help topics... ]                             |
|  +--------------------------------------------------+  |
|  | [ + Sizing Matrix & Fitting Advice ]             |  |
|  | [ + Returns, Exchanges, and Sizing Reassurance ] |  |
|  | [ + Bespoke Alteration Complimentary Offerings ] |  |
|  +--------------------------------------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: ["Collapsible accordion items keep reading focused and clean."],
    keyElements: ["Search support field", "Accordion faq lists", "Contact escalation card"]
  },
  {
    id: "contact",
    title: "19. Contact Page",
    category: "Knowledge",
    description: "Direct avenues of high-touch concierge support, including digital mail, calls, and chat.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Connect with LuxeCart Concierge                       |
|  +------------------------+  +----------------------+  |
|  | DIRECT CALL            |  | DIGITAL MAIL         |  |
|  | +1 (800) 555-LUXE      |  | concierge@luxecart.co|  |
|  | Mon-Fri 9AM-8PM EST    |  | Responds within 1hr  |  |
|  +------------------------+  +----------------------+  |
|  Submit inquiries directly:                            |
|  [ Type your letter here... ]                          |
|  [ Send Inquiries ]                                    |
+--------------------------------------------------------+
`,
    uxRationale: ["High visibility of direct telephone linkages, highly expected in luxury sectors."],
    keyElements: ["Direct hotlines, digital mail info cards, simple rich-text entry fields"]
  },
  {
    id: "about",
    title: "20. About Page",
    category: "Marketing",
    description: "The brand manifesto. Shares the history, material ethics, and production ateliers.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  Manifesto: The Pursuit of Material Permanence         |
|  [ IMAGE: SUSTAINABLE ATELIER WEAVING ]                |
|  Our ateliers in Biella, Italy produce fabrics that    |
|  resist shifts in trends, built to be passed on.       |
+--------------------------------------------------------+
`,
    uxRationale: ["Large display typography, focusing on ethical sourcing and sartorial heritage."],
    keyElements: ["Brand manifesto block", "Atelier photo sections", "Material metrics breakdown"]
  },
  {
    id: "blog",
    title: "21. Blog / Editorial",
    category: "Marketing",
    description: "High-fashion journal covering styling guides, designer interviews, and material deep-dives.",
    layoutBlueprint: `
+--------------------------------------------------------+
|  THE ATELIER JOURNAL                                   |
|  +--------------------------------------------------+  |
|  | [Img] THE ANATOMY OF COMPLIMENTARY SUITING       |  |
|  | Read our guide to selecting the wool density for  |  |
|  | seasonal transitional wardrobes.                 |  |
|  | [ Read Article ]                                 |  |
|  +--------------------------------------------------+  |
+--------------------------------------------------------+
`,
    uxRationale: ["Magazine editorial feel, focusing on content value over products selling push."],
    keyElements: ["Editorial posts grids", "Category filtering labels", "Readability column focus"]
  }
];

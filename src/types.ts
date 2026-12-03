/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: string;
  image: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: { name: string; class: string; hex: string }[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface Persona {
  name: string;
  role: string;
  age: number;
  location: string;
  income: string;
  archetype: string;
  avatar: string;
  bio: string;
  goals: string[];
  painPoints: string[];
  behaviors: string[];
  quote: string;
}

export interface SWOTItem {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface Competitor {
  name: string;
  positioning: string;
  strengths: string[];
  weaknesses: string[];
  marketShare: string;
}

export interface CustomerJourneyStep {
  stage: string;
  userActions: string[];
  touchpoints: string[];
  thoughts: string[];
  emotions: 'high' | 'medium' | 'low';
  painPoints: string[];
  opportunities: string[];
}

export interface WireframeScreen {
  id: string;
  title: string;
  category: string;
  description: string;
  layoutBlueprint: string;
  uxRationale: string[];
  keyElements: string[];
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { WardrobeItem } from './types';

// Default wardrobe items hosted for easy access.
// Switched to jsdelivr CDN to resolve CORS issues with raw.githubusercontent.com
export const defaultWardrobe: WardrobeItem[] = [
  {
    id: 'gemini-sweat',
    name: 'Gemini Sweat',
    url: 'https://cdn.jsdelivr.net/gh/ammaarreshi/app-images@main/gemini-sweat-2.png',
    category: 'top',
  },
  {
    id: 'gemini-tee',
    name: 'Gemini Tee',
    url: 'https://cdn.jsdelivr.net/gh/ammaarreshi/app-images@main/Gemini-tee.png',
    category: 'top',
  },
  {
    id: 'beanie-hat',
    name: 'Beanie Hat',
    url: 'https://cdn.jsdelivr.net/gh/ammaarreshi/app-images@main/beanie.png',
    category: 'hat',
  },
  {
    id: 'aviator-sunglasses',
    name: 'Aviator Sunglasses',
    url: 'https://cdn.jsdelivr.net/gh/ammaarreshi/app-images@main/sunglasses.png',
    category: 'sunglasses',
  },
  {
    id: 'tote-bag',
    name: 'Tote Bag',
    url: 'https://cdn.jsdelivr.net/gh/ammaarreshi/app-images@main/bag.png',
    category: 'bag',
  }
];

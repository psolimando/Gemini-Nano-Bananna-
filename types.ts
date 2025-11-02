/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export type ItemCategory = 'top' | 'hat' | 'sunglasses' | 'bag';

export interface WardrobeItem {
  id: string;
  name: string;
  url: string;
  category: ItemCategory;
}

export interface OutfitLayer {
  garment: WardrobeItem | null; // null represents the base model layer
  poseImages: Record<string, string>; // Maps pose instruction to image URL
}

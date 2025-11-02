/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { OutfitLayer } from '../types';
import { Trash2Icon, SaveIcon } from './icons';
import { AnimatePresence, motion } from 'framer-motion';

interface OutfitStackProps {
  outfitHistory: OutfitLayer[];
  onRemoveLastGarment: () => void;
  onSaveOutfit: () => void;
  saveMessage: string | null;
}

const OutfitStack: React.FC<OutfitStackProps> = ({ outfitHistory, onRemoveLastGarment, onSaveOutfit, saveMessage }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between border-b border-gray-400/50 pb-2 mb-3">
        <h2 className="text-xl font-serif tracking-wider text-gray-800">Outfit Stack</h2>
        <button
          onClick={onSaveOutfit}
          className="flex items-center text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors p-1 rounded-md hover:bg-gray-200/60 disabled:opacity-50"
          aria-label="Save current outfit"
          disabled={!!saveMessage}
        >
          <SaveIcon className="w-4 h-4 mr-1.5" />
          Save
        </button>
      </div>
      <AnimatePresence>
        {saveMessage && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-green-600 text-sm font-semibold mb-2 text-center bg-green-50 p-2 rounded-md border border-green-200"
            >
              {saveMessage}
            </motion.p>
        )}
      </AnimatePresence>
      <div className="space-y-2">
        {outfitHistory.map((layer, index) => (
          <div
            key={layer.garment?.id || 'base'}
            className="flex items-center justify-between bg-white/50 p-2 rounded-lg animate-fade-in border border-gray-200/80"
          >
            <div className="flex items-center overflow-hidden">
                <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 mr-3 text-xs font-bold text-gray-600 bg-gray-200 rounded-full">
                  {index + 1}
                </span>
                {layer.garment && (
                    <img src={layer.garment.url} alt={layer.garment.name} className="flex-shrink-0 w-12 h-12 object-cover rounded-md mr-3" />
                )}
                <div className="flex flex-col items-start overflow-hidden">
                    <span className="font-semibold text-gray-800 truncate" title={layer.garment?.name}>
                    {layer.garment ? layer.garment.name : 'Base Model'}
                    </span>
                    {layer.garment?.category && (
                        <span className="text-xs text-gray-500 capitalize -mt-1">{layer.garment.category}</span>
                    )}
                </div>
            </div>
            {index > 0 && index === outfitHistory.length - 1 && (
               <button
                onClick={onRemoveLastGarment}
                className="flex-shrink-0 text-gray-500 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
                aria-label={`Remove ${layer.garment?.name}`}
              >
                <Trash2Icon className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
        {outfitHistory.length === 1 && (
            <p className="text-center text-sm text-gray-500 pt-4">Your stacked items will appear here. Select an item from the wardrobe below.</p>
        )}
      </div>
    </div>
  );
};

export default OutfitStack;
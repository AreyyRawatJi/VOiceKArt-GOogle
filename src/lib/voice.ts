/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GROCERY_CATALOG, UNITS } from "../catalog";

export interface ParsedItem {
  item: string;
  quantity: number;
  unit: string;
  originalText: string;
  catalogId?: string;
  price?: number;
}

export class VoiceAssistant {
  private recognition: any;
  private isListening: boolean = false;

  constructor() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.lang = 'en-IN'; // Default to Indian English
      this.recognition.interimResults = false;
    }
  }

  startListening(onResult: (text: string) => void, onError: (err: any) => void) {
    if (!this.recognition) {
      onError("Speech recognition not supported in this browser.");
      return;
    }

    this.recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };

    this.recognition.onerror = (event: any) => {
      onError(event.error);
    };

    this.recognition.start();
    this.isListening = true;
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  parseTranscript(text: string): ParsedItem | null {
    const lowercase = text.toLowerCase();
    
    // Pattern: [quantity] [unit] [item]
    // Example: "2 kilo atta", "1 litre milk", "5 potato"
    
    const words = lowercase.split(' ');
    let quantity = 1;
    let unit = "pc";
    let itemQuery = "";

    // Try to find quantity
    const firstWordAsNum = parseInt(words[0]);
    if (!isNaN(firstWordAsNum)) {
      quantity = firstWordAsNum;
      words.shift();
    }

    // Try to find unit
    if (words.length > 0) {
      const potentialUnit = words[0];
      if (UNITS.includes(potentialUnit) || potentialUnit === "kilo" || potentialUnit === "kilograms") {
        unit = potentialUnit === "kilo" ? "kg" : potentialUnit;
        words.shift();
      }
    }

    // Remaining words are the item name
    itemQuery = words.join(' ').trim();

    if (!itemQuery) return null;

    // Fuzzy match against catalog
    const found = GROCERY_CATALOG.find(product => {
      return product.name.toLowerCase().includes(itemQuery) || 
             product.aliases.some(alias => itemQuery.includes(alias.toLowerCase()));
    });

    if (found) {
      return {
        item: found.name,
        quantity,
        unit: unit === "pc" && found.unit !== "pc" ? found.unit : unit,
        originalText: text,
        catalogId: found.id,
        price: found.price
      };
    }

    return {
      item: itemQuery,
      quantity,
      unit,
      originalText: text
    };
  }

  speak(text: string) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  }
}

export const voiceAssistant = new VoiceAssistant();

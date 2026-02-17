
import { KeyMapDictionary, LayoutName, KeyMapping } from './types';

// --- BIJAY BAYANNO LAYOUT ---
const BIJAY_MAP: KeyMapDictionary = {
  '`': { code: 'Backquote', char: '`', shiftChar: '~' },
  '1': { code: 'Digit1', char: '১', shiftChar: '!' },
  '2': { code: 'Digit2', char: '২', shiftChar: '@' },
  '3': { code: 'Digit3', char: '৩', shiftChar: '#' },
  '4': { code: 'Digit4', char: '৪', shiftChar: '৳' },
  '5': { code: 'Digit5', char: '৫', shiftChar: '%' },
  '6': { code: 'Digit6', char: '৬', shiftChar: '^' },
  '7': { code: 'Digit7', char: '৭', shiftChar: '&' },
  '8': { code: 'Digit8', char: '৮', shiftChar: '*' },
  '9': { code: 'Digit9', char: '৯', shiftChar: '(' },
  '0': { code: 'Digit0', char: '০', shiftChar: ')' },
  '-': { code: 'Minus', char: '-', shiftChar: '_' },
  '=': { code: 'Equal', char: '=', shiftChar: '+' },
  
  'q': { code: 'KeyQ', char: 'ং', shiftChar: 'ঙ' },
  'w': { code: 'KeyW', char: 'য', shiftChar: 'য়' },
  'e': { code: 'KeyE', char: 'ড', shiftChar: 'ঢ' },
  'r': { code: 'KeyR', char: 'প', shiftChar: 'ফ' },
  't': { code: 'KeyT', char: 'ট', shiftChar: 'ঠ' },
  'y': { code: 'KeyY', char: 'চ', shiftChar: 'ছ' },
  'u': { code: 'KeyU', char: 'জ', shiftChar: 'ঝ' },
  'i': { code: 'KeyI', char: 'হ', shiftChar: 'ঞ' },
  'o': { code: 'KeyO', char: 'গ', shiftChar: 'ঘ' },
  'p': { code: 'KeyP', char: 'ড়', shiftChar: 'ঢ়' },
  '[': { code: 'BracketLeft', char: '[', shiftChar: '{' },
  ']': { code: 'BracketRight', char: ']', shiftChar: '}' },
  '\\': { code: 'Backslash', char: 'ৎ', shiftChar: 'ঃ' },

  'a': { code: 'KeyA', char: 'ৃ', shiftChar: 'র্' },
  's': { code: 'KeyS', char: 'ু', shiftChar: 'ূ' },
  'd': { code: 'KeyD', char: 'ি', shiftChar: 'ী' },
  'f': { code: 'KeyF', char: 'া', shiftChar: 'অ' },
  'g': { code: 'KeyG', char: '্', shiftChar: '।' },
  'h': { code: 'KeyH', char: 'ব', shiftChar: 'ভ' },
  'j': { code: 'KeyJ', char: 'ক', shiftChar: 'খ' },
  'k': { code: 'KeyK', char: 'ত', shiftChar: 'থ' },
  'l': { code: 'KeyL', char: 'দ', shiftChar: 'ধ' },
  ';': { code: 'Semicolon', char: ';', shiftChar: ':' }, 
  "'": { code: 'Quote', char: "'", shiftChar: '"' },

  'z': { code: 'KeyZ', char: '্র', shiftChar: 'ঁ' },
  'x': { code: 'KeyX', char: 'ও', shiftChar: 'ঔ' },
  'c': { code: 'KeyC', char: 'ে', shiftChar: 'ৈ' },
  'v': { code: 'KeyV', char: 'র', shiftChar: 'ল' },
  'b': { code: 'KeyB', char: 'ন', shiftChar: 'ণ' },
  'n': { code: 'KeyN', char: 'স', shiftChar: 'ষ' },
  'm': { code: 'KeyM', char: 'ম', shiftChar: 'শ' },
  ',': { code: 'Comma', char: ',', shiftChar: '<' },
  '.': { code: 'Period', char: '.', shiftChar: '>' },
  '/': { code: 'Slash', char: '/', shiftChar: '?' },
};

// --- PROBHAT LAYOUT ---
const PROBHAT_MAP: KeyMapDictionary = {
  '`': { code: 'Backquote', char: '`', shiftChar: '~' },
  '1': { code: 'Digit1', char: '১', shiftChar: '!' },
  '2': { code: 'Digit2', char: '২', shiftChar: '@' },
  '3': { code: 'Digit3', char: '৩', shiftChar: '#' },
  '4': { code: 'Digit4', char: '৪', shiftChar: '$' },
  '5': { code: 'Digit5', char: '৫', shiftChar: '%' },
  '6': { code: 'Digit6', char: '৬', shiftChar: '^' },
  '7': { code: 'Digit7', char: '৭', shiftChar: '&' },
  '8': { code: 'Digit8', char: '৮', shiftChar: '*' },
  '9': { code: 'Digit9', char: '৯', shiftChar: '(' },
  '0': { code: 'Digit0', char: '০', shiftChar: ')' },
  '-': { code: 'Minus', char: '-', shiftChar: '_' },
  '=': { code: 'Equal', char: '=', shiftChar: '+' },

  'q': { code: 'KeyQ', char: 'দ', shiftChar: 'ধ' },
  'w': { code: 'KeyW', char: 'ূ', shiftChar: 'ঊ' },
  'e': { code: 'KeyE', char: 'ী', shiftChar: 'ঈ' },
  'r': { code: 'KeyR', char: 'র', shiftChar: 'ড়' },
  't': { code: 'KeyT', char: 'ট', shiftChar: 'ঠ' },
  'y': { code: 'KeyY', char: 'এ', shiftChar: 'ঐ' },
  'u': { code: 'KeyU', char: 'ু', shiftChar: 'উ' },
  'i': { code: 'KeyI', char: 'ি', shiftChar: 'ই' },
  'o': { code: 'KeyO', char: 'ও', shiftChar: 'ঔ' },
  'p': { code: 'KeyP', char: 'প', shiftChar: 'ফ' },
  '[': { code: 'BracketLeft', char: '{', shiftChar: '[' },
  ']': { code: 'BracketRight', char: '}', shiftChar: ']' },
  '\\': { code: 'Backslash', char: '|', shiftChar: '\\' },

  'a': { code: 'KeyA', char: 'া', shiftChar: 'অ' },
  's': { code: 'KeyS', char: 'স', shiftChar: 'ষ' },
  'd': { code: 'KeyD', char: 'ড', shiftChar: 'ঢ' },
  'f': { code: 'KeyF', char: 'ত', shiftChar: 'থ' },
  'g': { code: 'KeyG', char: 'গ', shiftChar: 'ঘ' },
  'h': { code: 'KeyH', char: 'হ', shiftChar: 'ঃ' },
  'j': { code: 'KeyJ', char: 'জ', shiftChar: 'ঝ' },
  'k': { code: 'KeyK', char: 'ক', shiftChar: 'খ' },
  'l': { code: 'KeyL', char: 'ল', shiftChar: 'ং' },
  ';': { code: 'Semicolon', char: ';', shiftChar: ':' },
  "'": { code: 'Quote', char: "'", shiftChar: '"' },

  'z': { code: 'KeyZ', char: 'য়', shiftChar: 'য' },
  'x': { code: 'KeyX', char: 'শ', shiftChar: 'ঢ়' },
  'c': { code: 'KeyC', char: 'চ', shiftChar: 'ছ' },
  'v': { code: 'KeyV', char: 'আ', shiftChar: 'আ' },
  'b': { code: 'KeyB', char: 'ব', shiftChar: 'ভ' },
  'n': { code: 'KeyN', char: 'ন', shiftChar: 'ণ' },
  'm': { code: 'KeyM', char: 'ম', shiftChar: 'ঁ' },
  ',': { code: 'Comma', char: ',', shiftChar: '<' },
  '.': { code: 'Period', char: '.', shiftChar: '>' },
  '/': { code: 'Slash', char: '্', shiftChar: '?' },
};

// --- NATIONAL (JATIYA) LAYOUT ---
const NATIONAL_MAP: KeyMapDictionary = {
  ...BIJAY_MAP,
  'z': { code: 'KeyZ', char: '্র', shiftChar: 'ঁ' }, 
  '\\': { code: 'Backslash', char: 'ঃ', shiftChar: 'ঃ' },
};

export const LAYOUT_MAPS: Record<LayoutName, KeyMapDictionary> = {
  bijay: BIJAY_MAP,
  probhat: PROBHAT_MAP,
  national: NATIONAL_MAP
};

export const KEYBOARD_ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

// --- BIJAY COMPOSITION RULES ---
// These define how multiple keystrokes combine to form a single target character
export const BIJAY_COMPOSITION_RULES: Record<string, { prefix: string, suffix: string }> = {
    'ো': { prefix: 'ে', suffix: 'া' },
    'ৌ': { prefix: 'ে', suffix: 'ঔ' },
    'আ': { prefix: '্', suffix: 'া' },
    'ই': { prefix: '্', suffix: 'ি' },
    'ঈ': { prefix: '্', suffix: 'ী' },
    'উ': { prefix: '্', suffix: 'ু' },
    'ঊ': { prefix: '্', suffix: 'ূ' },
    'ঋ': { prefix: '্', suffix: 'ৃ' },
    'এ': { prefix: '্', suffix: 'ে' },
    'ঐ': { prefix: '্', suffix: 'ৈ' },
};

export const INITIAL_TEXT = "আমাদের দেশের নাম বাংলাদেশ।";

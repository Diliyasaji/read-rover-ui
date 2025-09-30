// setupTests.ts

import '@testing-library/jest-dom';  // Adds custom jest matchers like toBeInTheDocument

import { TextEncoder, TextDecoder } from 'util';

// Assign TextEncoder/TextDecoder to globalThis to fix "TextEncoder is not defined" in Jest environment
(globalThis as any).TextEncoder = TextEncoder;
(globalThis as any).TextDecoder = TextDecoder;

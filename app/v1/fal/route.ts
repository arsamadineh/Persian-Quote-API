import { createNextHandler } from 'tigh/adapters/next';
import { engine } from '@/lib/core-engine';
export const GET = createNextHandler(engine);
export const HEAD = createNextHandler(engine);
export const OPTIONS = createNextHandler(engine);

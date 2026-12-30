// One ESM boundary for modules used by both the initial page and lazy panels.
// Keep live bindings (especially the storage fallback) and avoid a separate
// network request for each combination of consumers on a cold start.
export * from './dialogs.js';
export * from './board-layout.js';
export * from './cards.js';
export * from './workspace-data.js';
export * from './events.js';
export * from './storage.js';
export * from './local-icon.js';
export {default as catalog} from './catalog.json';
export {default as compactLogos} from './compact-logos.json';

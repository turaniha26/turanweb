// Type declarations: tells TypeScript which VITE_* environment variables exist and their allowed values.
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DATA_MODE: 'static' | 'api';
  readonly VITE_API_URL: string;
  readonly VITE_ENABLE_PANEL: 'true' | 'false';
}
declare const __BUILD_TIME__: number;

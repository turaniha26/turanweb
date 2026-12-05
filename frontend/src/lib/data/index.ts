import { apiAdapter } from './api';
import { staticAdapter } from './static';
import type { DataSource } from './types';

export const data: DataSource = import.meta.env.VITE_DATA_MODE === 'api' ? apiAdapter : staticAdapter;
export type { DataSource };

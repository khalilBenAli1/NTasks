import React from 'react';
import { createRoot } from 'react-dom/client';
import Routes from './routes';

const el = document.getElementById('root')!;
createRoot(el).render(<Routes />);

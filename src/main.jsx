import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
// Self-hosted fonts (no external requests)
// Brand typography (REST guidelines): Switzer primary, Space Mono for little headings
import '@carrot-kpi/switzer-font/400.css';
import '@carrot-kpi/switzer-font/500.css';
import '@carrot-kpi/switzer-font/600.css';
import '@fontsource/space-mono/400.css';
import './styles.css';
import './pages.css';

createRoot(document.getElementById('root')).render(<App />);

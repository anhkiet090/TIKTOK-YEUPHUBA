import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { UngDung } from './UngDung';
import './giaoDien.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UngDung />
  </StrictMode>
);

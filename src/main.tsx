import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Floors from './pages/Floors';

import '@/theme-dark-red.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/map/:idx' element={<Floors/>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

import React from 'react';
import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard';
import './hero-lanyard.css';

const host = document.getElementById('lanyard-root');
if (host) {
  createRoot(host).render(
    <Lanyard
      frontImage="./assets/jecsen-photo.png"
      backImage="./assets/card-back.svg"
      strapImage="./assets/strap.svg"
      cardColor="#141c20"
      finish="matte"
      size={0.51}
      strapLength={0.36}
      strapWidth={0.7}
      metal="silver"
      damping={0.7}
      breeze={0.12}
      intro={false}
    />
  );
}

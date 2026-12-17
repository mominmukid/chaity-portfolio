import React from 'react';
import { FourPointStar } from './Icons';
import { marqueeItems } from '../data/portfolioData';

export default function MarqueeTicker() {
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-wrapper" aria-label="Core Brand Management Capabilities">
      <div className="marquee-track">
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="marquee-item">
            <span>{item}</span>
            <FourPointStar size={14} color="#F9A818" />
          </div>
        ))}
      </div>
    </div>
  );
}

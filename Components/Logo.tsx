import React from 'react';
import Image from 'next/image';
import logoSrc from '../Assets/inscape-logo.png';

const Logo: React.FC<{ variant?: 'default' | 'white' }> = ({ variant = 'default' }) => {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <Image
        src={logoSrc}
        alt="Inscape Builders & Developers"
        width={200}
        height={80}
        className="object-contain h-14 w-auto transition-all duration-300 hover:scale-105 drop-shadow-sm"
        style={{
          filter: variant === 'white' ? 'brightness(0) invert(1)' : 'none',
        }}
        priority
      />
    </div>
  );
};

export default Logo;

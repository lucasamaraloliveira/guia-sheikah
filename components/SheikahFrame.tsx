
import React from 'react';

interface Props {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export const SheikahFrame: React.FC<Props> = ({ children, title, className = "" }) => {
  return (
    <div className={`relative border-2 border-[#00d4ff] bg-[#0c131d]/90 p-4 rounded-lg sheikah-glow ${className}`}>
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00d4ff] -mt-[2px] -ml-[2px]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00d4ff] -mt-[2px] -mr-[2px]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00d4ff] -mb-[2px] -ml-[2px]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00d4ff] -mb-[2px] -mr-[2px]" />
      
      {title && (
        <div className="mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-[#00d4ff] rotate-45" />
          <h2 className="text-[#00d4ff] font-bold tracking-widest text-sm uppercase">{title}</h2>
          <div className="flex-grow h-[1px] bg-[#00d4ff]/30" />
        </div>
      )}
      
      {children}
    </div>
  );
};

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  // Professional Aesthetic: Sharp corners, solid colors, refined typography
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-none tracking-[0.15em] uppercase text-[10px] md:text-xs font-sans relative overflow-hidden group";
  
  const variants = {
    // Primary: Deep Rose bg, Light Pink text
    primary: "bg-[#881337] text-[#FFF0F5] hover:bg-[#9F1239] border border-[#881337] hover:border-[#9F1239]",
    // Secondary: Light Pink bg, Deep Rose text
    secondary: "bg-[#FFF0F5] text-[#881337] hover:bg-[#FFE4E6] border border-[#FECDD3] hover:border-[#FDA4AF]",
    // Outline: Transparent with white/light border (for over images)
    outline: "border border-[#FFF0F5] text-[#FFF0F5] hover:bg-[#FFF0F5] hover:text-[#881337]",
    ghost: "text-[#881337] hover:text-[#BE123C] bg-transparent",
  };

  const sizes = {
    sm: "h-9 px-6",
    md: "h-12 px-10",
    lg: "h-14 px-14",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
};
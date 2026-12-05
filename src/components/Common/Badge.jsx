import React from 'react';

export function Badge({ children, variant = 'default', size = 'md', className = '' }) {
  const base = "inline-flex items-center font-medium rounded-full";
  
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm"
  };

  const variantClasses = {
    default: "bg-charcoal-100 text-charcoal-700",
    forest: "bg-forest-100 text-forest-900 border border-forest-200",
    mint: "bg-mint-100 text-forest-900 font-semibold border border-mint-300",
    coral: "bg-coral-50 text-coral-600 border border-coral-100",
    warning: "bg-amber-50 text-amber-800 border border-amber-200",
    budget: "bg-amber-100 text-amber-900 font-bold border border-amber-300"
  };

  return (
    <span className={`${base} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.default} ${className}`}>
      {children}
    </span>
  );
}

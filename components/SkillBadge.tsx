
import React from 'react';

interface SkillBadgeProps {
  skill: string;
  variant?: 'primary' | 'secondary';
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ skill, variant = 'primary' }) => {
  const baseClasses = "text-xs font-semibold px-3 py-1 rounded-full";
  const variantClasses = {
    primary: "bg-accent/20 text-accent",
    secondary: "bg-secondary border border-border text-text-secondary",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]}`}>
      {skill}
    </span>
  );
};

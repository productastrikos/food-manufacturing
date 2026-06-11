import { ReactNode } from 'react';

interface ReusableCardProps {
  title?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function ReusableCard({
  title,
  children,
  onClick,
  className = '',
}: ReusableCardProps) {
  const baseClasses =
    'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 transition-all';
  const clickableClasses = onClick ? 'cursor-pointer hover:border-blue-500/40 hover:shadow-2xl hover:scale-[1.02]' : '';

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      className={`${baseClasses} ${clickableClasses} ${className} text-left w-full`}
      onClick={onClick}
    >
      {title && (
        <h3 className="text-xl font-semibold text-blue-400 mb-4">{title}</h3>
      )}
      {children}
    </Component>
  );
}

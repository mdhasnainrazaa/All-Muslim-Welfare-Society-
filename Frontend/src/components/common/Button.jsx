import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  type = 'button',
  target,
  rel,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07694F] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-2 gap-1.5 rounded-[10px]",
    md: "text-sm px-5 py-2.5 gap-2 rounded-xl",
    lg: "text-[15px] px-6 py-3 gap-2.5 rounded-xl min-h-[47px]"
  };

  const variantStyles = {
    primary:
      "bg-[#07694F] text-white hover:bg-[#054B39] shadow-[0_10px_25px_rgba(7,105,79,0.18)] hover:shadow-[0_14px_30px_rgba(5,75,57,0.24)] active:translate-y-px",
    pill:
      "rounded-full bg-gradient-to-br from-[#087B5D] to-[#056349] text-white hover:from-[#07694F] hover:to-[#044F3B] shadow-[0_8px_24px_rgba(8,123,93,0.22)] active:translate-y-px",
    secondary:
      "bg-white text-[#054B39] hover:bg-[#EEF8F2] border border-[#CFE0D5] hover:border-[#9EC6B1]",
    outline:
      "bg-white text-[#07694F] border border-[#CBE0D3] hover:bg-[#EEF8F2] hover:border-[#07694F]",
    gold:
      "bg-[#B08738] text-white hover:bg-[#96723D] shadow-[0_8px_20px_rgba(176,135,56,0.22)] active:translate-y-px",
    ghost:
      "bg-transparent text-[#14372C] hover:bg-[#EEF8F2] hover:text-[#07694F]",
    white:
      "bg-white text-[#064E3B] hover:bg-[#F0FDF4] shadow-[0_6px_20px_rgba(0,0,0,0.16)] active:translate-y-px",
    glass:
      "bg-white/10 text-white border border-white/35 backdrop-blur-sm hover:bg-white/20"
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const renderContent = () => (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className={`w-4 h-4 shrink-0 transition-transform ${props.iconClassName || ''}`} />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className={`w-4 h-4 shrink-0 transition-transform ${props.iconClassName || ''}`} />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick} {...props}>
        {renderContent()}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {renderContent()}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick} disabled={disabled} {...props}>
      {renderContent()}
    </button>
  );
};

export default Button;

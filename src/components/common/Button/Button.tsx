import React from 'react';
import './Button.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text' | 'icon';
  fullWidth?: boolean;
  icon?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  icon,
  className = '', 
  ...props 
}) => {
  const buttonClasses = [
    'button',
    `button--${variant}`,
    fullWidth ? 'button--full-width' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={buttonClasses} {...props}>
      {icon && (
        <img 
          src={`/icons/${icon}.svg`} 
          alt="Icon" 
          className="button__icon" 
        />
      )}
      {children}
    </button>
  );
};

export default Button;

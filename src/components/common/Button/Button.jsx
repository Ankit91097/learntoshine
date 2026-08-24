import React from 'react';
import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  icon = null,
  onClick,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      {...rest}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default Button;

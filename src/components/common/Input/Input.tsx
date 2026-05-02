import React from 'react';
import './Input.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className={`input-field ${error ? 'input-field--error' : ''}`}>
      <label className="input-field__label">
        {label}
        <input className="input-field__input" {...props} />
      </label>
      {error && <div className="input-field__error-text">{error}</div>}
    </div>
  );
};

export default Input;

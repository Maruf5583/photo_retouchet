import React, { useState } from 'react';
import './Input.css';

const Input = ({
  label,
  type = 'text',
  placeholder,
  countryFlag = '🇧🇩',
  className = '',
  wrapperClassName = '',
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const isPhone = type === 'tel';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`input-group ${wrapperClassName}`}>
      {label && <label>{label}</label>}

      <div
        className={[
          'input-field',
          isPhone ? 'input-field--phone' : '',
          isPassword ? 'input-field--password' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {isPhone && (
          <div className="input-country-select">
            <span className="input-flag">{countryFlag}</span>
            <span className="input-dropdown-arrow">
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path
                  d="M1 1L5 5L9 1"
                  stroke="#4C515B"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        )}

        <input type={inputType} placeholder={placeholder} {...rest} />

        {isPassword && (
          <button
            type="button"
            className="input-eye-btn"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.5 5.2A10.4 10.4 0 0 1 12 5c5.5 0 9 5 9.9 7-0.4.9-1.3 2.5-2.8 4M6.6 6.6C4.4 8 2.9 10.1 2.1 12c0.7 1.6 2.7 5 5.4 6.5A10.6 10.6 0 0 0 12 19"
                  stroke="#4C515B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2.1 12S5.6 5 12 5s9.9 7 9.9 7-3.5 7-9.9 7-9.9-7-9.9-7Z"
                  stroke="#4C515B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" stroke="#4C515B" strokeWidth="1.6" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
// src/components/auth/LoginForm.tsx
import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { login } from '../../store/slices/authSlice';
import { toggleAuthModal } from '../../store/slices/uiSlice';
import Button from '../common/Button/Button';
import './LoginForm.scss';

interface LoginFormProps {
  onRegisterClick: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onRegisterClick }) => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    form: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [authError, setAuthError] = useState(false); // Флаг для ошибки авторизации

  useEffect(() => {
    if (email) {
      setErrors(prev => ({ ...prev, email: '' }));
      setEmailError(false);
    }
    if (password) {
      setErrors(prev => ({ ...prev, password: '' }));
      setPasswordError(false);
    }
    if (email || password) {
      setAuthError(false); // Сбрасываем флаг ошибки авторизации при изменении полей
      setErrors(prev => ({ ...prev, form: '' }));
    }
  }, [email, password]);

  const validate = () => {
    const newErrors = {
      email: '',
      password: '',
      form: ''
    };
    let isValid = true;

    if (!email) {
      newErrors.email = 'Введите электронную почту';
      setEmailError(true);
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Введите корректную электронную почту';
      setEmailError(true);
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Введите пароль';
      setPasswordError(true);
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const resultAction = await dispatch(login({ email, password }));

      // Проверяем результат выполнения action
      if (login.fulfilled.match(resultAction)) {
        // Успешная авторизация
        dispatch(toggleAuthModal());
      } else if (login.rejected.match(resultAction)) {
        // Обработка ошибки авторизации
        const errorPayload = resultAction.payload as { statusCode?: number; message: string } | undefined;
        const statusCode = errorPayload?.statusCode;

        // Устанавливаем флаг ошибки авторизации для подсветки обоих полей
        setAuthError(true);
        setEmailError(true);
        setPasswordError(true);

        if (statusCode === 404) {
          setErrors(prev => ({
            ...prev,
            form: 'Пользователь с такой электронной почтой не найден'
          }));
        } else if (statusCode === 401) {
          setErrors(prev => ({
            ...prev,
            form: 'Неверный пароль'
          }));
        } else if (statusCode === 400) {
          setErrors(prev => ({
            ...prev,
            form: 'Неверный e-mail или пароль'
          }));
        } else {
          setErrors(prev => ({
            ...prev,
            form: errorPayload?.message || 'Ошибка при входе. Пожалуйста, попробуйте снова.'
          }));
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      // Устанавливаем флаг ошибки авторизации для подсветки обоих полей
      setAuthError(true);
      setEmailError(true);
      setPasswordError(true);
      setErrors(prev => ({
        ...prev,
        form: 'Произошла ошибка при попытке входа'
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} onClick={handleFormClick}>
      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${emailError || authError ? 'error' : ''}`}
            type="email"
            placeholder="Электронная почта"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            disabled={isSubmitting}
          />
        </div>
        {errors.email && <div className="input-field__error-text">{errors.email}</div>}
      </div>

      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${passwordError || authError ? 'error' : ''}`}
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="password"
            disabled={isSubmitting}
          />
        </div>
        {errors.password && <div className="input-field__error-text">{errors.password}</div>}
      </div>

      {errors.form && (
        <div className="login-form__error">{errors.form}</div>
      )}

      <Button 
        type="submit" 
        variant="primary" 
        fullWidth
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Вход...' : 'Войти'}
      </Button>

      <Button 
        type="button" 
        variant="text" 
        onClick={onRegisterClick}
        disabled={isSubmitting}
      >
        Регистрация
      </Button>
    </form>
  );
};

export default LoginForm;
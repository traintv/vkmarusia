import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { register } from '../../store/slices/authSlice';
import Button from '../common/Button/Button';
import './RegisterForm.scss';

interface RegisterFormProps {
  onLoginClick: () => void;
  onSuccess: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onLoginClick, onSuccess }) => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    surname: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({
    email: '',
    name: '',
    surname: '',
    password: '',
    confirmPassword: '',
    form: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({
    email: false,
    name: false,
    surname: false,
    password: false,
    confirmPassword: false
  });

  useEffect(() => {
    const field = Object.keys(formData).find(key =>
      formData[key as keyof typeof formData] !== '' &&
      errors[key as keyof typeof errors] !== ''
    );

    if (field) {
      setErrors(prev => ({ ...prev, [field]: '' }));
      setFieldErrors(prev => ({ ...prev, [field]: false }));
    }

    if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Пароли не совпадают' }));
      setFieldErrors(prev => ({ ...prev, confirmPassword: true }));
    } else if (formData.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: '' }));
      setFieldErrors(prev => ({ ...prev, confirmPassword: false }));
    }
  }, [formData, errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {
      email: '',
      name: '',
      surname: '',
      password: '',
      confirmPassword: '',
      form: ''
    };

    const newFieldErrors = {
      email: false,
      name: false,
      surname: false,
      password: false,
      confirmPassword: false
    };

    let isValid = true;

    if (!formData.email) {
      newErrors.email = 'Введите электронную почту';
      newFieldErrors.email = true;
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректную электронную почту';
      newFieldErrors.email = true;
      isValid = false;
    }

    if (!formData.name) {
      newErrors.name = 'Введите имя';
      newFieldErrors.name = true;
      isValid = false;
    }

    if (!formData.surname) {
      newErrors.surname = 'Введите фамилию';
      newFieldErrors.surname = true;
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Введите пароль';
      newFieldErrors.password = true;
      isValid = false;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Повторите пароль';
      newFieldErrors.confirmPassword = true;
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
      newFieldErrors.confirmPassword = true;
      isValid = false;
    }

    setErrors(newErrors);
    setFieldErrors(newFieldErrors);

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const resultAction = await dispatch(register({
        email: formData.email,
        name: formData.name,
        surname: formData.surname,
        password: formData.password
      }));

      // Проверяем результат выполнения action
      if (register.fulfilled.match(resultAction)) {
        // Успешная регистрация - показываем экран успешной регистрации
        onSuccess();
      } else if (register.rejected.match(resultAction)) {
        // Обработка ошибки регистрации
        const errorPayload = resultAction.payload as { 
          statusCode?: number; 
          message?: string 
        } | undefined;

        // Проверяем сообщение ошибки на наличие информации о существующем email
        const errorMessage = errorPayload?.message?.toLowerCase() || '';
        if (errorMessage.includes('email already exists') ||
            errorMessage.includes('already registered') ||
            errorMessage.includes('already exists') ||
            errorPayload?.statusCode === 409) {
          setErrors(prev => ({
            ...prev,
            email: 'Этот email уже зарегистрирован',
            form: 'Пользователь с такой почтой уже существует'
          }));
          setFieldErrors(prev => ({
            ...prev,
            email: true
          }));
        } else {
          setErrors(prev => ({
            ...prev,
            form: errorPayload?.message || 'Ошибка при регистрации. Пожалуйста, попробуйте снова.'
          }));
        }
      }
    } catch (error: unknown) {
      console.error('Registration error:', error);

      const err = error as {
        response?: {
          data?: {
            message?: string;
          };
          status?: number;
        }
        message?: string;
      };

      // Проверяем сообщение ошибки на наличие информации о существующем email
      const responseMessage = err.response?.data?.message?.toLowerCase() || '';
      const errorMessage = err.message?.toLowerCase() || '';

      if (responseMessage.includes('email already exists') ||
          responseMessage.includes('already registered') ||
          errorMessage.includes('email already exists') ||
          err.response?.status === 409) {
        setErrors(prev => ({
          ...prev,
          email: 'Этот email уже зарегистрирован',
          form: 'Пользователь с такой почтой уже существует'
        }));
        setFieldErrors(prev => ({
          ...prev,
          email: true
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          form: err.response?.data?.message || err.message || 'Ошибка при регистрации. Пожалуйста, попробуйте снова.'
        }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <form className="register-form" onSubmit={handleSubmit} onClick={handleFormClick}>
      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${fieldErrors.email ? 'error' : ''}`}
            type="email"
            name="email"
            placeholder="Электронная почта"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        {errors.email && <div className="input-field__error-text">{errors.email}</div>}
      </div>

      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${fieldErrors.name ? 'error' : ''}`}
            type="text"
            name="name"
            placeholder="Имя"
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        {errors.name && <div className="input-field__error-text">{errors.name}</div>}
      </div>

      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${fieldErrors.surname ? 'error' : ''}`}
            type="text"
            name="surname"
            placeholder="Фамилия"
            value={formData.surname}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        {errors.surname && <div className="input-field__error-text">{errors.surname}</div>}
      </div>

      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${fieldErrors.password ? 'error' : ''}`}
            type="password"
            name="password"
            placeholder="Пароль"
            value={formData.password}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        {errors.password && <div className="input-field__error-text">{errors.password}</div>}
      </div>

      <div className="input-field">
        <div className="input-field__wrapper">
          <input
            className={`input-field__input ${fieldErrors.confirmPassword ? 'error' : ''}`}
            type="password"
            name="confirmPassword"
            placeholder="Повторить пароль"
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        {errors.confirmPassword && <div className="input-field__error-text">{errors.confirmPassword}</div>}
      </div>

      {errors.form && (
        <div className="register-form__error">{errors.form}</div>
      )}

      <Button 
        type="submit" 
        variant="primary" 
        fullWidth
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Создание аккаунта...' : 'Создать аккаунт'}
      </Button>

      <Button 
        type="button" 
        variant="text" 
        onClick={onLoginClick}
        disabled={isSubmitting}
      >
        У меня есть пароль
      </Button>
    </form>
  );
};

export default RegisterForm;
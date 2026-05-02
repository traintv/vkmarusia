import React from 'react';
import Button from '../common/Button/Button';
import './SuccessRegistration.scss';

interface SuccessRegistrationProps {
  onLoginClick: () => void;
}

const SuccessRegistration: React.FC<SuccessRegistrationProps> = ({ onLoginClick }) => {
  return (
    <div className="success-registration">
      <h3 className="success-registration__title">Регистрация завершена</h3>
      <p className="success-registration__text">
        Используйте вашу электронную почту для входа
      </p>
      <Button 
        variant="primary" 
        onClick={onLoginClick}
        fullWidth
      >
        Войти
      </Button>
    </div>
  );
};

export default SuccessRegistration;

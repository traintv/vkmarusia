import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleAuthModal } from '../../store/slices/uiSlice';
import { type RootState } from '../../store';
import Modal from '../common/Modal/Modal';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import SuccessRegistration from './SuccessRegistration';
import './AuthModal.scss';

// Вместо enum можно использовать константы, если есть конфликт с настройками TypeScript
const AUTH_MODAL_STATE = {
  LOGIN: 'LOGIN',
  REGISTER: 'REGISTER',
  SUCCESS: 'SUCCESS'
} as const;

type AuthModalStateType = typeof AUTH_MODAL_STATE[keyof typeof AUTH_MODAL_STATE];

const AuthModal: React.FC = () => {
  const dispatch = useDispatch();
  const { isAuthModalOpen } = useSelector((state: RootState) => state.ui);
  const [modalState, setModalState] = useState<AuthModalStateType>(AUTH_MODAL_STATE.LOGIN);
  
  const handleClose = () => {
    dispatch(toggleAuthModal());
    // Сбрасываем на форму входа при закрытии
    setTimeout(() => setModalState(AUTH_MODAL_STATE.LOGIN), 300);
  };

  const handleShowRegister = () => {
    setModalState(AUTH_MODAL_STATE.REGISTER);
  };

  const handleShowLogin = () => {
    setModalState(AUTH_MODAL_STATE.LOGIN);
  };

  const handleRegistrationSuccess = () => {
    setModalState(AUTH_MODAL_STATE.SUCCESS);
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  }

  return (
    <Modal 
      isOpen={isAuthModalOpen} 
      onClose={handleClose}
      className="auth-modal"
    >
      <div className="auth-modal__content" onClick={handleModalClick}>
      <div className="auth-modal__logo">
        <img src="/logoModal.svg" alt="Маруся" />
      </div>

      {modalState === AUTH_MODAL_STATE.LOGIN && (
        <LoginForm onRegisterClick={handleShowRegister} />
      )}

      {modalState === AUTH_MODAL_STATE.REGISTER && (
        <RegisterForm 
          onLoginClick={handleShowLogin} 
          onSuccess={handleRegistrationSuccess} 
        />
      )}

      {modalState === AUTH_MODAL_STATE.SUCCESS && (
        <SuccessRegistration onLoginClick={handleShowLogin} />
      )}
      </div>
    </Modal>
  );
};

export default AuthModal;

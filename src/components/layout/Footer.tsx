import React from 'react';
import useMediaQuery from '../../hooks/useMediaQuery';
import './Footer.scss';

const Footer: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <footer className={`footer ${isMobile ? 'footer--mobile' : ''}`}>
      <div className="footer__social-links">
        <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="footer__social-link">
          <img src="/icons/vk.svg" alt="VK" />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer__social-link">
          <img src="/icons/youtube.svg" alt="YouTube" />
        </a>
        <a href="https://ok.ru" target="_blank" rel="noopener noreferrer" className="footer__social-link">
          <img src="/icons/ok.svg" alt="Одноклассники" />
        </a>
        <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="footer__social-link">
          <img src="/icons/telegram.svg" alt="Telegram" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;

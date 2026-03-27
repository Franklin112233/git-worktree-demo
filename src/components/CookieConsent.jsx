import { useState, useEffect } from 'react';
import './CookieConsent.css';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('cookieConsent');
    if (!hasConsented) {
      // Delay slightly for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <h4>🍪 我們重視您的隱私</h4>
        <p>本網站使用 Cookie 以提升您的瀏覽體驗與提供個人化內容。繼續使用即表示您同意我們的 Cookie 政策。</p>
      </div>
      <div className="cookie-actions">
        <button className="btn btn--outline-white btn--sm" onClick={handleDecline} style={{ color: 'var(--color-text-secondary)' }}>
          拒絕
        </button>
        <button className="btn btn--primary btn--sm" onClick={handleAccept}>
          接受
        </button>
      </div>
    </div>
  );
}

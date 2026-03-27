import { useState } from 'react';
import { faqData } from '../data/faq';

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
      <button
        id={`${item.id}-btn`}
        className="faq__question"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${item.id}-answer`}
      >
        <span className="faq__question-text">{item.question}</span>
        <span className="faq__icon" aria-hidden="true">
          <svg
            className="faq__chevron"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div
        id={`${item.id}-answer`}
        className="faq__answer"
        role="region"
        aria-labelledby={`${item.id}-btn`}
      >
        <p className="faq__answer-text">{item.answer}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-header">
          <span className="section-header__badge">常見問題</span>
          <h2 className="section-header__title" id="faq-title">
            你想知道的，我們都有答案
          </h2>
          <p className="section-header__desc">
            找不到答案？歡迎隨時聯繫我們的支援團隊，我們將在 2 小時內回覆您。
          </p>
        </div>

        <div className="faq__list" role="list">
          {faqData.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>

        <div className="faq__footer">
          <p className="faq__footer-text">
            還有其他問題嗎？
          </p>
          <a href="#contact" className="btn btn--outline btn--sm">
            聯繫我們的支援團隊 →
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQ;

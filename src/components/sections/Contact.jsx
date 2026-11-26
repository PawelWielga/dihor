import { useTranslation } from 'react-i18next';
import Prompt from '../ui/Prompt.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import TerminalWindow from '../ui/TerminalWindow.jsx';
import { socialLinks } from '../../config/socialLinks.js';

function Contact() {
  const { t } = useTranslation();
  const labelWidth = Math.max(...socialLinks.map((link) => link.label.length));

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader id="contact-title" index="04" title={t('contact.sectionTitle')} />
        <div className="contact-grid">
          <div>
            <p className="contact-title">
              {t('contact.title')} <span className="accent">{t('contact.titleAccent')}</span>
            </p>
            <p className="contact-lead">{t('contact.lead')}</p>
          </div>

          <TerminalWindow title={t('contact.terminalTitle')} className="contact-links">
            <span className="term-line">
              <Prompt />
              <span className="term-cmd">{t('contact.cmd')}</span>
            </span>
            <div className="term-gap" aria-hidden="true" />
            <ul>
              {socialLinks.map((link) => (
                <li key={link.id} className="term-line">
                  <span className="term-key">
                    {link.label.toLowerCase().padEnd(labelWidth, ' ')}
                  </span>
                  <span className="term-muted" aria-hidden="true">
                    {'  →  '}
                  </span>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                  >
                    {link.display}
                  </a>
                </li>
              ))}
            </ul>
            <div className="term-gap" aria-hidden="true" />
            <span className="term-line term-ok">✓ {socialLinks.length} channels available</span>
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
}

export default Contact;

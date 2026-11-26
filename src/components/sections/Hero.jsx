import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';
import Prompt from '../ui/Prompt.jsx';
import TerminalWindow from '../ui/TerminalWindow.jsx';
import { getExperienceYears } from '../../config/experience.js';
import { socialLinks } from '../../config/socialLinks.js';

const TYPE_SPEED = 0.045; // s na znak
const START_DELAY = 0.4;
const OUTPUT_GAP = 0.18;
const STEP_GAP = 0.35;

const EXPERIENCE_DIRS = ['zortrax/', 'mbank/', 'apn-promise/', 'homelab/'];

/**
 * Wylicza opóźnienia animacji dla kolejnych kroków terminala.
 * Cała treść jest w DOM od początku (dobre dla SEO i czytników ekranu),
 * animacja to wyłącznie CSS i jest wyłączana przy prefers-reduced-motion.
 */
function buildTimeline(steps) {
  let time = START_DELAY;
  return steps.map((step) => {
    const chars = step.cmd.length;
    const duration = Math.max(0.3, chars * TYPE_SPEED);
    const cmdDelay = time;
    const outDelay = cmdDelay + duration + OUTPUT_GAP;
    time = outDelay + STEP_GAP;
    return { ...step, chars, duration, cmdDelay, outDelay };
  });
}

function Hero() {
  const { t } = useTranslation();
  const years = getExperienceYears();

  const steps = buildTimeline([
    { id: 'whoami', cmd: 'whoami', out: [<span key="o">{t('hero.whoamiOut')}</span>] },
    {
      id: 'profile',
      cmd: t('hero.profileCmd'),
      out: [
        <span key="a">{t('hero.profileOut1', { count: years })}</span>,
        <span key="b" className="term-muted">
          {t('hero.profileOut2')}
        </span>,
      ],
    },
    {
      id: 'ls',
      cmd: t('hero.lsCmd'),
      out: [
        <span key="dirs" className="term-dir">
          {EXPERIENCE_DIRS.join('  ')}
        </span>,
      ],
    },
    {
      id: 'status',
      cmd: t('hero.statusCmd'),
      out: [
        <span key="s" className="term-ok">
          {t('hero.statusOut')}
        </span>,
      ],
    },
  ]);
  const endDelay = steps.at(-1).outDelay + STEP_GAP;

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            {t('hero.badge')}
          </p>
          <h1 id="hero-title" className="hero-title">
            Paweł
            <br />
            Wielga
            <span className="accent" aria-hidden="true">
              _
            </span>
          </h1>
          <p className="hero-role">
            <span className="comment" aria-hidden="true">
              {'// '}
            </span>
            {t('hero.role')}
          </p>
          <p className="hero-lead">{t('hero.lead', { years })}</p>

          <div className="hero-actions">
            <Link to="/#projects" className="btn btn-primary">
              <Icon name="terminal" size={16} />
              {t('hero.ctaProjects')}
            </Link>
            <Link to="/#contact" className="btn btn-ghost">
              {t('hero.ctaContact')}
            </Link>
            <div className="hero-socials">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="icon-link"
                  aria-label={link.label}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  <Icon name={link.icon} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <TerminalWindow
          title={t('hero.terminalTitle')}
          className="hero-terminal"
          bodyClassName="typing"
        >
          {steps.map((step) => (
            <div key={step.id}>
              <span className="term-line t-step" style={{ '--d': `${step.cmdDelay}s` }}>
                <Prompt />
                <span
                  className="term-cmd t-type"
                  style={{
                    '--d': `${step.cmdDelay}s`,
                    '--chars': step.chars,
                    '--dur': `${step.duration}s`,
                  }}
                >
                  {step.cmd}
                </span>
              </span>
              {step.out.map((line, index) => (
                <span
                  key={index}
                  className="term-line term-out t-fade"
                  style={{ '--d': `${step.outDelay + index * 0.08}s` }}
                >
                  {line}
                </span>
              ))}
              <div className="term-gap" aria-hidden="true" />
            </div>
          ))}
          <span className="term-line t-step" style={{ '--d': `${endDelay}s` }} aria-hidden="true">
            <Prompt />
            <span className="cursor-block" />
          </span>
        </TerminalWindow>
      </div>
    </section>
  );
}

export default Hero;

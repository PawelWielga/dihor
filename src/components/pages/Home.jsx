import { useTranslation } from 'react-i18next';
import Seo from '../Seo.jsx';
import About from '../sections/About.jsx';
import BlogPreview from '../sections/BlogPreview.jsx';
import Contact from '../sections/Contact.jsx';
import Hero from '../sections/Hero.jsx';
import Projects from '../sections/Projects.jsx';
import { getExperienceYears } from '../../config/experience.js';
import { AUTHOR_NAME, AUTHOR_ROLE, GITHUB_URL, LINKEDIN_URL, SITE_URL } from '../../config/site.js';

function Home() {
  const { t } = useTranslation();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: SITE_URL,
      jobTitle: AUTHOR_ROLE,
      sameAs: [GITHUB_URL, LINKEDIN_URL],
    },
  ];

  return (
    <>
      <Seo
        description={t('home.seoDescription', { years: getExperienceYears() })}
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <About />
      <Projects />
      <BlogPreview />
      <Contact />
    </>
  );
}

export default Home;

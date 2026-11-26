import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { AUTHOR_NAME, AUTHOR_ROLE, DEFAULT_OG_IMAGE, SITE_URL } from '../config/site.js';

// Podgląd z gałęzi dev (/dev/) nie powinien trafiać do wyszukiwarek.
const IS_PREVIEW_BUILD = import.meta.env.BASE_URL !== '/';

/**
 * Jedyne miejsce ustawiania meta tagów. Renderowany wyłącznie przez komponenty
 * stron (Home, Blog, BlogPost, ProjectDetails, NotFound) - nigdy przez sekcje.
 */
function Seo({
  title,
  description,
  path = '/',
  type = 'website',
  image,
  imageAlt,
  noIndex = false,
  jsonLd,
}) {
  const { i18n } = useTranslation();
  const lang = String(i18n.resolvedLanguage || i18n.language || 'pl').slice(0, 2);
  const fullTitle = title ? `${title} | ${AUTHOR_NAME}` : `${AUTHOR_NAME} | ${AUTHOR_ROLE}`;
  const url = `${SITE_URL}${path}`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  const robots = noIndex || IS_PREVIEW_BUILD ? 'noindex, nofollow' : 'index, follow';
  const jsonLdList = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <html lang={lang} />
      <title>{fullTitle}</title>
      {description ? <meta name="description" content={description} /> : null}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description ? <meta property="og:description" content={description} /> : null}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={imageAlt || fullTitle} />
      <meta property="og:locale" content={lang === 'en' ? 'en_US' : 'pl_PL'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description ? <meta name="twitter:description" content={description} /> : null}
      <meta name="twitter:image" content={ogImage} />
      {jsonLdList.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
}

export default Seo;

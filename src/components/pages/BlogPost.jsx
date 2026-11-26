import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getReadingMinutes } from '../blog/readingTime.js';
import PostList from '../blog/PostList.jsx';
import MarkdownRenderer from '../MarkdownRenderer.jsx';
import Seo from '../Seo.jsx';
import Breadcrumb from '../ui/Breadcrumb.jsx';
import Icon from '../ui/Icon.jsx';
import { blogPostMap, blogPosts } from '../../content/index.js';
import { AUTHOR_NAME, SITE_URL } from '../../config/site.js';
import NotFound from './NotFound.jsx';

const RELATED_COUNT = 3;

function toAbsoluteUrl(path) {
  if (!path) {
    return undefined;
  }
  return /^https?:\/\//i.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

function BlogPost() {
  const { id } = useParams();
  const { t } = useTranslation();
  const post = blogPostMap[id];

  if (!post || !post.visible) {
    return <NotFound />;
  }

  const path = `/blog/${post.id}`;
  const image = toAbsoluteUrl(post.image);
  const minutes = getReadingMinutes(post.contentMarkdown);
  const related = blogPosts
    .filter((entry) => entry.visible && entry.id !== post.id)
    .slice(0, RELATED_COUNT);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    inLanguage: 'pl',
    author: { '@type': 'Person', name: AUTHOR_NAME, url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
    image: image ? [image] : undefined,
    datePublished: post.dateISO || post.date,
    keywords: post.tags?.join(', '),
  };

  return (
    <article className="page" lang="pl">
      <Seo
        title={post.title}
        description={post.excerpt}
        path={path}
        type="article"
        image={image}
        imageAlt={post.title}
        jsonLd={articleLd}
      />
      <div className="container--narrow">
        <Breadcrumb items={[{ label: 'blog', to: '/blog' }, { label: `${post.id}.md` }]} />

        <header>
          <h1 className="page-title">{post.title}</h1>
          <div className="page-meta">
            <time className="date" dateTime={post.dateISO || post.date}>
              {post.date}
            </time>
            <span>{t('blog.readingTime', { count: minutes })}</span>
            {post.tags?.length ? (
              <ul className="tag-list">
                {post.tags.map((tag) => (
                  <li key={tag} className="tag">
                    #{tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </header>

        {post.image ? (
          <figure className="page-cover">
            <img src={post.image} alt="" width="1200" height="600" decoding="async" />
          </figure>
        ) : null}

        <div className="page-divider" aria-hidden="true" />

        <MarkdownRenderer blocks={post.contentBlocks || []} />

        <div className="page-actions">
          <Link to="/blog" className="btn btn-ghost">
            <Icon name="arrowLeft" size={16} />
            {t('blog.back')}
          </Link>
        </div>

        {related.length > 0 ? (
          <aside className="related">
            <h2 className="related-title">{`// ${t('blog.latest')}`}</h2>
            <PostList posts={related} />
          </aside>
        ) : null}
      </div>
    </article>
  );
}

export default BlogPost;

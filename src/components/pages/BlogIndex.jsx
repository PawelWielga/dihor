import { useTranslation } from 'react-i18next';
import PostList from '../blog/PostList.jsx';
import Seo from '../Seo.jsx';
import Breadcrumb from '../ui/Breadcrumb.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { blogPosts } from '../../content/index.js';
import { SITE_URL } from '../../config/site.js';

function BlogIndex() {
  const { t } = useTranslation();
  const posts = blogPosts.filter((post) => post.visible);
  const description = t('blog.seoDescription');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog',
    description,
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blog/${post.id}`,
      datePublished: post.dateISO || post.date,
    })),
  };

  return (
    <section className="page">
      <Seo title="Blog" description={description} path="/blog" jsonLd={jsonLd} />
      <div className="container">
        <Breadcrumb items={[{ label: 'blog' }]} />
        <SectionHeader as="h1" title={t('blog.title')} comment={t('blog.comment')} />
        <p className="blog-note">{t('blog.note')}</p>
        {posts.length === 0 ? (
          <p className="projects-empty">{t('blog.empty')}</p>
        ) : (
          <PostList posts={posts} />
        )}
      </div>
    </section>
  );
}

export default BlogIndex;

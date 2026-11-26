import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PostList from '../blog/PostList.jsx';
import Icon from '../ui/Icon.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { blogPosts } from '../../content/index.js';

const PREVIEW_COUNT = 3;

function BlogPreview() {
  const { t } = useTranslation();
  const posts = blogPosts.filter((post) => post.visible);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section id="blog" className="section" aria-labelledby="blog-title">
      <div className="container">
        <SectionHeader
          id="blog-title"
          index="03"
          title={t('blog.title')}
          comment={t('blog.comment')}
        >
          <Link to="/blog" className="text-link">
            {t('blog.all')}
            <Icon name="arrowRight" size={16} />
          </Link>
        </SectionHeader>
        <PostList posts={posts.slice(0, PREVIEW_COUNT)} />
      </div>
    </section>
  );
}

export default BlogPreview;

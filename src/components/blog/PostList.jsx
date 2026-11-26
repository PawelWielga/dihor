import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const MAX_TAGS = 4;

function PostList({ posts }) {
  return (
    <div className="post-list">
      {posts.map((post) => (
        <Link key={post.id} to={`/blog/${post.id}`} className="post-row">
          <time className="post-date" dateTime={post.dateISO || post.date}>
            {post.date}
          </time>
          <div>
            <h3 className="post-title">{post.title}</h3>
            {post.excerpt ? <p className="post-excerpt">{post.excerpt}</p> : null}
            {post.tags?.length ? (
              <ul className="tag-list">
                {post.tags.slice(0, MAX_TAGS).map((tag) => (
                  <li key={tag} className="tag">
                    #{tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <Icon name="arrowRight" size={18} className="post-arrow" />
        </Link>
      ))}
    </div>
  );
}

export default PostList;

import { Fragment } from 'react';
import { Link } from 'react-router-dom';

// Ścieżka w stylu "~ / blog / wpis.md". Ostatni element to bieżąca strona.
function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">~</Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            <span className="sep" aria-hidden="true">
              /
            </span>
            {isLast || !item.to ? (
              <span className="current" aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;

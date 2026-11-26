function SectionHeader({ index, title, comment, children, as = 'h2', id }) {
  const Tag = as;
  return (
    <div className="section-header">
      <div>
        <Tag className="section-title" id={id}>
          {index ? <span className="index">{index}</span> : null}
          <span>
            <span className="hash" aria-hidden="true">
              #{' '}
            </span>
            {title}
          </span>
        </Tag>
        {comment ? <p className="section-comment">{comment}</p> : null}
      </div>
      {children}
    </div>
  );
}

export default SectionHeader;

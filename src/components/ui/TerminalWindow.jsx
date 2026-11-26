function TerminalWindow({ title, children, className = '', bodyClassName = '' }) {
  return (
    <div className={`window ${className}`.trim()}>
      <div className="window-bar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="window-title">{title}</div>
      </div>
      <div className={`window-body ${bodyClassName}`.trim()}>{children}</div>
    </div>
  );
}

export default TerminalWindow;

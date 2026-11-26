// Znak zachęty terminala: "~ $" (dekoracyjny, ukryty dla czytników ekranu).
function Prompt({ path = '~' }) {
  return (
    <span aria-hidden="true">
      <span className="term-path">{path}</span> <span className="term-prompt">$</span>{' '}
    </span>
  );
}

export default Prompt;

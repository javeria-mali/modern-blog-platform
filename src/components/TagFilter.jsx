
function TagFilter({ activeTag, setActiveTag }) {
  const tags = ['ALL', 'LIFESTYLE', 'CREATIVITY', 'TRAVEL'];

  return (
    <div className="tag-filters">
      {tags.map((tag) => (
        <button
          key={tag}
          className={activeTag === tag ? 'tag active' : 'tag'}
          onClick={() => setActiveTag(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

export default TagFilter;

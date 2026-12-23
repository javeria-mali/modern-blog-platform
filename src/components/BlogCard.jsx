
function BlogCard({ image, category, title, description, author, time, initials }) {
  return (
    <article className="blog-card">
      <div className="card-image">
        <img src={image} alt={title} />
        <span className="card-category">{category}</span>
      </div>

      <div className="card-content">
        <span className="reading-time">{time} min read</span>

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="card-author">
          <div className="small-avatar">{initials}</div>
          <span>{author}</span>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;

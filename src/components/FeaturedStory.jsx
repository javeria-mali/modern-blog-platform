
function FeaturedStory() {
  return (
    <section className="featured-story" id="home">
      <div className="featured-content">
        <span className="category">EDITOR'S PICK</span>

        <h2>
          The Beauty of
          <br />
          Slowing Down
        </h2>

        <p>
          In a world that never stops moving,
          discover the art of living slowly
          and finding beauty in everyday moments.
        </p>

        <div className="author-info">
          <div className="author-avatar">JM</div>
          <div>
            <h4>Javeria Malik</h4>
            <span>December 23 · 6 min read</span>
          </div>
        </div>

        <a href="#stories" className="read-btn">
          Read Full Story ↗
        </a>
      </div>

      <div className="featured-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
          alt="Minimal editorial lifestyle"
        />
      </div>
    </section>
  );
}

export default FeaturedStory;

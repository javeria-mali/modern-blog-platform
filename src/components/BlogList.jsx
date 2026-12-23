
import { useState } from 'react';
import BlogCard from './BlogCard';
import TagFilter from './TagFilter';

const articles = [
  {
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
    category: 'LIFESTYLE',
    title: 'Finding Inspiration in Everyday Life',
    description: 'Small moments can create the most meaningful memories.',
    author: 'Sarah Ahmed',
    time: 5,
    initials: 'SA',
  },
  {
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800',
    category: 'CREATIVITY',
    title: 'The Creative Space You Need',
    description: 'How your surroundings influence your creativity and focus.',
    author: 'Emily Rose',
    time: 7,
    initials: 'ER',
  },
  {
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
    category: 'TRAVEL',
    title: 'A Journey Beyond the Ordinary',
    description: 'Discover beautiful places and unforgettable experiences.',
    author: 'Daniel James',
    time: 4,
    initials: 'DJ',
  },
];

function BlogList() {
  const [activeTag, setActiveTag] = useState('ALL');

  const filteredArticles =
    activeTag === 'ALL'
      ? articles
      : articles.filter((article) => article.category === activeTag);

  return (
    <section className="blog-section" id="stories">
      <div className="section-heading">
        <div>
          <span className="section-label">OUR LATEST STORIES</span>
          <h2>Explore Articles</h2>
        </div>
        <span className="article-count">
          {filteredArticles.length} Articles
        </span>
      </div>

      <TagFilter
        activeTag={activeTag}
        setActiveTag={setActiveTag}
      />

      <div className="blog-grid">
        {filteredArticles.map((article) => (
          <BlogCard key={article.title} {...article} />
        ))}
      </div>
    </section>
  );
}

export default BlogList;

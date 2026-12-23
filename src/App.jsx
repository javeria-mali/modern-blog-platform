
import './App.css';
import Navbar from './components/Navbar';
import FeaturedStory from './components/FeaturedStory';
import BlogList from './components/BlogList';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />

      <header className="hero-heading">
        <span>THE ART OF GOOD READING</span>
        <h1>Stories worth<br />your time.</h1>
        <p>Ideas, perspectives and inspiration for curious minds.</p>
      </header>

      <FeaturedStory />
      <BlogList />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
  
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import api from '../../api/client';

const categories = ["Barchasi", "Qabul", "Tadbirlar", "Yutuqlar", "Yangiliklar", "E'lonlar"];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [newsData, setNewsData] = useState([]);
  const location = useLocation();

  useEffect(() => {
    api.get('/announcements').then(res => {
      setNewsData(res.data);
      setTimeout(() => {
        if (location.hash) {
          const id = location.hash.replace('#news-', '');
          const el = document.getElementById(`news-${id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('ring-2', 'ring-primary-600', 'ring-offset-4');
            setTimeout(() => el.classList.remove('ring-2', 'ring-primary-600', 'ring-offset-4'), 3000);
          }
        }
      }, 300);
    }).catch(err => console.error(err));
  }, [location.hash]);

  const filtered = activeCategory === "Barchasi"
    ? newsData
    : newsData.filter(n => n.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-primary-900">Bosh sahifa</Link>
        <ChevronRight size={14} />
        <span className="text-primary-900 font-medium">Yangiliklar</span>
      </nav>
      <h1 className="section-title text-3xl md:text-4xl mb-2">Yangiliklar va E'lonlar</h1>
      <p className="text-gray-500 mb-8">Texnikumimizdagi so'nggi xabarlar</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-primary-900 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(n => (
          <article id={`news-${n.id}`} key={n.id} className="card p-6 flex flex-col group transition-all duration-300">
            {n.imageUrl && (
              <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-gray-100">
                <img src={n.imageUrl} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            )}
            <div className="flex items-center justify-between mb-3">
              <span className="badge bg-primary-50 text-primary-900">{n.category || "E'lon"}</span>
              <time className="text-gray-400 text-xs">
                {new Date(n.publishedAt).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
            </div>
            <h2 className="font-bold text-gray-800 group-hover:text-primary-900 transition-colors mb-2 leading-snug">
              {n.title}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed flex-1 whitespace-pre-line">{n.body}</p>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">Bu kategoriyada yangiliklar topilmadi.</p>
        </div>
      )}
    </div>
  );
}

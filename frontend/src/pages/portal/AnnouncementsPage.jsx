import { useState, useEffect } from 'react';
import { Bell, AlertCircle, Info, CheckCircle, Plus, ImageIcon } from 'lucide-react';
import api from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export default function AnnouncementsPage() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states for Admin
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', body: '', category: 'Yangiliklar', imageUrl: '', isPublic: true
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchAnnouncements = () => {
    setLoading(true);
    api.get('/portal/announcements').then(res => {
      setAnnouncements(res.data);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/admin/announcements', formData);
      setFormData({ title: '', body: '', category: 'Yangiliklar', imageUrl: '', isPublic: true });
      setShowForm(false);
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
            <Bell size={24} className="text-primary-900" /> Yangiliklar va E'lonlar
          </h1>
          <p className="text-gray-500 text-sm">Ichki xabarlar va ochiq e'lonlar markazi</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button 
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Plus size={16} /> Yangi Qo'shish
          </button>
        )}
      </div>

      {showForm && user?.role === 'ADMIN' && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-800 mb-2">Yangi E'lon/Yangilik qo'shish</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sarlavha</label>
            <input 
              required type="text"
              className="input-field" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Matn</label>
            <textarea 
              required rows={4}
              className="input-field" 
              value={formData.body} 
              onChange={e => setFormData({...formData, body: e.target.value})} 
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rasm URL</label>
              <div className="relative">
                <input 
                  type="text" placeholder="https://..."
                  className="input-field pl-9" 
                  value={formData.imageUrl} 
                  onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                />
                <ImageIcon size={16} className="absolute left-3 top-3 text-gray-400" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategoriya</label>
              <select 
                className="input-field"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})} 
              >
                <option value="Yangiliklar">Yangiliklar</option>
                <option value="Tadbirlar">Tadbirlar</option>
                <option value="Qabul">Qabul</option>
                <option value="Yutuqlar">Yutuqlar</option>
                <option value="E'lonlar">E'lonlar</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input 
              type="checkbox" id="isPublic"
              checked={formData.isPublic}
              onChange={e => setFormData({...formData, isPublic: e.target.checked})}
            />
            <label htmlFor="isPublic" className="text-sm text-gray-700">Ommaviy ko'rsatish (Bosh sahifada ham chiqadi)</label>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" disabled={submitting} className="btn-primary min-w-[120px]">
              {submitting ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-10 text-gray-500">Yuklanmoqda...</div>
      ) : (
        <div className="space-y-4">
          {announcements.length === 0 ? (
            <div className="text-center py-10 text-gray-500 bg-white rounded-xl border">Hech qanday ma'lumot topilmadi.</div>
          ) : announcements.map(a => (
            <article key={a.id} className="card border p-5 md:p-6 bg-white overflow-hidden flex flex-col md:flex-row gap-5">
              {a.imageUrl && (
                <div className="w-full md:w-48 h-40 md:h-auto rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                  <img src={a.imageUrl} alt={a.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h2 className="font-semibold text-lg text-gray-800">{a.title}</h2>
                  <span className="badge text-xs bg-primary-100 text-primary-900 border border-primary-200">{a.category || "E'lon"}</span>
                  {!a.isPublic && <span className="badge text-xs bg-gray-100 text-gray-600">Faqat talabalarga</span>}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line flex-1">{a.body}</p>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-gray-400 text-xs">
                  <span>{new Date(a.publishedAt).toLocaleString('uz-UZ')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

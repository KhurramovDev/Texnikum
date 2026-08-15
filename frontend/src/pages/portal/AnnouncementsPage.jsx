import { useState, useEffect } from 'react';
import { Bell, AlertCircle, Info, CheckCircle, Plus, ImageIcon, X, Upload } from 'lucide-react';
import api, { uploadFile } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import Carousel from '../../components/Carousel';

export default function AnnouncementsPage() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states for Admin
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', body: '', category: 'Yangiliklar', imageUrl: '', isPublic: true
  });
  const [imageUrls, setImageUrls] = useState(['', '', '']);
  const [uploadingIdx, setUploadingIdx] = useState(null);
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

  const handleFileUpload = async (e, idx) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingIdx(idx);
    try {
      const uploadedUrl = await uploadFile(file);
      const newUrls = [...imageUrls];
      newUrls[idx] = uploadedUrl;
      setImageUrls(newUrls);
    } catch (err) {
      console.error(err);
      alert("Rasm yuklashda xatolik yuz berdi! Qayta urinib ko'ring.");
    } finally {
      setUploadingIdx(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.body.trim()) {
      alert("Sarlavha va matn kiritilishi shart!");
      return;
    }
    setSubmitting(true);
    try {
      const filteredUrls = imageUrls.map(url => url.trim()).filter(Boolean);
      const payload = { ...formData, imageUrl: filteredUrls.join(',') };
      await api.post('/admin/announcements', payload);
      setFormData({ title: '', body: '', category: 'Yangiliklar', imageUrl: '', isPublic: true });
      setImageUrls(['', '', '']);
      setShowForm(false);
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || err.message || "Xatolik yuz berdi";
      alert("Xatolik: " + msg);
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

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Rasmlar (Fayl yuklash yoki URL link, max 3 ta)</label>
            <div className="grid md:grid-cols-3 gap-4">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="relative flex flex-col gap-2">
                    <div className="relative flex-1">
                      <input 
                        type="text" 
                        placeholder={`Rasm ${idx + 1} URL yoki fayl...`}
                        className="input-field pl-9" 
                        value={url} 
                        onChange={e => {
                          const newUrls = [...imageUrls];
                          newUrls[idx] = e.target.value;
                          setImageUrls(newUrls);
                        }} 
                      />
                      <ImageIcon size={16} className="absolute left-3 top-3.5 text-gray-400" />
                    </div>
                    <div className="flex gap-2">
                      <label className="cursor-pointer flex-1 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl text-center flex items-center justify-center gap-1.5 transition-all">
                        <Upload size={14} />
                        <span>{uploadingIdx === idx ? 'Yuklanmoqda...' : 'Fayl tanlash'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={e => handleFileUpload(e, idx)}
                          disabled={uploadingIdx === idx}
                        />
                      </label>
                      {url && (
                        <button
                          type="button"
                          onClick={() => {
                            const newUrls = [...imageUrls];
                            newUrls[idx] = '';
                            setImageUrls(newUrls);
                          }}
                          className="p-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl transition-all"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                  {url && (
                    <div className="relative rounded-lg overflow-hidden border h-24 bg-gray-50">
                      <img src={url} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              ))}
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
              {(() => {
                const urls = a.imageUrl ? a.imageUrl.split(',').map(url => url.trim()).filter(Boolean) : [];
                if (urls.length > 1) {
                  return (
                    <div className="w-full md:w-48 h-40 md:h-48 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <Carousel images={urls} />
                    </div>
                  );
                } else if (urls.length === 1) {
                  return (
                    <div className="w-full md:w-48 h-40 md:h-48 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img src={urls[0]} alt={a.title} className="w-full h-full object-cover" />
                    </div>
                  );
                }
                return null;
              })()}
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

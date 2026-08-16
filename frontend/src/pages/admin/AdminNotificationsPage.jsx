import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  Bell, Send, Users, GraduationCap, CheckCircle2,
  AlertCircle, Link2, Search, RefreshCw, Smartphone, Clock, UserCheck
} from 'lucide-react';

export default function AdminNotificationsPage() {
  const [stats, setStats] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [linkedUsers, setLinkedUsers] = useState([]);
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [target, setTarget] = useState('ALL');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('subscribers'); // 'subscribers' | 'teachers'

  // Manual link form
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [manualChatId, setManualChatId] = useState('');
  const [linking, setLinking] = useState(false);
  const [linkMsg, setLinkMsg] = useState('');

  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const [statsRes, teachersRes, usersRes] = await Promise.all([
        api.get('/admin/notifications/stats'),
        api.get('/admin/notifications/teachers-link-status'),
        api.get('/admin/notifications/linked-users')
      ]);
      setStats(statsRes.data);
      setTeachers(teachersRes.data || []);
      setLinkedUsers(usersRes.data || []);
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  }

  async function broadcast() {
    if (!broadcastMsg.trim()) { setResult('⚠️ Xabar matnini kiriting.'); return; }
    setSending(true);
    setResult('');
    try {
      const { data } = await api.post('/admin/notifications/broadcast', {
        message: broadcastMsg,
        target,
      });
      setResult(`✅ ${data.sent ?? data.sentCount ?? 0} ta foydalanuvchiga xabar muvaffaqiyatli yetkazildi!`);
      setBroadcastMsg('');
      fetchData();
    } catch {
      setResult('❌ Xabar yuborishda xatolik yuz berdi.');
    } finally {
      setSending(false);
    }
  }

  async function handleManualLink(e) {
    e.preventDefault();
    if (!selectedTeacherId || !manualChatId.trim()) {
      setLinkMsg('⚠️ O\'qituvchi va Chat ID ni kiriting.');
      return;
    }
    setLinking(true);
    setLinkMsg('');
    try {
      const { data } = await api.post('/admin/notifications/manual-link', {
        teacherId: selectedTeacherId,
        chatId: manualChatId.trim(),
      });
      setLinkMsg(`✅ ${data.message}`);
      setManualChatId('');
      fetchData();
    } catch (err) {
      setLinkMsg(err.response?.data?.message || '❌ Bog\'lashda xatolik yuz berdi');
    } finally {
      setLinking(false);
    }
  }

  const statCards = stats ? [
    { label: 'Jami ulanganlar', value: stats.totalLinked ?? 0, icon: '🔗', color: '#6366f1' },
    { label: 'Bot a\'zolari', value: linkedUsers.length, icon: '📱', color: '#22c55e' },
    { label: 'O\'qituvchilar', value: stats.teachersLinked ?? 0, icon: '👨‍🏫', color: '#f59e0b' },
    { label: 'Bugun yuborildi', value: stats.sentToday ?? 0, icon: '📤', color: '#0ea5e9' },
    { label: 'Jami yuborildi', value: stats.totalSent ?? 0, icon: '📊', color: '#8b5cf6' },
  ] : [];

  const filteredSubscribers = linkedUsers.filter(u =>
    (u.firstName && u.firstName.toLowerCase().includes(search.toLowerCase())) ||
    (u.lastName && u.lastName.toLowerCase().includes(search.toLowerCase())) ||
    (u.phone && u.phone.includes(search)) ||
    (u.telegramChatId && u.telegramChatId.includes(search)) ||
    (u.telegramUsername && u.telegramUsername.toLowerCase().includes(search.toLowerCase()))
  );

  const filteredTeachers = teachers.filter(t =>
    t.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    t.phone?.toLowerCase().includes(search.toLowerCase()) ||
    t.subject?.toLowerCase().includes(search.toLowerCase()) ||
    t.telegramChatId?.includes(search)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800 flex items-center gap-3">
            <Bell size={32} className="text-accent" /> Telegram Bildirishnomalar Tizimi
          </h1>
          <p className="text-gray-400 mt-1">
            Bot: <a href="https://t.me/shorchi3_bot" target="_blank" rel="noreferrer" className="text-accent font-bold hover:underline">@shorchi3_bot</a> orqali barcha o'qituvchi va talabalarga bildirishnoma yuborish
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-2xl text-xs font-bold hover:bg-gray-50 shadow-sm transition-all"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Yangilash
        </button>
      </div>

      {/* Stats */}
      {loading && !stats ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[1,2,3,4,5].map(i=><div key={i} className="h-28 bg-white rounded-3xl animate-pulse shadow-sm" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {statCards.map((c) => (
            <div key={c.label} className="bg-white rounded-3xl p-6 text-center shadow-sm border border-gray-100/80 hover:shadow-lg transition-all">
              <div className="text-2xl mb-2">{c.icon}</div>
              <div className="text-3xl font-black mb-1" style={{ color: c.color }}>{c.value}</div>
              <div className="text-xs font-bold text-gray-400">{c.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Grid: Broadcast Form & Manual Link */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Broadcast Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
              <Send size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-800">Ommaviy bildirishnoma yuborish</h2>
              <p className="text-xs text-gray-400">Telegram orqali barcha ulanganlarga darhol yetib boradi</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Kimlarga yuborilsin</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'ALL', label: 'Hammaga birdan', icon: '👥' },
                  { id: 'TEACHERS', label: 'O\'qituvchilarga', icon: '👨‍🏫' },
                  { id: 'STUDENTS', label: 'Talabalarga', icon: '🎓' },
                ].map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTarget(t.id)}
                    className={`py-3 px-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                      target === t.id
                        ? 'border-accent bg-accent/10 text-accent-dark shadow-sm'
                        : 'border-gray-100 text-gray-500 hover:border-gray-200 bg-gray-50/50'
                    }`}
                  >
                    <span className="text-lg">{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Xabar matni</label>
              <textarea
                rows={5}
                placeholder="E'lon yoki xabarni shu yerga yozing..."
                value={broadcastMsg}
                onChange={e => setBroadcastMsg(e.target.value)}
                className="w-full p-4 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none resize-none"
              />
              <div className="flex justify-between items-center text-xs text-gray-400 mt-1">
                <span>HTML teglari qo'llab-quvvatlanadi (&lt;b&gt;, &lt;i&gt;)</span>
                <span>{broadcastMsg.length} belgi</span>
              </div>
            </div>

            <button
              onClick={broadcast}
              disabled={sending || !broadcastMsg.trim()}
              className="w-full py-4 bg-accent text-white font-bold rounded-2xl shadow-lg shadow-accent/20 hover:bg-accent-dark transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-base"
            >
              <Send size={18} />
              {sending ? 'Hammaga yuborilmoqda...' : 'Xabarni barcha foydalanuvchilarga yuborish'}
            </button>

            {result && (
              <div className={`p-4 rounded-2xl text-xs font-bold ${
                result.startsWith('✅') ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'
              }`}>
                {result}
              </div>
            )}
          </div>
        </div>

        {/* Bot Registration Guide & Manual Link Tool */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Smartphone size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-800">Botda ro'yxatdan o'tish tartibi</h2>
              <p className="text-xs text-gray-400">Har bir foydalanuvchi qanday ulanadi?</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50/60 to-sky-50/60 p-5 rounded-2xl border border-emerald-100/80 text-xs text-emerald-950 space-y-3">
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">1</span>
              <div>
                <p className="font-bold">Botga kiring va /start bosing:</p>
                <p className="text-[11px] text-emerald-800">Foydalanuvchi <a href="https://t.me/shorchi3_bot" target="_blank" rel="noreferrer" className="underline font-bold">@shorchi3_bot</a> ga kirib Start bosadi.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">2</span>
              <div>
                <p className="font-bold">Ism va Familiyasini kiritadi:</p>
                <p className="text-[11px] text-emerald-800">Bot ketma-ket ism va familiyani so'raydi.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">3</span>
              <div>
                <p className="font-bold">«📱 Kontaktni ulashish» tugmasini bosadi:</p>
                <p className="text-[11px] text-emerald-800">Tizim uning telefon raqami va Chat ID sini avtomatik saqlab bog'laydi.</p>
              </div>
            </div>
          </div>

          {/* Manual Link by Admin */}
          <div className="pt-2 border-t border-gray-100 space-y-4">
            <h3 className="text-sm font-black text-gray-800 flex items-center gap-1.5">
              <Link2 size={16} className="text-accent" /> O'qituvchiga Chat ID ni qo'lda kiritish
            </h3>

            <form onSubmit={handleManualLink} className="space-y-3">
              <div>
                <select
                  value={selectedTeacherId}
                  onChange={e => setSelectedTeacherId(e.target.value)}
                  required
                  className="w-full p-3 border-2 border-gray-100 rounded-2xl text-xs font-medium focus:border-accent focus:outline-none bg-white cursor-pointer"
                >
                  <option value="">— O'qituvchini tanlang —</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.fullName} {t.isLinked ? '✓ (Ulangan)' : '— Ulanmagan'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <input
                  type="text"
                  value={manualChatId}
                  onChange={e => setManualChatId(e.target.value)}
                  placeholder="Telegram Chat ID (masalan: 582910381)"
                  required
                  className="w-full p-3 border-2 border-gray-100 rounded-2xl text-xs font-medium focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={linking}
                className="w-full py-3 bg-primary-900 text-white font-bold rounded-2xl hover:bg-primary-800 transition-all text-xs flex items-center justify-center gap-2"
              >
                <Link2 size={14} />
                {linking ? 'Bog\'lanmoqda...' : 'Telegram hisobini biriktirish'}
              </button>

              {linkMsg && (
                <div className={`p-3 rounded-xl text-xs font-bold ${
                  linkMsg.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                }`}>
                  {linkMsg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Tabs & Table: Bot Subscribers & Teachers */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('subscribers')}
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
                activeTab === 'subscribers'
                  ? 'bg-primary-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <UserCheck size={16} /> Bot a'zolari ({linkedUsers.length})
            </button>
            <button
              onClick={() => setActiveTab('teachers')}
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
                activeTab === 'teachers'
                  ? 'bg-primary-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <GraduationCap size={16} /> O'qituvchilar holati ({teachers.length})
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Qidirish (ism, telefon, chat id)..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Tab 1: Bot Subscribers */}
        {activeTab === 'subscribers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Ism-Familiya</th>
                  <th className="py-3 px-4">Telefon</th>
                  <th className="py-3 px-4">Telegram Username</th>
                  <th className="py-3 px-4">Chat ID</th>
                  <th className="py-3 px-4">Ulanish vaqti</th>
                  <th className="py-3 px-4">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm font-medium">
                {filteredSubscribers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-gray-400 text-xs">
                      Hozircha bot orqali ro'yxatdan o'tganlar mavjud emas. <br/>
                      <span className="text-gray-500 font-bold mt-1 inline-block">@shorchi3_bot ga kirib /start bosib test qilib ko'ring!</span>
                    </td>
                  </tr>
                ) : (
                  filteredSubscribers.map((u, i) => (
                    <tr key={u.id || i} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-gray-800 flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                          {(u.firstName?.[0] || 'U')}
                        </div>
                        <span>{(u.firstName || '') + ' ' + (u.lastName || '') || 'Noma\'lum'}</span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono font-bold text-gray-700">{u.phone || '—'}</td>
                      <td className="py-3.5 px-4 text-xs text-sky-600">
                        {u.telegramUsername ? `@${u.telegramUsername}` : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-gray-700">
                        <span className="bg-sky-50 text-sky-700 px-2.5 py-1 rounded-lg font-bold">
                          {u.telegramChatId}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={12} />
                        {u.linkedAt ? new Date(u.linkedAt).toLocaleString('uz-UZ') : '—'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          <CheckCircle2 size={12} /> Faol
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Teachers */}
        {activeTab === 'teachers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">O'qituvchi</th>
                  <th className="py-3 px-4">Fan</th>
                  <th className="py-3 px-4">Telefon</th>
                  <th className="py-3 px-4">Telegram Chat ID</th>
                  <th className="py-3 px-4">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm font-medium">
                {filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-400 text-xs">
                      O'qituvchilar topilmadi
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map(t => (
                    <tr key={t.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-gray-800 flex items-center gap-2">
                        <GraduationCap size={16} className="text-accent" />
                        {t.fullName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-gray-500">{t.subject || '—'}</td>
                      <td className="py-3.5 px-4 text-xs text-gray-600 font-mono">{t.phone || '—'}</td>
                      <td className="py-3.5 px-4 text-xs font-mono text-gray-700">
                        {t.telegramChatId ? (
                          <span className="bg-sky-50 text-sky-700 px-2.5 py-1 rounded-lg font-bold">
                            {t.telegramChatId}
                          </span>
                        ) : (
                          <span className="text-gray-300 italic">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {t.isLinked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                            <CheckCircle2 size={12} /> Ulangan
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                            <AlertCircle size={12} /> Ulanmagan
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import api from '../../api/client';

export default function NotificationsPage() {
  const [status, setStatus] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [linkLoading, setLinkLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [s, n] = await Promise.all([
        api.get('/notifications/status'),
        api.get('/notifications/history').catch(() => ({ data: [] })),
      ]);
      setStatus(s.data);
      setNotifications(n.data || []);
    } catch {
      setStatus(null);
    } finally {
      setLoading(false);
    }
  }

  async function generateCode() {
    setLinkLoading(true);
    setMsg('');
    try {
      const { data } = await api.post('/notifications/generate-link-code');
      setMsg(`✅ Telegram botga quyidagi kodni yuboring:\n\n/link ${data.code}\n\nKod ${data.expiresInMinutes} daqiqa amal qiladi.`);
    } catch {
      setMsg('❌ Kod yaratishda xatolik yuz berdi.');
    } finally {
      setLinkLoading(false);
    }
  }

  async function unlink() {
    if (!confirm('Telegram hisobingizni uzmoqchimisiz?')) return;
    try {
      await api.post('/notifications/unlink');
      setMsg('✅ Telegram hisobi uzildi.');
      fetchAll();
    } catch {
      setMsg('❌ Uzishda xatolik yuz berdi.');
    }
  }

  const typeLabel = {
    ATTENDANCE_ABSENT: '📋 Davomat',
    ATTENDANCE_LATE: '⏰ Kechikish',
    APPLICATION_STATUS: '📄 Ariza holati',
    ANNOUNCEMENT: '📢 E\'lon',
    CUSTOM: '📬 Xabar',
  };

  if (loading) {
    return (
      <div className="notif-page">
        <div className="notif-skeleton-wrap">
          {[1,2,3].map(i => <div key={i} className="notif-skeleton" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="notif-page">
      <div className="notif-header">
        <h1>🔔 Bildirishnomalar</h1>
        <p className="notif-sub">Telegram orqali darsga kelmasliklar va e'lonlar haqida xabardor bo'ling</p>
      </div>

      {/* Telegram link status card */}
      <div className={`telegram-card ${status?.linked ? 'linked' : 'unlinked'}`}>
        <div className="tc-icon">{status?.linked ? '🟢' : '⚪'}</div>
        <div className="tc-body">
          <h3>{status?.linked ? 'Telegram ulangan' : 'Telegram ulanmagan'}</h3>
          {status?.linked
            ? <p>@{status.telegramUsername} hisobi bilan ulangan</p>
            : <p>Bildirishnomalar olish uchun Telegram botimizni ulaing</p>}
        </div>
        <div className="tc-actions">
          {status?.linked
            ? <button className="btn-danger-sm" onClick={unlink}>Uzish</button>
            : <button className="btn-primary-sm" onClick={generateCode} disabled={linkLoading}>
                {linkLoading ? 'Yuklanmoqda...' : '🔗 Ulash'}
              </button>}
        </div>
      </div>

      {/* Link instructions */}
      {msg && (
        <div className="notif-msg-box">
          <pre>{msg}</pre>
          {!status?.linked && (
            <div className="bot-link-row">
              <a
                href="https://t.me/shorchi3_bot"
                target="_blank"
                rel="noreferrer"
                className="btn-tg"
              >
                📱 @shorchi3_bot ga o'tish
              </a>
            </div>
          )}
        </div>
      )}

      {/* Notification history */}
      <div className="notif-section">
        <h2>Oxirgi bildirishnomalar</h2>
        {notifications.length === 0
          ? <div className="notif-empty">Hali bildirishnomalar yo'q</div>
          : (
            <div className="notif-list">
              {notifications.map((n) => (
                <div key={n.id} className={`notif-item ${n.status === 'SENT' ? 'sent' : 'pending'}`}>
                  <div className="ni-type">{typeLabel[n.type] || '📬'}</div>
                  <div className="ni-body">
                    <p className="ni-text">{n.message}</p>
                    <span className="ni-date">
                      {new Date(n.createdAt).toLocaleString('uz-UZ')}
                    </span>
                  </div>
                  <div className={`ni-badge ${n.status === 'SENT' ? 'badge-sent' : 'badge-pending'}`}>
                    {n.status === 'SENT' ? '✓ Yuborildi' : '⏳'}
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>

      <style>{`
        .notif-page {
          max-width: 720px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }
        .notif-header { margin-bottom: 1.5rem; }
        .notif-header h1 { font-size: 1.8rem; font-weight: 700; color: #1e293b; margin: 0 0 .3rem; }
        .notif-sub { color: #64748b; margin: 0; }

        .telegram-card {
          display: flex; align-items: center; gap: 1rem;
          background: #fff; border-radius: 16px;
          padding: 1.25rem 1.5rem;
          box-shadow: 0 2px 12px rgba(0,0,0,.07);
          border: 2px solid transparent;
          margin-bottom: 1rem;
          transition: border-color .2s;
        }
        .telegram-card.linked { border-color: #22c55e30; background: #f0fdf4; }
        .telegram-card.unlinked { border-color: #e2e8f0; }
        .tc-icon { font-size: 2rem; flex-shrink: 0; }
        .tc-body { flex: 1; }
        .tc-body h3 { margin: 0 0 .25rem; font-size: 1rem; font-weight: 600; color: #1e293b; }
        .tc-body p { margin: 0; color: #64748b; font-size: .875rem; }
        .tc-actions { flex-shrink: 0; }

        .btn-primary-sm {
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: #fff; border: none; border-radius: 8px;
          padding: .5rem 1rem; font-size: .875rem;
          cursor: pointer; font-weight: 600;
          transition: opacity .2s;
        }
        .btn-primary-sm:hover { opacity: .9; }
        .btn-primary-sm:disabled { opacity: .6; cursor: not-allowed; }
        .btn-danger-sm {
          background: #fee2e2; color: #dc2626; border: none;
          border-radius: 8px; padding: .5rem 1rem; font-size: .875rem;
          cursor: pointer; font-weight: 600; transition: background .2s;
        }
        .btn-danger-sm:hover { background: #fecaca; }

        .notif-msg-box {
          background: #f0f9ff; border: 1px solid #bae6fd;
          border-radius: 12px; padding: 1.25rem 1.5rem;
          margin-bottom: 1.5rem;
        }
        .notif-msg-box pre {
          margin: 0 0 .75rem; font-family: 'Courier New', monospace;
          font-size: .9rem; white-space: pre-wrap; color: #0c4a6e;
        }
        .bot-link-row { display: flex; }
        .btn-tg {
          background: #0088cc; color: #fff;
          text-decoration: none; border-radius: 8px;
          padding: .5rem 1.25rem; font-size: .875rem;
          font-weight: 600; transition: background .2s;
        }
        .btn-tg:hover { background: #0077b5; }

        .notif-section h2 { font-size: 1.1rem; font-weight: 700; color: #1e293b; margin-bottom: 1rem; }
        .notif-empty { text-align: center; color: #94a3b8; padding: 3rem 1rem; font-size: .95rem; }

        .notif-list { display: flex; flex-direction: column; gap: .75rem; }
        .notif-item {
          display: flex; align-items: flex-start; gap: 1rem;
          background: #fff; border-radius: 12px;
          padding: 1rem 1.25rem;
          box-shadow: 0 1px 4px rgba(0,0,0,.06);
          border-left: 3px solid #e2e8f0;
          transition: transform .15s;
        }
        .notif-item.sent { border-left-color: #22c55e; }
        .notif-item:hover { transform: translateX(2px); }
        .ni-type { font-size: 1.2rem; flex-shrink: 0; padding-top: .1rem; }
        .ni-body { flex: 1; }
        .ni-text { margin: 0 0 .25rem; font-size: .9rem; color: #1e293b; line-height: 1.4; }
        .ni-date { font-size: .78rem; color: #94a3b8; }
        .ni-badge { font-size: .75rem; font-weight: 600; flex-shrink: 0; padding-top: .15rem; }
        .badge-sent { color: #22c55e; }
        .badge-pending { color: #f59e0b; }

        .notif-skeleton-wrap { display: flex; flex-direction: column; gap: .75rem; margin-top: 2rem; }
        .notif-skeleton {
          height: 72px; border-radius: 12px;
          background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
      `}</style>
    </div>
  );
}

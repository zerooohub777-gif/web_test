import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  getSubmissions,
  updateSubmissionStatus,
  deleteSubmission,
  clearSubmissions,
  type ContactSubmission,
  type ContactSubmissionStatus,
} from '../../lib/contactSubmissions';

interface AdminPageProps {
  isDark: boolean;
}

const ADMIN_PATH_KEY = 'line_admin_authed_v1';

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

export function AdminPage({ isDark }: AdminPageProps) {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [isAuthed, setIsAuthed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<ContactSubmission[]>([]);
  const [deletePassword, setDeletePassword] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);
  const [clearAllPassword, setClearAllPassword] = useState('');

  const load = () => setItems(getSubmissions());

  useEffect(() => {
    const stored = localStorage.getItem(ADMIN_PATH_KEY);
    if (stored === '1') setIsAuthed(true);
    load();
  }, []);

  const grouped = useMemo(() => {
    const byStatus: Record<ContactSubmissionStatus, ContactSubmission[]> = {
      new: [],
      accepted: [],
      rejected: [],
    };
    for (const s of items) byStatus[s.status].push(s);
    return byStatus;
  }, [items]);

  const badgeClass = (status: ContactSubmissionStatus) => {
    const base = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium';
    if (status === 'accepted') return `${base} ${isDark ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'}`;
    if (status === 'rejected') return `${base} ${isDark ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-800'}`;
    return `${base} ${isDark ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-800'}`;
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password === '7777') {
      localStorage.setItem(ADMIN_PATH_KEY, '1');
      setIsAuthed(true);
      setPassword('');
      load();
      return;
    }
    setError(t.admin.wrongPassword);
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_PATH_KEY);
    setIsAuthed(false);
  };

  const setStatus = (id: string, status: ContactSubmissionStatus) => {
    updateSubmissionStatus(id, status);
    load();
  };

  const handleDeleteClick = (id: string) => {
    setDeleteTargetId(id);
    setShowDeleteConfirm(true);
    setDeletePassword('');
  };

  const handleDeleteConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (deletePassword === '7777' && deleteTargetId) {
      deleteSubmission(deleteTargetId);
      load();
      setShowDeleteConfirm(false);
      setDeleteTargetId(null);
      setDeletePassword('');
      return;
    }
    setError(t.admin.wrongPassword);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
    setDeleteTargetId(null);
    setDeletePassword('');
    setError(null);
  };

  const handleClearAllClick = () => {
    setShowClearAllConfirm(true);
    setClearAllPassword('');
  };

  const handleClearAllConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (clearAllPassword === '7777') {
      clearSubmissions();
      load();
      setShowClearAllConfirm(false);
      setClearAllPassword('');
      setError(null);
      return;
    }
    setError(t.admin.wrongPassword);
  };

  const handleClearAllCancel = () => {
    setShowClearAllConfirm(false);
    setClearAllPassword('');
    setError(null);
  };

  return (
    <div className={`min-h-screen pt-32 ${isDark ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      <div className="container mx-auto px-4 py-10">
        <div className="flex items-start justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-semibold">{t.admin.title}</h1>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mt-2`}>{t.admin.subtitle}</p>
          </div>

        {isAuthed && (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={load}
                className={`px-4 py-2 rounded transition ${isDark ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-black hover:bg-gray-200'}`}
              >
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className={`px-4 py-2 rounded transition ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
              >
                {t.admin.logout}
              </button>
            </div>
          )}
        </div>

        {!isAuthed ? (
          <div className={`max-w-md mx-auto ${isDark ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl p-8 shadow-lg`}>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.admin.passwordPrompt}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.admin.passwordPlaceholder}
                  className={`w-full px-4 py-3 border rounded focus:outline-none ${isDark ? 'bg-gray-800 border-gray-700 text-white focus:border-white' : 'bg-white border-gray-300 focus:border-black'}`}
                  required
                />
              </div>

              {error && (
                <div className={`text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>{error}</div>
              )}

              <button
                type="submit"
                className={`w-full py-3 rounded transition ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
              >
                {t.admin.login}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {items.length > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClearAllClick}
                  className={`px-4 py-2 rounded transition ${isDark ? 'bg-red-900 hover:bg-red-800 text-red-200' : 'bg-red-100 hover:bg-red-200 text-red-800'}`}
                >
                  {t.admin.clearAll}
                </button>
              </div>
            )}
            {items.length === 0 ? (
              <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{t.admin.noSubmissions}</div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                {(['new', 'accepted', 'rejected'] as const).map((key) => (
                  <div
                    key={key}
                    className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl p-6 shadow-md`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-lg font-semibold">
                        {key === 'new'
                          ? t.admin.statusNew
                          : key === 'accepted'
                            ? t.admin.statusAccepted
                            : t.admin.statusRejected}
                      </div>
                      <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{grouped[key].length}</div>
                    </div>

                    <div className="space-y-4">
                      {grouped[key].map((s) => (
                        <div
                          key={s.id}
                          className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="font-medium">{s.firstName} {s.lastName}</div>
                              <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{s.email}</div>
                              <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{s.phone}</div>
                            </div>
                            <span className={badgeClass(s.status)}>
                              {s.status === 'new'
                                ? t.admin.statusNew
                                : s.status === 'accepted'
                                  ? t.admin.statusAccepted
                                  : t.admin.statusRejected}
                            </span>
                          </div>

                          <div className={`${isDark ? 'text-gray-200' : 'text-gray-800'} text-sm mt-3 whitespace-pre-wrap break-words max-w-full overflow-hidden`}
                            style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}
                          >
                            {s.message}
                          </div>

                          <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-xs mt-3`}>
                            {t.admin.submittedAt}: {formatDate(s.createdAt)}
                          </div>

                          {s.status !== 'new' && (
                            <div className="flex gap-3 mt-4">
                              <button
                                type="button"
                                onClick={() => handleDeleteClick(s.id)}
                                className={`flex-1 py-2 rounded transition ${isDark ? 'bg-red-900 hover:bg-red-800 text-red-200' : 'bg-red-100 hover:bg-red-200 text-red-800'}`}
                              >
                                {t.admin.delete}
                              </button>
                            </div>
                          )}

                          {s.status === 'new' && (
                            <div className="flex gap-3 mt-4">
                              <button
                                type="button"
                                onClick={() => setStatus(s.id, 'accepted')}
                                className={`flex-1 py-2 rounded transition ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
                              >
                                {t.admin.accept}
                              </button>
                              <button
                                type="button"
                                onClick={() => setStatus(s.id, 'rejected')}
                                className={`flex-1 py-2 rounded transition ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                              >
                                {t.admin.reject}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className={`${isDark ? 'bg-gray-900' : 'bg-white'} rounded-xl p-6 max-w-sm w-full mx-4`}>
              <h3 className="text-lg font-semibold mb-4">{t.admin.deleteConfirmTitle}</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} mb-4`}>{t.admin.deleteConfirmMessage}</p>
              <form onSubmit={handleDeleteConfirm} className="space-y-4">
                <div>
                  <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.admin.passwordPrompt}</label>
                  <input
                    type="password"
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    placeholder={t.admin.passwordPlaceholder}
                    className={`w-full px-4 py-3 border rounded focus:outline-none ${isDark ? 'bg-gray-800 border-gray-700 text-white focus:border-white' : 'bg-white border-gray-300 focus:border-black'}`}
                    required
                  />
                </div>

                {error && (
                  <div className={`text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>{error}</div>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleDeleteCancel}
                    className={`flex-1 py-2 rounded transition ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                  >
                    {t.admin.cancel}
                  </button>
                  <button
                    type="submit"
                    className={`flex-1 py-2 rounded transition ${isDark ? 'bg-red-900 hover:bg-red-800 text-red-200' : 'bg-red-100 hover:bg-red-200 text-red-800'}`}
                  >
                    {t.admin.delete}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showClearAllConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className={`${isDark ? 'bg-gray-900' : 'bg-white'} rounded-xl p-6 max-w-sm w-full mx-4`}>
              <h3 className="text-lg font-semibold mb-4">Clear All Submissions</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} mb-4`}>Are you sure you want to delete all submissions? This action cannot be undone.</p>
              <form onSubmit={handleClearAllConfirm} className="space-y-4">
                <div>
                  <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t.admin.passwordPrompt}</label>
                  <input
                    type="password"
                    value={clearAllPassword}
                    onChange={(e) => setClearAllPassword(e.target.value)}
                    placeholder={t.admin.passwordPlaceholder}
                    className={`w-full px-4 py-3 border rounded focus:outline-none ${isDark ? 'bg-gray-800 border-gray-700 text-white focus:border-white' : 'bg-white border-gray-300 focus:border-black'}`}
                    required
                  />
                </div>

                {error && (
                  <div className={`text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>{error}</div>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleClearAllCancel}
                    className={`flex-1 py-2 rounded transition ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                  >
                    {t.admin.cancel}
                  </button>
                  <button
                    type="submit"
                    className={`flex-1 py-2 rounded transition ${isDark ? 'bg-red-900 hover:bg-red-800 text-red-200' : 'bg-red-100 hover:bg-red-200 text-red-800'}`}
                  >
                    {t.admin.clearAll}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

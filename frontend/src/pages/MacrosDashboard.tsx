import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface Macro {
  id: number;
  k: number;
  b: number;
  zh: number;
  u: number;
  date: string;
  opisanie: string;
  name: string;
}

const MacrosDashboard: React.FC = () => {
  const [macros, setMacros] = useState<Macro[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [opisanie, setOpisanie] = useState('');
  const [k, setK] = useState(0);
  const [b, setB] = useState(0);
  const [zh, setZh] = useState(0);
  const [u, setU] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchMacros();
  }, []);

  const fetchMacros = async () => {
    try {
      const response = await apiClient.get('/macros/Macros');
      setMacros(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/macros/Macros', { name, opisanie, k, b, zh, u });
      setShowModal(false);
      setName('');
      setOpisanie('');
      setK(0); setB(0); setZh(0); setU(0);
      fetchMacros();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Дневник питания (КБЖУ)</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Добавить прием пищи</button>
      </div>

      {loading ? <div>Загрузка...</div> : macros.length === 0 ? (
        <div className="glass-surface" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Дневник пуст. Начните записывать свои приемы пищи!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {macros.map(m => (
            <div key={m.id} className="glass-surface" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{m.name}</h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{m.opisanie}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  {new Date(m.date).toLocaleString('ru-RU')}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', textAlign: 'center' }}>
                <div><div style={{ fontWeight: 'bold', color: '#ef4444' }}>{m.k}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ккал</div></div>
                <div><div style={{ fontWeight: 'bold', color: '#3b82f6' }}>{m.b}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Белки</div></div>
                <div><div style={{ fontWeight: 'bold', color: '#eab308' }}>{m.zh}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Жиры</div></div>
                <div><div style={{ fontWeight: 'bold', color: '#10b981' }}>{m.u}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Углеводы</div></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '500px' }}>
            <h2>Новая запись</h2>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Прием пищи (напр: Завтрак)" value={name} onChange={e => setName(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <input type="text" placeholder="Описание (напр: Яичница с беконом)" value={opisanie} onChange={e => setOpisanie(e.target.value)} className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Калории</label>
                  <input type="number" min="0" value={k} onChange={e => setK(parseInt(e.target.value))} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Белки (г)</label>
                  <input type="number" min="0" value={b} onChange={e => setB(parseInt(e.target.value))} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Жиры (г)</label>
                  <input type="number" min="0" value={zh} onChange={e => setZh(parseInt(e.target.value))} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Углеводы (г)</label>
                  <input type="number" min="0" value={u} onChange={e => setU(parseInt(e.target.value))} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Сохранить</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MacrosDashboard;

import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface CalculateResult {
  id: number;
  result: number;
  date: string;
}

const CalculateDashboard: React.FC = () => {
  const [results, setResults] = useState<CalculateResult[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [value, setValue] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await apiClient.get('/calculate/Calculate');
      setResults(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/calculate/Calculate', { result: value });
      setShowModal(false);
      setValue(0);
      fetchResults();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Результаты</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Добавить результат</button>
      </div>

      {loading ? <div>Загрузка...</div> : results.length === 0 ? (
        <div className="glass-surface" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Вы еще не добавили ни одного результата.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {results.map(r => (
            <div key={r.id} className="glass-surface" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #8b5cf6' }}>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#8b5cf6' }}>{r.result} баллов</div>
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {new Date(r.date).toLocaleString('ru-RU')}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2>Новый результат</h2>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="number" placeholder="Баллы / Оценка" value={value} onChange={e => setValue(parseInt(e.target.value))} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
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

export default CalculateDashboard;

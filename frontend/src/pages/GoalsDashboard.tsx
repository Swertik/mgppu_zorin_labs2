import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface Point {
  id: number;
  name: string;
  status: boolean;
}

interface Category {
  categoryId: number;
  name: string;
  status: boolean;
  points: Point[];
}

interface Note {
  idPin: string;
  name: string;
  description: string;
  categories: Category[];
}

const GoalsDashboard: React.FC = () => {
  const [goals, setGoals] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const [showNoteModal, setShowNoteModal] = useState(false);
  const [noteName, setNoteName] = useState('');
  const [noteDesc, setNoteDesc] = useState('');

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState('');
  const [categoryName, setCategoryName] = useState('');

  const [showPointModal, setShowPointModal] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [pointName, setPointName] = useState('');

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await apiClient.get('/goals/Goals');
      setGoals(response.data);
    } catch (err) {
      console.error('Error fetching goals:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/goals/Goals/Note', { name: noteName, description: noteDesc });
      setShowNoteModal(false);
      setNoteName('');
      setNoteDesc('');
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/goals/Goals/Category', { noteId: activeNoteId, name: categoryName });
      setShowCategoryModal(false);
      setCategoryName('');
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePoint = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/goals/Goals/Point', { categoryId: activeCategoryId, name: pointName });
      setShowPointModal(false);
      setPointName('');
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const togglePoint = async (pointId: number) => {
    try {
      await apiClient.put(`/goals/Goals/Point/${pointId}/Toggle`);
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Мои Глобальные Цели</h2>
        <button className="btn btn-primary" onClick={() => setShowNoteModal(true)}>+ Новая Цель</button>
      </div>

      {loading ? <div>Загрузка...</div> : goals.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          У вас пока нет целей. Создайте свою первую большую цель!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {goals.map(goal => (
            <div key={goal.idPin} className="glass-surface" style={{ padding: '2rem', borderLeft: '4px solid #3b82f6' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <h3>{goal.name}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{goal.description}</p>
                </div>
                <button className="btn btn-secondary" onClick={() => { setActiveNoteId(goal.idPin); setShowCategoryModal(true); }}>
                  + Добавить список задач
                </button>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                {goal.categories?.map(cat => (
                  <div key={cat.categoryId} style={{ minWidth: '300px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h4 style={{ margin: 0, color: '#e2e8f0' }}>{cat.name}</h4>
                      <button style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => { setActiveCategoryId(cat.categoryId); setShowPointModal(true); }}>
                        +
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {cat.points?.map(point => (
                        <div key={point.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                          <input 
                            type="checkbox" 
                            checked={point.status} 
                            onChange={() => togglePoint(point.id)}
                            style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
                          />
                          <span style={{ textDecoration: point.status ? 'line-through' : 'none', color: point.status ? 'var(--text-secondary)' : 'white' }}>
                            {point.name}
                          </span>
                        </div>
                      ))}
                      {(!cat.points || cat.points.length === 0) && (
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1rem' }}>
                          Нет задач
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {showNoteModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2>Новая Цель</h2>
            <form onSubmit={handleCreateNote} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Название цели" value={noteName} onChange={e => setNoteName(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <input type="text" placeholder="Описание" value={noteDesc} onChange={e => setNoteDesc(e.target.value)} className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Создать</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowNoteModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showCategoryModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2>Новый список задач</h2>
            <form onSubmit={handleCreateCategory} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Название списка (Например: 1 семестр)" value={categoryName} onChange={e => setCategoryName(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Создать</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowCategoryModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPointModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2>Новая задача</h2>
            <form onSubmit={handleCreatePoint} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Название задачи" value={pointName} onChange={e => setPointName(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Добавить</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowPointModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalsDashboard;

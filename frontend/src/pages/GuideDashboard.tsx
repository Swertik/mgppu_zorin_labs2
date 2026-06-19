import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface GuideCategory {
  id: number;
  name: string;
}

interface GuidePlace {
  id: string;
  categoryId: number;
  title: string;
  description: string;
  lat: number;
  lon: number;
}

const GuideDashboard: React.FC = () => {
  const [categories, setCategories] = useState<GuideCategory[]>([]);
  const [places, setPlaces] = useState<GuidePlace[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Place Modal
  const [showPlaceModal, setShowPlaceModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchPlaces(activeCategoryId);
  }, [activeCategoryId]);

  const fetchCategories = async () => {
    try {
      const response = await apiClient.get('/guide/Guide/Categories');
      setCategories(response.data);
      if (response.data.length > 0 && activeCategoryId === null) {
        setActiveCategoryId(response.data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPlaces = async (categoryId: number | null) => {
    try {
      const url = categoryId ? `/guide/Guide/Places?categoryId=${categoryId}` : '/guide/Guide/Places';
      const response = await apiClient.get(url);
      setPlaces(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryId) {
      alert("Выберите категорию сначала");
      return;
    }
    try {
      await apiClient.post('/guide/Guide/Places', {
        categoryId: activeCategoryId,
        title,
        description,
        lat: 55.7558,
        lon: 37.6173
      });
      setShowPlaceModal(false);
      setTitle('');
      setDescription('');
      fetchPlaces(activeCategoryId);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddDefaultCategories = async () => {
    const defaultCats = ['Кафе', 'Библиотеки', 'Коворкинги', 'Спортзалы'];
    for (const name of defaultCats) {
      await apiClient.post('/guide/Guide/Categories', { name });
    }
    fetchCategories();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Тур-Гайд по городу</h2>
        <button className="btn btn-primary" onClick={() => setShowPlaceModal(true)}>+ Добавить место</button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', minHeight: '60vh' }}>
        {/* Categories Sidebar */}
        <div className="glass-surface" style={{ width: '250px', padding: '1.5rem', alignSelf: 'flex-start' }}>
          <h3 style={{ marginBottom: '1rem' }}>Категории</h3>
          {categories.length === 0 ? (
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Нет категорий</p>
              <button className="btn btn-secondary" onClick={handleAddDefaultCategories} style={{ width: '100%', fontSize: '0.8rem' }}>Добавить базовые</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                className={`btn ${activeCategoryId === null ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveCategoryId(null)}
                style={{ justifyContent: 'flex-start' }}
              >
                Все места
              </button>
              {categories.map(c => (
                <button 
                  key={c.id} 
                  className={`btn ${activeCategoryId === c.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setActiveCategoryId(c.id)}
                  style={{ justifyContent: 'flex-start' }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Places Grid */}
        <div style={{ flex: 1 }}>
          {loading ? <div>Загрузка...</div> : places.length === 0 ? (
            <div className="glass-surface" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              В этой категории пока нет мест. Добавьте первое!
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {places.map(p => (
                <div key={p.id} className="glass-surface" style={{ padding: '1.5rem', borderTop: '4px solid #10b981' }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>{p.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{p.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      GPS: {p.lat.toFixed(2)}, {p.lon.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showPlaceModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2>Новое место</h2>
            <form onSubmit={handleCreatePlace} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Название места" value={title} onChange={e => setTitle(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              <textarea placeholder="Описание" value={description} onChange={e => setDescription(e.target.value)} rows={3} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', resize: 'vertical' }} />
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Добавить</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowPlaceModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuideDashboard;

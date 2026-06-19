import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface Habit {
  id: number;
  name: string;
  opisanie: string;
  goal: number;
  dniNedeli: string;
  status: boolean;
}

const HabitsDashboard: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [opisanie, setOpisanie] = useState('');
  const [goal, setGoal] = useState('1');
  const [selectedDays, setSelectedDays] = useState<number[]>([]);

  const daysOfWeek = [
    { id: 1, name: 'Пн' }, { id: 2, name: 'Вт' }, { id: 3, name: 'Ср' },
    { id: 4, name: 'Чт' }, { id: 5, name: 'Пт' }, { id: 6, name: 'Сб' }, { id: 7, name: 'Вс' }
  ];

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await apiClient.get('/habits/Habits');
      setHabits(response.data);
    } catch (err) {
      console.error('Error fetching habits:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDays.length === 0) {
      alert('Выберите хотя бы один день недели');
      return;
    }
    
    try {
      await apiClient.post('/habits/Habits', {
        name,
        opisanie,
        goal: parseInt(goal),
        dniNedeli: selectedDays
      });
      setShowModal(false);
      setName('');
      setOpisanie('');
      setGoal('1');
      setSelectedDays([]);
      fetchHabits();
    } catch (err) {
      console.error('Error adding habit:', err);
    }
  };

  const toggleDay = (dayId: number) => {
    if (selectedDays.includes(dayId)) {
      setSelectedDays(selectedDays.filter(d => d !== dayId));
    } else {
      setSelectedDays([...selectedDays, dayId]);
    }
  };

  return (
    <div>
      <div className="glass-surface" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Мои привычки</h2>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Новая привычка</button>
        </div>

        {loading ? (
          <div>Загрузка...</div>
        ) : habits.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>У вас пока нет привычек. Пора начать!</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {habits.map(h => (
              <div key={h.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', borderTop: '4px solid #8b5cf6' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{h.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{h.opisanie}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.85rem', background: '#8b5cf633', color: '#8b5cf6', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    Цель: {h.goal} раз(а) в день
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  {daysOfWeek.map(d => {
                    const isActive = h.dniNedeli.split(',').includes(d.id.toString());
                    return (
                      <div key={d.id} style={{ 
                        width: '30px', height: '30px', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: '50%', fontSize: '0.75rem', fontWeight: isActive ? 'bold' : 'normal',
                        background: isActive ? '#8b5cf6' : 'rgba(255,255,255,0.05)',
                        color: isActive ? 'white' : 'var(--text-secondary)'
                      }}>
                        {d.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Создать привычку</h2>
            <form onSubmit={handleAddHabit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Название</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Например: Пить воду" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Описание (мотивация)</label>
                <input type="text" value={opisanie} onChange={e => setOpisanie(e.target.value)} placeholder="Для поддержания здоровья" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Цель (раз в день)</label>
                <input type="number" min="1" value={goal} onChange={e => setGoal(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Дни недели</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {daysOfWeek.map(d => (
                    <div 
                      key={d.id} 
                      onClick={() => toggleDay(d.id)}
                      style={{ 
                        padding: '0.5rem', borderRadius: '8px', cursor: 'pointer',
                        background: selectedDays.includes(d.id) ? '#8b5cf6' : 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-color)'
                      }}>
                      {d.name}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Создать</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Отмена</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitsDashboard;

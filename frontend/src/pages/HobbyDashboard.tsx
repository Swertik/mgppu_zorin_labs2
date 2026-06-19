import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface HobbyEvent {
  id: number;
  name: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  place: string;
  type: string;
}

const HobbyDashboard: React.FC = () => {
  const [events, setEvents] = useState<HobbyEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [place, setPlace] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await apiClient.get('/hobby/Hobby/Events');
      setEvents(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/hobby/Hobby/Events', {
        name,
        eventDate: new Date(eventDate).toISOString(),
        startTime: startTime + ':00', // TimeSpan format HH:mm:ss
        endTime: endTime + ':00',
        place,
        type
      });
      setShowModal(false);
      setName(''); setEventDate(''); setStartTime(''); setEndTime(''); setPlace(''); setType('');
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Хобби и Мероприятия</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Добавить событие</button>
      </div>

      {loading ? <div>Загрузка...</div> : events.length === 0 ? (
        <div className="glass-surface" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          У вас пока нет запланированных событий.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {events.map(ev => (
            <div key={ev.id} className="glass-surface" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #f43f5e' }}>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{ev.name}</h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {ev.type} • {ev.place}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold' }}>{new Date(ev.eventDate).toLocaleDateString('ru-RU')}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {ev.startTime.substring(0,5)} - {ev.endTime.substring(0,5)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="glass-surface" style={{ padding: '2.5rem', width: '100%', maxWidth: '500px' }}>
            <h2>Новое событие</h2>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              <input type="text" placeholder="Название (напр. Тренировка)" value={name} onChange={e => setName(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Дата</label>
                  <input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Тип (Спорт, Музыка...)</label>
                  <input type="text" value={type} onChange={e => setType(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Начало</label>
                  <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Окончание</label>
                  <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
                </div>
              </div>

              <input type="text" placeholder="Место" value={place} onChange={e => setPlace(e.target.value)} required className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />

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

export default HobbyDashboard;

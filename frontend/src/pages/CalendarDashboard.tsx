import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

const CalendarDashboard: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(new Date().getDate());
  const [events, setEvents] = useState<any[]>([]);
  
  const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await apiClient.get('/main/Events');
      const mappedEvents = response.data.map((e: any) => ({
        id: e.id,
        date: new Date(e.date).getDate(),
        month: new Date(e.date).getMonth(),
        year: new Date(e.date).getFullYear(),
        title: e.name,
        type: e.sourceService,
        color: e.color || '#3b82f6',
        time: e.timeStart ? e.timeStart.substring(0,5) : 'Весь день',
        details: e.description || ''
      }));
      setEvents(mappedEvents);
    } catch (error) {
      console.error('Error fetching calendar events:', error);
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    setSelectedDate(null);
  };

  // Получаем количество дней в текущем месяце
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  
  // Получаем день недели 1-го числа (0 = Вс, 1 = Пн ... 6 = Сб)
  let firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  // Адаптируем к понедельнику как первому дню недели
  firstDayOfMonth = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  // Формируем массив дней для отображения (включая смещение)
  const calendarGrid = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarGrid.push({ date: 0, isCurrentMonth: false }); // Пустые ячейки предыдущего месяца
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarGrid.push({ date: i, isCurrentMonth: true });
  }
  while (calendarGrid.length < 42) {
    calendarGrid.push({ date: 0, isCurrentMonth: false }); // Пустые ячейки следующего месяца
  }

  const handleEventClick = (e: React.MouseEvent, ev: any) => {
    e.stopPropagation();
    alert(`Детали события:\n\n${ev.title}\nВремя: ${ev.time}\nДоп. информация: ${ev.details}`);
  };

  const selectedDayEvents = events.filter(e => 
    e.date === selectedDate && 
    e.month === currentMonth.getMonth() && 
    e.year === currentMonth.getFullYear()
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
      
      {/* Календарь */}
      <div className="glass-surface" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <span>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={handlePrevMonth}>&lt;</button>
            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={handleNextMonth}>&gt;</button>
          </div>
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(7, 1fr)', 
          gap: '1rem', 
          textAlign: 'center',
          marginBottom: '1rem'
        }}>
          {days.map(d => (
            <div key={d} style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{d}</div>
          ))}
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(7, 1fr)', 
          gap: '1rem',
          gridAutoRows: '100px'
        }}>
          {calendarGrid.map((item, i) => {
            const dayEvents = item.isCurrentMonth ? events.filter(e => 
              e.date === item.date && 
              e.month === currentMonth.getMonth() && 
              e.year === currentMonth.getFullYear()
            ) : [];
            const isSelected = item.isCurrentMonth && item.date === selectedDate;
            
            return (
              <div 
                key={i} 
                className="glass-surface"
                onClick={() => {
                  if (item.isCurrentMonth) setSelectedDate(item.date);
                }}
                style={{ 
                  padding: '0.5rem', 
                  opacity: item.isCurrentMonth ? 1 : 0.1,
                  cursor: item.isCurrentMonth ? 'pointer' : 'default',
                  transition: 'var(--transition)',
                  border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                  background: isSelected ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
                onMouseOver={(e) => {
                  if (item.isCurrentMonth) e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  if (item.isCurrentMonth) e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={{ textAlign: 'right', fontWeight: isSelected ? 700 : 500, fontSize: '0.9rem', color: isSelected ? 'var(--accent-primary)' : 'inherit' }}>
                  {item.date !== 0 ? item.date : ''}
                </div>
                
                {dayEvents.map((ev) => (
                  <div 
                    key={ev.id}
                    onClick={(e) => handleEventClick(e, ev)}
                    style={{ 
                      fontSize: '0.7rem', 
                      background: `${ev.color}33`, 
                      color: ev.color,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      cursor: 'pointer'
                    }}
                    title={ev.title}
                  >
                    {ev.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Боковая панель событий (Agenda) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-surface" style={{ padding: '1.5rem', transition: 'var(--transition)' }}>
          <h3>
            {selectedDate 
              ? `События на ${selectedDate} ${monthNames[currentMonth.getMonth()].toLowerCase().slice(0,3)}.` 
              : 'Выберите день'}
          </h3>
          
          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {selectedDate && selectedDayEvents.length === 0 && (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '1rem 0' }}>
                Событий нет. Отличный день для отдыха!
              </div>
            )}

            {selectedDate && selectedDayEvents.map((ev) => (
              <div key={ev.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: `4px solid ${ev.color}`, cursor: 'pointer', transition: 'background 0.2s' }} onClick={(e) => handleEventClick(e, ev)} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', color: ev.color, fontWeight: 600 }}>{ev.type.toUpperCase()}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ev.time}</span>
                </div>
                <div style={{ fontWeight: 500 }}>{ev.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ev.details}</div>
              </div>
            ))}
            
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={() => alert('Открытие полного списка событий')}>
              Все события месяца
            </button>
          </div>
        </div>

        {/* Сводный виджет */}
        <div className="glass-surface" style={{ padding: '1.5rem', background: 'var(--accent-gradient)' }}>
          <h3 style={{ color: 'white' }}>Баланс (Финансы)</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white', marginTop: '0.5rem' }}>
            15 400 ₽
          </div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
            +2 300 ₽ за эту неделю
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default CalendarDashboard;

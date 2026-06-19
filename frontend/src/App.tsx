import React, { useState, useEffect } from 'react';
import './index.css';
import CalendarDashboard from './pages/CalendarDashboard';
import FinanceDashboard from './pages/FinanceDashboard';
import HabitsDashboard from './pages/HabitsDashboard';
import GoalsDashboard from './pages/GoalsDashboard';
import GuideDashboard from './pages/GuideDashboard';
import HobbyDashboard from './pages/HobbyDashboard';
import MacrosDashboard from './pages/MacrosDashboard';
import CalculateDashboard from './pages/CalculateDashboard';
import LoginModal from './components/LoginModal';

function App() {
  const [activeTab, setActiveTab] = useState('Календарь');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [alias, setAlias] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedAlias = localStorage.getItem('alias');
    if (token) {
      setIsAuthenticated(true);
      setAlias(savedAlias || 'Студент 1');
    }
  }, []);

  const navItems = ['Календарь', 'Финансы', 'Тур-гайд', 'Хобби', 'Цели', 'Питание', 'Привычки', 'Результаты'];

  if (!isAuthenticated) {
    return <LoginModal onSuccess={() => {
      setIsAuthenticated(true);
      setAlias(localStorage.getItem('alias') || 'Студент 1');
    }} />;
  }

  return (
    <div className="app-container">
      <aside className="sidebar glass-surface" style={{ borderRadius: 0, borderTop: 'none', borderBottom: 'none', borderLeft: 'none' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            СтудентTracker
          </h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => (
            <button 
              key={item} 
              onClick={() => setActiveTab(item)}
              className={`btn ${activeTab === item ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <div className="glass-surface" style={{ padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => { localStorage.clear(); window.location.reload(); }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gradient)' }}></div>
            <div>
              <div style={{ fontWeight: 500 }}>{alias}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Выйти</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 className="animate-fade-in">{activeTab}</h1>
          <button 
            className="btn btn-primary animate-fade-in" 
            onClick={() => alert(`Модальное окно: Добавление записи в раздел ${activeTab}`)}
          >
            + Добавить событие
          </button>
        </header>

        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {activeTab === 'Календарь' ? (
            <CalendarDashboard />
          ) : activeTab === 'Финансы' ? (
            <FinanceDashboard />
          ) : activeTab === 'Привычки' ? (
            <HabitsDashboard />
          ) : activeTab === 'Цели' ? (
            <GoalsDashboard />
          ) : activeTab === 'Тур-гайд' ? (
            <GuideDashboard />
          ) : activeTab === 'Хобби' ? (
            <HobbyDashboard />
          ) : activeTab === 'Питание' ? (
            <MacrosDashboard />
          ) : activeTab === 'Результаты' ? (
            <CalculateDashboard />
          ) : (
            <div className="glass-surface" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <h2>Раздел "{activeTab}"</h2>
              <p style={{ marginTop: '1rem' }}>Здесь будет отображаться контент для выбранного микросервиса.</p>
              <p>В будущих версиях данные будут загружаться через API Gateway: <code>http://localhost:8080/api/{activeTab.toLowerCase()}/...</code></p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

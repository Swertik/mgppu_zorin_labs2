import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

interface Transaction {
  id: string;
  amount: number;
  description: string;
  type: string;
  date: string;
}

const FinanceDashboard: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('expense');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await apiClient.get('/finance/Transactions');
      setTransactions(response.data);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/finance/Transactions', {
        amount: parseFloat(amount),
        description,
        type
      });
      setShowModal(false);
      setAmount('');
      setDescription('');
      fetchTransactions();
    } catch (err) {
      console.error('Error adding transaction:', err);
    }
  };

  const balance = transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
  const income = transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc, 0);
  const expense = transactions.reduce((acc, t) => t.type === 'expense' ? acc + t.amount : acc, 0);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-surface" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
          <h3 style={{ color: 'var(--text-secondary)' }}>Общий баланс</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{balance.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div className="glass-surface" style={{ padding: '1.5rem', borderLeft: '4px solid #10b981' }}>
          <h3 style={{ color: 'var(--text-secondary)' }}>Доходы</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem', color: '#10b981' }}>{income.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div className="glass-surface" style={{ padding: '1.5rem', borderLeft: '4px solid #ef4444' }}>
          <h3 style={{ color: 'var(--text-secondary)' }}>Расходы</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem', color: '#ef4444' }}>{expense.toLocaleString('ru-RU')} ₽</div>
        </div>
      </div>

      <div className="glass-surface" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>История операций</h2>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Добавить</button>
        </div>

        {loading ? (
          <div>Загрузка...</div>
        ) : transactions.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>У вас пока нет транзакций</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {transactions.map(t => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{t.description}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(t.date).toLocaleString('ru-RU')}</div>
                </div>
                <div style={{ fontWeight: 600, color: t.type === 'income' ? '#10b981' : '#ef4444' }}>
                  {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString('ru-RU')} ₽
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
            <h2 style={{ marginBottom: '1.5rem' }}>Добавить операцию</h2>
            <form onSubmit={handleAddTransaction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Тип</label>
                <select value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }}>
                  <option value="expense">Расход</option>
                  <option value="income">Доход</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Сумма (₽)</label>
                <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Описание</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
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

export default FinanceDashboard;

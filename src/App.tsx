import React, { useState } from 'react';
import { format } from 'date-fns';
import { LayoutDashboard, History, Plus } from 'lucide-react';
import { useTracker } from './hooks/useTracker';
import { HabitCard } from './components/HabitCard';
import { AddHabitModal } from './components/AddHabitModal';
import { HistoryView } from './components/HistoryView';

function App() {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'history'>('dashboard');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { habits, history, getLogForDate, toggleHabit, addHabit } = useTracker();

    const today = format(new Date(), 'yyyy-MM-dd');
    const todayLog = getLogForDate(today);

    const completionRate = habits.length > 0
        ? Math.round((todayLog.completedHabitIds.length / habits.length) * 100)
        : 0;

    return (
        <div className="container">
            {activeTab === 'dashboard' ? (
                <>
                    <header className="progress-header">
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Hello! 👋</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {format(new Date(), 'EEEE, MMMM do')}
                        </p>

                        <div className="progress-stats">
                            Today's Progress: {completionRate}%
                        </div>
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${completionRate}%` }}
                            />
                        </div>
                    </header>

                    <main>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.3rem' }}>Your Habits</h3>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {habits.length} total
                            </span>
                        </div>

                        {habits.length === 0 ? (
                            <div className="glass" style={{ padding: '3rem 2rem', borderRadius: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                <p style={{ marginBottom: '1.5rem' }}>No habits yet. Start your journey today!</p>
                                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ margin: '0 auto' }}>
                                    <Plus size={20} /> Create First Habit
                                </button>
                            </div>
                        ) : (
                            habits.map(habit => (
                                <HabitCard
                                    key={habit.id}
                                    habit={habit}
                                    isCompleted={todayLog.completedHabitIds.includes(habit.id)}
                                    onToggle={() => toggleHabit(habit.id, today)}
                                />
                            ))
                        )}
                    </main>

                    <button className="fab" onClick={() => setIsModalOpen(true)}>
                        <Plus size={24} />
                    </button>
                </>
            ) : (
                <>
                    <header style={{ marginBottom: '2.5rem' }}>
                        <h1 style={{ fontSize: '2rem' }}>History</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Your consistency over time</p>
                    </header>

                    <main>
                        <HistoryView habits={habits} history={history} />
                    </main>
                </>
            )}

            <nav className="bottom-nav glass">
                <button
                    className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setActiveTab('dashboard')}
                >
                    <LayoutDashboard size={24} />
                    <span>Dashboard</span>
                </button>
                <button
                    className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => setActiveTab('history')}
                >
                    <History size={24} />
                    <span>History</span>
                </button>
            </nav>

            <AddHabitModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={addHabit}
            />
        </div>
    );
}

export default App;

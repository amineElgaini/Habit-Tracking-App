import React from 'react';
import { format, subDays, isSameDay } from 'date-fns';
import { DailyLog, Habit } from '../types';
import { Check, XCircle } from 'lucide-react';

interface HistoryViewProps {
    habits: Habit[];
    history: DailyLog[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ habits, history }) => {
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
        const date = subDays(new Date(), i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const log = history.find(l => l.date === dateStr);
        return {
            date,
            dateStr,
            completedIds: log?.completedHabitIds || []
        };
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {last7Days.map((day) => {
                const completionRate = habits.length > 0
                    ? Math.round((day.completedIds.length / habits.length) * 100)
                    : 0;

                return (
                    <div key={day.dateStr} className="glass" style={{ padding: '1.2rem', borderRadius: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div>
                                <div style={{ fontWeight: 600 }}>
                                    {isSameDay(day.date, new Date()) ? 'Today' : format(day.date, 'EEEE')}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {format(day.date, 'MMM do')}
                                </div>
                            </div>
                            <div style={{
                                padding: '0.4rem 0.8rem',
                                borderRadius: '1rem',
                                backgroundColor: completionRate === 100 ? 'var(--success)' : 'rgba(255,255,255,0.05)',
                                fontSize: '0.8rem',
                                fontWeight: 600
                            }}>
                                {completionRate}%
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {habits.map(habit => {
                                const isDone = day.completedIds.includes(habit.id);
                                return (
                                    <div
                                        key={habit.id}
                                        style={{
                                            width: '2rem',
                                            height: '2rem',
                                            borderRadius: '0.5rem',
                                            display: 'flex',
                                            align_items: 'center',
                                            justifyContent: 'center',
                                            background: isDone ? habit.color : 'rgba(255,255,255,0.05)',
                                            opacity: isDone ? 1 : 0.3,
                                            fontSize: '1rem'
                                        }}
                                        title={habit.name}
                                    >
                                        {habit.icon}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

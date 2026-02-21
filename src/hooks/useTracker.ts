import { format } from 'date-fns';
import { Habit, DailyLog } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useTracker() {
    const [habits, setHabits] = useLocalStorage<Habit[]>('habits', []);
    const [history, setHistory] = useLocalStorage<DailyLog[]>('history', []);

    const getLogForDate = (date: string) => {
        return history.find((log) => log.date === date) || { date, completedHabitIds: [] };
    };

    const toggleHabit = (habitId: string, date: string) => {
        const existingLogIndex = history.findIndex((log) => log.date === date);

        if (existingLogIndex > -1) {
            const log = history[existingLogIndex];
            const isCompleted = log.completedHabitIds.includes(habitId);
            const newCompleted = isCompleted
                ? log.completedHabitIds.filter((id) => id !== habitId)
                : [...log.completedHabitIds, habitId];

            const newHistory = [...history];
            newHistory[existingLogIndex] = { ...log, completedHabitIds: newCompleted };
            setHistory(newHistory);
        } else {
            setHistory([...history, { date, completedHabitIds: [habitId] }]);
        }
    };

    const addHabit = (name: string, icon: string, color: string) => {
        const newHabit: Habit = {
            id: crypto.randomUUID(),
            name,
            icon,
            color,
            createdAt: Date.now(),
        };
        setHabits([...habits, newHabit]);
    };

    const deleteHabit = (id: string) => {
        setHabits(habits.filter((h) => h.id !== id));
        // Optional: Clean up history? Maybe keep it for better analytics if it was ever completed.
    };

    return {
        habits,
        history,
        getLogForDate,
        toggleHabit,
        addHabit,
        deleteHabit,
    };
}

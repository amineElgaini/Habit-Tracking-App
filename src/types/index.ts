export interface Habit {
    id: string;
    name: string;
    icon: string;
    color: string;
    createdAt: number;
}

export interface DailyLog {
    date: string; // YYYY-MM-DD
    completedHabitIds: string[];
}

import { Check } from 'lucide-react';
import { Habit } from '../types';
import { motion } from 'framer-motion';

interface HabitCardProps {
    habit: Habit;
    isCompleted: boolean;
    onToggle: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, isCompleted, onToggle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            className="habit-card glass"
            onClick={onToggle}
        >
            <div className="habit-icon-wrapper" style={{ backgroundColor: `${habit.color}20`, color: habit.color }}>
                <span style={{ fontSize: '1.5rem' }}>{habit.icon}</span>
            </div>

            <div className="habit-info">
                <div className="habit-name">{habit.name}</div>
                <div className="habit-status">
                    {isCompleted ? 'Goal reached!' : 'Daily goal'}
                </div>
            </div>

            <div className={`check-container ${isCompleted ? 'checked' : ''}`}>
                {isCompleted && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={18} /></motion.div>}
            </div>
        </motion.div>
    );
};

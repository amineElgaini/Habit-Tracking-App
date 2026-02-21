import { Plus, Check, X } from 'lucide-react';
import React, { useState } from 'react';
import { Habit } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (name: string, icon: string, color: string) => void;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
const ICONS = ['🔥', '💧', '🏃', '📚', '🧘', '🍎', '💻', '🎸', '🌱', '⚽'];

export const AddHabitModal: React.FC<ModalProps> = ({ isOpen, onClose, onAdd }) => {
    const [name, setName] = useState('');
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);
    const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name, selectedIcon, selectedColor);
        setName('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal-content"
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2>New Habit</h2>
                            <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <span className="input-label">HABIT NAME</span>
                                <input
                                    className="text-input"
                                    placeholder="e.g. Read 10 pages"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="input-group">
                                <span className="input-label">ICON</span>
                                <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                    {ICONS.map(icon => (
                                        <div
                                            key={icon}
                                            onClick={() => setSelectedIcon(icon)}
                                            style={{
                                                fontSize: '1.5rem',
                                                cursor: 'pointer',
                                                padding: '0.5rem',
                                                borderRadius: '0.5rem',
                                                background: selectedIcon === icon ? 'rgba(255,255,255,0.1)' : 'transparent'
                                            }}
                                        >
                                            {icon}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="input-group">
                                <span className="input-label">COLOR</span>
                                <div className="color-grid">
                                    {COLORS.map(color => (
                                        <div
                                            key={color}
                                            className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setSelectedColor(color)}
                                        />
                                    ))}
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                Create Habit
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

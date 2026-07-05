import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Goals = () => {
    const { goals, addGoal, processGoal, deleteGoal } = useContext(AppContext);
    const [title, setTitle] = useState('');
    const [target, setTarget] = useState('');

    const handleAddGoal = () => {
        const targetValue = parseInt(target, 10);
        if (!title.trim() || isNaN(targetValue) || targetValue <= 0) return;
        addGoal({ title, target: targetValue });
        setTitle('');
        setTarget('');
    };

    return (
        <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0, paddingBottom: 0 }}>Goals Page Layout</h2>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Goal Title..." 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="Target Amount" 
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        style={{ width: '130px' }} 
                    />
                    <button className="btn" onClick={handleAddGoal}>+ Add Goal</button>
                </div>
            </div>

            <h3 style={{ marginTop: '30px' }}>Set Weekly Goals</h3>

            <div className="goals-list">
                {goals.map(goal => {
                    const percentage = Math.min(100, (goal.current / goal.target) * 100);
                    return (
                        <div key={goal.id} className="goal-item">
                            <div className="progress-label" style={{ alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ fontSize: '1.1rem' }}><strong>Goal:</strong> {goal.title}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <span style={{ fontWeight: 'bold', color: percentage >= 100 ? 'var(--accent-teal)' : 'var(--text-primary)' }}>
                                        {goal.current} / {goal.target}
                                    </span>
                                    {percentage < 100 && (
                                        <button onClick={() => processGoal(goal.id, 1)} style={{ background: 'var(--accent-blue)', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                                    )}
                                    <button onClick={() => deleteGoal(goal.id)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer', outline: 'none', fontWeight: 'bold', fontSize: '1.2rem', marginLeft: '10px' }} title="Delete Goal">×</button>
                                </div>
                            </div>
                            <div className="progress-bar-container" style={{ marginTop: '5px' }}>
                                <div className="progress-bar" style={{ width: `${percentage}%`, backgroundColor: percentage >= 100 ? 'var(--accent-teal)' : 'var(--accent-pink)' }}></div>
                            </div>
                        </div>
                    );
                })}
                {goals.length === 0 && (
                    <p style={{ color: 'var(--text-secondary)' }}>No goals set for this week.</p>
                )}
            </div>
        </div>
    );
};

export default Goals;

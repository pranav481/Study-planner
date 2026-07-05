import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Progress = () => {
    const { progressList, addProgressSubject, updateProgress, deleteProgressSubject } = useContext(AppContext);
    const [newSubject, setNewSubject] = useState('');

    const handleAddSubject = () => {
        if (!newSubject.trim()) return;
        addProgressSubject({ name: newSubject, percentage: 0 });
        setNewSubject('');
    };

    const handleSliderChange = (id, value) => {
        updateProgress(id, parseInt(value, 10));
    };

    return (
        <div>
            <h2>Progress Tracker</h2>

            <div className="card">
                <h3>Subject-wise Progress Bars</h3>

                <div className="progress-list" style={{ marginTop: '20px' }}>
                    {progressList.map(subject => (
                        <div key={subject.id} className="progress-item">
                            <div className="progress-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: '500' }}>{subject.name}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ color: subject.color || 'var(--text-primary)', fontWeight: 'bold' }}>{subject.percentage}%</span>
                                    <button onClick={() => deleteProgressSubject(subject.id)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer', outline: 'none', fontWeight: 'bold', fontSize: '1.2rem' }} title="Delete Subject">×</button>
                                </div>
                            </div>
                            <div className="progress-bar-container" style={{ marginBottom: '8px' }}>
                                <div className="progress-bar" style={{ width: `${subject.percentage}%`, backgroundColor: subject.color || 'var(--accent-blue)', height: '12px', transition: 'width 0.3s' }}></div>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={subject.percentage} 
                                onChange={(e) => handleSliderChange(subject.id, e.target.value)}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        </div>
                    ))}
                    {progressList.length === 0 && (
                        <p style={{ color: 'var(--text-secondary)' }}>No subjects added to track progress.</p>
                    )}
                </div>

                <div style={{ marginTop: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input 
                        type="text" 
                        placeholder="New Subject..." 
                        value={newSubject}
                        onChange={(e) => setNewSubject(e.target.value)}
                    />
                    <button className="btn" onClick={handleAddSubject}>+ Add New Subject</button>
                </div>
            </div>

            <br />

            <div className="card">
                <h3>Average Completion Rate</h3>
                <p style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', margin: '0', fontWeight: 'bold' }}>
                    {progressList.length > 0 
                        ? Math.round(progressList.reduce((acc, curr) => acc + curr.percentage, 0) / progressList.length) + '%' 
                        : '0%'}
                </p>
            </div>
        </div>
    );
};

export default Progress;

import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Planner = () => {
    const { planner, addPlannerSlot, deletePlannerSlot } = useContext(AppContext);
    const [subject, setSubject] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [selectedDay, setSelectedDay] = useState('Mon');
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    const handleAddSlot = () => {
        if (!subject.trim() || !startTime || !endTime) return;
        
        // Format the time range string
        const formattedTime = `${startTime} - ${endTime}`;
        addPlannerSlot({ subject, time: formattedTime, day: selectedDay });
        
        setSubject('');
        setStartTime('');
        setEndTime('');
    };

    return (
        <div>
            <div className="planner-header">
                <h2 style={{ margin: 0, paddingBottom: 0 }}>Weekly Study Planner</h2>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input 
                        type="text" 
                        placeholder="Subject..." 
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <input 
                            type="time" 
                            title="Start Time"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            style={{ cursor: 'pointer' }} 
                        />
                        <span style={{ color: 'var(--text-secondary)' }}>to</span>
                        <input 
                            type="time" 
                            title="End Time"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            style={{ cursor: 'pointer' }} 
                        />
                    </div>
                    <button className="btn" onClick={handleAddSlot}>+ Add Slot</button>
                </div>
            </div>

            <div className="days-row">
                {daysOfWeek.map(day => (
                    <span 
                        key={day} 
                        className={`day-tab ${selectedDay === day ? 'active' : ''}`} 
                        onClick={() => setSelectedDay(day)}
                    >
                        {day}
                    </span>
                ))}
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table className="planner-table">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Time Slot</th>
                            <th style={{ textAlign: 'center' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {planner.filter(slot => slot.day === selectedDay).map(slot => (
                            <tr key={slot.id}>
                                <td style={{ fontWeight: '500' }}>{slot.subject}</td>
                                <td>{slot.time}</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button onClick={() => deletePlannerSlot(slot.id)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer', fontWeight: 'bold' }}>Remove</button>
                                </td>
                            </tr>
                        ))}
                        {planner.filter(slot => slot.day === selectedDay).length === 0 && (
                            <tr>
                                <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No study slots aligned for {selectedDay}.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Planner;

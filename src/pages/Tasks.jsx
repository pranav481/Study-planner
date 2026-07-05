import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Tasks = () => {
    const { tasks, addTask, toggleTask, deleteTask } = useContext(AppContext);
    const [taskName, setTaskName] = useState('');
    const [deadline, setDeadline] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleAddTask = () => {
        if (!taskName.trim()) return;
        addTask({ name: taskName, deadline: deadline || 'No deadline', priority });
        setTaskName('');
        setDeadline('');
        setPriority('Medium');
    };

    return (
        <div>
            <h2>Task Manager</h2>

            <div className="task-header">
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1 }}>
                    <input 
                        type="text" 
                        placeholder="Task summary..." 
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                        style={{ flex: '1', minWidth: '200px' }} 
                    />
                    <input 
                        type="date" 
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        style={{ width: '150px', cursor: 'pointer' }} 
                    />
                    <select 
                        value={priority} 
                        onChange={(e) => setPriority(e.target.value)}
                        style={{ 
                            background: 'rgba(0, 0, 0, 0.2)', 
                            border: '1px solid var(--border-subtle)', 
                            color: 'var(--text-primary)', 
                            borderRadius: '8px', 
                            padding: '0.8rem 1rem' 
                        }}
                    >
                        <option value="High" style={{ color: 'black' }}>High</option>
                        <option value="Medium" style={{ color: 'black' }}>Medium</option>
                        <option value="Low" style={{ color: 'black' }}>Low</option>
                    </select>
                </div>
                <button className="btn" onClick={handleAddTask} style={{ marginLeft: '10px' }}>+ Add task</button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table className="task-table">
                    <thead>
                        <tr>
                            <th>Task Name</th>
                            <th>Deadline</th>
                            <th>Priority</th>
                            <th style={{ textAlign: 'center' }}>Done</th>
                            <th style={{ textAlign: 'center' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map(task => (
                            <tr key={task.id} style={{ opacity: task.done ? 0.6 : 1, textDecoration: task.done ? 'line-through' : 'none' }}>
                                <td>{task.name}</td>
                                <td>{task.deadline}</td>
                                <td>
                                    <span style={{ 
                                        color: task.priority === 'High' ? 'var(--accent-pink)' : task.priority === 'Medium' ? '#f39c12' : '#2ecc71', 
                                        fontWeight: '600' 
                                    }}>{task.priority}</span>
                                </td>
                                <td style={{ textAlign: 'center' }}>
                                    <input 
                                        type="checkbox" 
                                        checked={task.done} 
                                        onChange={() => toggleTask(task.id)}
                                        style={{ cursor: 'pointer', transform: 'scale(1.2)' }}
                                    />
                                </td>
                                <td style={{ textAlign: 'center' }}>
                                    <button onClick={() => deleteTask(task.id)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {tasks.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No tasks found. Add one above!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Tasks;

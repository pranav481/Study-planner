import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { tasks, goals } = useContext(AppContext);

    const pendingTasks = tasks.filter(t => !t.done);
    const tasksToShow = pendingTasks.slice(0, 3);
    const deadlinesToShow = pendingTasks.filter(t => t.deadline !== 'No deadline').slice(0, 3);

    const primaryGoal = goals.length > 0 ? goals[0] : null;

    return (
        <div>
            <h2>Dashboard Overview</h2>

            <div className="dashboard-grid">
                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--accent-blue)', paddingBottom: '10px' }}>Active Tasks</h3>
                    <ul style={{ paddingLeft: '20px' }}>
                        {tasksToShow.map(task => (
                            <li key={task.id} style={{ marginBottom: '10px' }}>{task.name} <span style={{ color: 'var(--text-secondary)', fontSize: '0.85em' }}>({task.priority})</span></li>
                        ))}
                    </ul>
                    {tasksToShow.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No pending tasks! 🎉</p>}
                    <Link to="/tasks" style={{ display: 'inline-block', marginTop: '10px', fontSize: '0.9em', color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 'bold' }}>View All Tasks →</Link>
                </div>

                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--accent-teal)', paddingBottom: '10px' }}>Upcoming Deadlines</h3>
                    <ul style={{ paddingLeft: '20px' }}>
                        {deadlinesToShow.map(task => (
                            <li key={task.id} style={{ marginBottom: '10px' }}>
                                {task.name} <strong style={{ color: 'var(--accent-pink)' }}>(Due: {task.deadline})</strong>
                            </li>
                        ))}
                    </ul>
                    {deadlinesToShow.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No upcoming deadlines. Relax!</p>}
                </div>

                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--accent-pink)', paddingBottom: '10px' }}>Primary Goal Progress</h3>
                    
                    {primaryGoal ? (
                        <>
                            <div className="progress-label" style={{ marginTop: '15px' }}>
                                <span>{primaryGoal.title}</span>
                                <span style={{ fontWeight: 'bold' }}>{primaryGoal.current} / {primaryGoal.target}</span>
                            </div>
                            <div className="progress-bar-container">
                                <div className="progress-bar" style={{ 
                                    width: `${Math.min(100, (primaryGoal.current / primaryGoal.target) * 100)}%`
                                }}></div>
                            </div>
                        </>
                    ) : (
                        <p style={{ marginTop: '15px', color: 'var(--text-secondary)' }}>No goals set yet.</p>
                    )}
                    <Link to="/goals" style={{ display: 'inline-block', marginTop: '20px', fontSize: '0.9em', color: 'var(--accent-teal)', textDecoration: 'none', fontWeight: 'bold' }}>Manage Goals →</Link>
                </div>
            </div>

            <div className="overview-section card" style={{ marginTop: '30px' }}>
                <h3 style={{ marginTop: 0 }}>Quick Status</h3>
                <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '15px' }}>
                    <p style={{ margin: 0 }}><strong>Total Pending Tasks:</strong> {pendingTasks.length}</p>
                    <p style={{ margin: 0 }}><strong>Completed Tasks:</strong> {tasks.length - pendingTasks.length}</p>
                    <p style={{ margin: 0 }}><strong>Active Goals:</strong> {goals.length}</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

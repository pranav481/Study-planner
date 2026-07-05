import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

    const [tasks, setTasks] = useState([
        { id: 1, name: 'Assignment 1', deadline: '20 Feb', priority: 'High', done: false },
        { id: 2, name: 'Lab work', deadline: '22 Feb', priority: 'Medium', done: false }
    ]);
    const addTask = (task) => setTasks([...tasks, { id: Date.now(), ...task, done: false }]);
    const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));


    const [notes, setNotes] = useState([
        { id: 1, title: 'Biology Chapter 5', content: 'Cell structure and functions: Nucleus controls cell activities. Mitochondria is the powerhouse.', color: '#f1c40f' },
        { id: 2, title: 'Math Formulas', content: 'Area of circle = πr²\nQuadratic equation: -b ± √(b² - 4ac) / 2a', color: '#3498db' }
    ]);
    const addNote = (note) => {
        const colors = ['#f1c40f', '#3498db', '#e74c3c', '#2ecc71', '#9b59b6'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        setNotes([...notes, { id: Date.now(), ...note, color: randomColor }]);
    };
    const deleteNote = (id) => setNotes(notes.filter(n => n.id !== id));


    const [goals, setGoals] = useState([
        { id: 1, title: 'Study 20 Hours', target: 20, current: 15 },
        { id: 2, title: 'Complete 5 Assignments', target: 5, current: 3 }
    ]);
    const addGoal = (goal) => setGoals([...goals, { id: Date.now(), ...goal, current: 0 }]);
    const processGoal = (id, amount) => setGoals(goals.map(g => g.id === id ? { ...g, current: Math.min(g.target, g.current + amount) } : g));
    const deleteGoal = (id) => setGoals(goals.filter(g => g.id !== id));


    const [planner, setPlanner] = useState([
        { id: 1, subject: 'Mathematics', time: '09:00 AM - 10:30 AM', day: 'Mon' },
        { id: 2, subject: 'Physics', time: '11:00 AM - 12:30 PM', day: 'Tue' },
        { id: 3, subject: 'Literature', time: '02:00 PM - 03:00 PM', day: 'Wed' }
    ]);
    const addPlannerSlot = (slot) => setPlanner([...planner, { id: Date.now(), ...slot }]);
    const deletePlannerSlot = (id) => setPlanner(planner.filter(p => p.id !== id));

    
    const [progressList, setProgressList] = useState([
        { id: 1, name: 'Maths', percentage: 60, color: '#007bff' },
        { id: 2, name: 'DSA', percentage: 80, color: '#1f9c3c' }
    ]);
    const addProgressSubject = (subject) => {
        const colors = ['#007bff', '#1f9c3c', '#e74c3c', '#f39c12', '#9b59b6'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        setProgressList([...progressList, { id: Date.now(), ...subject, color: randomColor }]);
    };
    const updateProgress = (id, percentage) => setProgressList(progressList.map(p => p.id === id ? { ...p, percentage: percentage } : p));
    const deleteProgressSubject = (id) => setProgressList(progressList.filter(p => p.id !== id));

    return (
        <AppContext.Provider value={{
            tasks, addTask, toggleTask, deleteTask,
            notes, addNote, deleteNote,
            goals, addGoal, processGoal, deleteGoal,
            planner, addPlannerSlot, deletePlannerSlot,
            progressList, addProgressSubject, updateProgress, deleteProgressSubject
        }}>
            {children}
        </AppContext.Provider>
    );
};

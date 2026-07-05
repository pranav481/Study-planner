import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Notes = () => {
    const { notes, addNote, deleteNote } = useContext(AppContext);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleAddNote = () => {
        if (!title.trim() || !content.trim()) return;
        addNote({ title, content });
        setTitle('');
        setContent('');
    };

    return (
        <div>
            <h2>Notes Manager</h2>

            <div className="note-form">
                <h3 style={{ marginTop: 0 }}>Add New Note</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label>Title:</label>
                    <input 
                        type="text" 
                        placeholder="Enter note title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <label>Content:</label>
                    <textarea 
                        rows="5" 
                        placeholder="Enter note content here..." 
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        style={{ resize: 'vertical' }}
                    ></textarea>

                    <button className="btn" onClick={handleAddNote} style={{ alignSelf: 'flex-start', marginTop: '10px' }}>Save Note</button>
                </div>
            </div>

            <h3 style={{ marginTop: '2rem' }}>Saved Notes List</h3>
            <div className="notes-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '15px' }}>
                {notes.map(note => (
                    <div key={note.id} className="note-card" style={{ borderLeft: `6px solid ${note.color}`, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginTop: 0 }}>{note.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flexGrow: 1, whiteSpace: 'pre-wrap' }}>{note.content}</p>
                        <button onClick={() => deleteNote(note.id)} style={{ alignSelf: 'flex-end', background: 'transparent', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>Delete</button>
                    </div>
                ))}
                {notes.length === 0 && (
                    <p style={{ color: 'var(--text-secondary)' }}>No notes saved yet.</p>
                )}
            </div>
        </div>
    );
};

export default Notes;

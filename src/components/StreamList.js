import React, { useState, useEffect } from 'react';
import { FiEdit2, FiTrash2, FiCheckCircle, FiSave, FiX } from 'react-icons/fi';
import './StreamList.css';

export default function StreamList() {
  const [input, setInput] = useState('');
  
  // --- LOCAL STORAGE IMPLEMENTATION ---
  // Initialize items by checking localStorage first
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('streamList_data');
    return savedItems ? JSON.parse(savedItems) : [];
  });

  // Automatically save to localStorage whenever the 'items' array changes
  useEffect(() => {
    localStorage.setItem('streamList_data', JSON.stringify(items));
    console.log('Local Storage updated with', items.length, 'items');
  }, [items]);
  // ------------------------------------

  const [isEditing, setIsEditing] = useState(null);
  const [editText, setEditText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!input.trim()) return;

    const newItem = {
      id: Date.now(),
      text: input.trim(),
      completed: false
    };

    setItems([newItem, ...items]);
    setInput('');
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const toggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const startEdit = (item) => {
    setIsEditing(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, text: editText } : item
    ));
    setIsEditing(null);
  };

  return (
    <div className="container streamlist-root">
      <h1>StreamList</h1>
      
      <form onSubmit={handleSubmit} className="streamlist-form">
        <input 
          type="text" 
          placeholder="Enter movie or show..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="streamlist-input"
        />
        <button type="submit" className="streamlist-button">Add to List</button>
      </form>

      <section className="streamlist-items">
        <h2>Your Entries</h2>
        {items.length === 0 ? (
          <p className="muted">No entries yet — add something above.</p>
        ) : (
          <ul className="list-unstyled">
            {items.map((item) => (
              <li key={item.id} className={`list-item ${item.completed ? 'completed-row' : ''}`}>
                
                {isEditing === item.id ? (
                  <div className="edit-container">
                    <input 
                      type="text" 
                      value={editText} 
                      onChange={(e) => setEditText(e.target.value)} 
                      className="edit-input"
                    />
                    <FiSave className="icon save" onClick={() => saveEdit(item.id)} />
                    <FiX className="icon cancel" onClick={() => setIsEditing(null)} />
                  </div>
                ) : (
                  <>
                    <span className="item-text" onClick={() => toggleComplete(item.id)}>
                      {item.text}
                    </span>
                    <div className="item-actions">
                      <FiCheckCircle 
                        className={`icon ${item.completed ? 'check-active' : ''}`} 
                        onClick={() => toggleComplete(item.id)} 
                        title="Complete"
                      />
                      <FiEdit2 
                        className="icon edit" 
                        onClick={() => startEdit(item)} 
                        title="Edit"
                      />
                      <FiTrash2 
                        className="icon delete" 
                        onClick={() => deleteItem(item.id)} 
                        title="Delete"
                      />
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
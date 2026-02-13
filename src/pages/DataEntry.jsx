import { useState } from 'react';
import { auth } from "../firebase"; // adjust path if needed

export default function DataEntry({ onAdd }) {
  const [formData, setFormData] = useState({ title: '', location: '', price: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Send to MongoDB via our Backend Server [cite: 17]
    await fetch('http://localhost:5000/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    
    // ALSO update Firebase for Real-time sync requirement [cite: 5, 18]
    // (Add your Firebase setDoc code here)
    
    onAdd(formData); 
};

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#2c3e50' }}>New Listing</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Property Title" style={inputStyle} 
          onChange={(e) => setFormData({...formData, title: e.target.value})} />
        <input type="text" placeholder="Location" style={inputStyle} 
          onChange={(e) => setFormData({...formData, location: e.target.value})} />
        <input type="text" placeholder="Price (e.g. $500,000)" style={inputStyle} 
          onChange={(e) => setFormData({...formData, price: e.target.value})} />
        <button type="submit" style={saveBtnStyle}>Save Property</button>
      </form>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' };
const saveBtnStyle = { padding: '12px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }; 
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DataEntry from './pages/DataEntry';
import { auth } from './firebase'; // Ensure this matches your firebase.js filename
import { onAuthStateChanged, signOut } from "firebase/auth";

function App() {
  // 1. Mandatory State for GUI Navigation 
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  // 2. Data Storage (Will eventually connect to MongoDB) [cite: 17, 23]
  const [properties, setProperties] = useState([
    { id: 1, title: "Initial Sample Property", location: "Mumbai", price: "₹50,00,000" }
  ]);

  // 3. Firebase Auth Observer (Requirement: Authentication & Security) [cite: 7, 16]
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setCurrentPage('dashboard');
      } else {
        setUser(null);
        setCurrentPage('login');
      }
    });
    return () => unsubscribe();
  }, []);

  // 4. CRUD Logic: Create (Requirement: Data insertion) [cite: 4, 17]
  const addProperty = (newProp) => {
    const propertyWithId = { ...newProp, id: Date.now() };
    setProperties([...properties, propertyWithId]);
    setCurrentPage('dashboard'); // Auto-navigate after successful entry 
  };

  // 5. CRUD Logic: Delete (Requirement: Data deletion) [cite: 4, 17]
  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Navigation Bar: Only visible when logged in [cite: 31, 34] */}
      {user && (
        <nav style={{ background: '#1a73e8', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>RealEstate Pro Admin</div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button onClick={() => setCurrentPage('dashboard')} style={navLinkStyle}>Dashboard</button>
            <button onClick={() => setCurrentPage('entry')} style={navLinkStyle}>Add Listing</button>
            <button onClick={handleLogout} style={{ ...navLinkStyle, color: '#ffdad6' }}>Logout</button>
          </div>
        </nav>
      )}

      {/* Main Content Area: Screen Switching Logic  */}
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {currentPage === 'login' && (
          <Login onLogin={() => setCurrentPage('dashboard')} />
        )}
        
        {currentPage === 'dashboard' && (
          <Dashboard properties={properties} onDelete={deleteProperty} />
        )}
        
        {currentPage === 'entry' && (
          <DataEntry onAdd={addProperty} />
        )}
      </main>
    </div>
  );
}

// Simple internal styles
const navLinkStyle = { 
  background: 'none', 
  border: 'none', 
  color: 'white', 
  cursor: 'pointer', 
  fontSize: '1rem',
  fontWeight: '500'
};

export default App;
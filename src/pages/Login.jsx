import { useState } from 'react';
import { auth } from '../firebase'; // Import the auth instance we created
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "firebase/auth";

export default function Login({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegistering) {
        // Firebase Registration [cite: 16, 27]
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Registration Successful!");
      } else {
        // Firebase Login [cite: 16, 27]
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin(); // Move to Dashboard on success
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ border: '1px solid #ddd', padding: '40px', borderRadius: '10px', display: 'inline-block', backgroundColor: 'white', width: '300px' }}>
        <h2 style={{ color: '#007bff' }}>{isRegistering ? 'Register' : 'Login'}</h2>
        
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="email" placeholder="Email" required style={inputStyle} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" required style={inputStyle} onChange={(e) => setPassword(e.target.value)} />
          
          <button type="submit" style={buttonStyle}>
            {isRegistering ? 'Create Admin Account' : 'Login to Portal'}
          </button>
        </form>

        {error && <p style={{ color: 'red', fontSize: '0.8rem', marginTop: '10px' }}>{error}</p>}

        <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          {isRegistering ? 'Already have an account?' : 'New Admin?'} 
          <span onClick={() => setIsRegistering(!isRegistering)} style={{ color: '#007bff', cursor: 'pointer', fontWeight: 'bold' }}>
            {isRegistering ? ' Sign In' : ' Register Now'}
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ccc' };
const buttonStyle = { padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
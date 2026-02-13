import { auth } from "../firebase"; // adjust path if needed
// Update your table in src/pages/Dashboard.jsx
export default function Dashboard({ properties, onDelete }) {
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <h1>Inventory Overview</h1>
      {/* ... stats cards code ... */}

      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee', textAlign: 'left' }}>
            <th style={cellStyle}>Title</th>
            <th style={cellStyle}>Location</th>
            <th style={cellStyle}>Price</th>
            <th style={cellStyle}>Actions</th> {/* New Column */}
          </tr>
        </thead>
        <tbody>
          {properties.map((prop) => (
            <tr key={prop.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={cellStyle}>{prop.title}</td>
              <td style={cellStyle}>{prop.location}</td>
              <td style={cellStyle}>{prop.price}</td>
              <td style={cellStyle}>
                <button 
                  onClick={() => onDelete(prop.id)} 
                  style={deleteBtnStyle}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cellStyle = { padding: '10px' };
const deleteBtnStyle = { 
  padding: '5px 10px', 
  backgroundColor: '#ff7675', 
  color: 'white', 
  border: 'none', 
  borderRadius: '4px', 
  cursor: 'pointer' 
};
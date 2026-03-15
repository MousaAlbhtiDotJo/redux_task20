import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearHistory } from '../redux/counterSlice';

const History = () => {
  const history = useSelector((state) => state.counter.history);
  const dispatch = useDispatch();

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginTop: '20px', fontFamily: 'Arial' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h4 style={{ margin: 0 }}>Action History</h4>
        <button
          style={{ backgroundColor: history.length === 0 ? 'pink' : 'red', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '5px', cursor: history.length === 0 ? 'not-allowed' : 'pointer' }}
          onClick={() => dispatch(clearHistory())}
          disabled={history.length === 0}
        >
          Clear History
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, maxHeight: '250px', overflowY: 'auto' }}>
        {history.length === 0 ? (
          <li style={{ textAlign: 'center', color: 'gray', padding: '20px' }}>No actions yet.</li>
        ) : (
          history.map((item, index) => {
            
            let badgeColor = 'gray'; 
            if (item.value > 0) badgeColor = 'green'; 
            if (item.value < 0) badgeColor = 'red';   

            return (
              <li key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 5px', borderBottom: '1px solid #eee' }}>
                <span style={{ fontWeight: 'bold' }}>{item.action}</span>
                
                <span style={{ backgroundColor: badgeColor, color: 'white', padding: '3px 10px', borderRadius: '12px', fontSize: '14px', fontWeight: 'bold' }}>
                  {item.value > 0 ? `+${item.value}` : item.value}
                </span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default History;
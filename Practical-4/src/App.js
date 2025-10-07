import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h2>Count: {count}</h2>
      <div>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(count + 5)}>Increment 5</button>
      </div>

      <h2 style={{ marginTop: '40px' }}>Welcome to CHARUSAT!!!</h2>

      <div style={{ marginTop: '20px' }}>
        <label>
          First Name: &nbsp;
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </label>
        <br /><br />
        <label>
          Last Name: &nbsp;
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>
        <br /><br />
        <p>First Name: {firstName}</p>
        <p>Last Name: {lastName}</p>
      </div>
    </div>
  );
}

export default App;

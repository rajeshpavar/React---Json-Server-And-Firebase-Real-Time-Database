import React, { useState } from 'react';
import UserTable from './components/UserTable';
import JsonServerCRUD from './components/JsonServerCRUD';
import FirebaseAuth from './components/FirebaseAuth';
import FirebaseCRUD from './components/FirebaseCRUD';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('task1');

  return (
    <div className="App">
      <header style={{ backgroundColor: '#282c34', padding: '20px', color: 'white' }}>
        <h1>React JSON Server & Firebase Tasks</h1>
        <nav style={{ marginTop: '10px' }}>
          <button 
            onClick={() => setActiveTab('task1')}
            style={{ 
              margin: '5px', 
              padding: '10px 20px', 
              backgroundColor: activeTab === 'task1' ? '#61dafb' : '#333',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Task 1: Public API & JSON Server
          </button>
          <button 
            onClick={() => setActiveTab('task2')}
            style={{ 
              margin: '5px', 
              padding: '10px 20px', 
              backgroundColor: activeTab === 'task2' ? '#61dafb' : '#333',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Task 2: Firebase Auth & CRUD
          </button>
          <button 
            onClick={() => setActiveTab('task3')}
            style={{ 
              margin: '5px', 
              padding: '10px 20px', 
              backgroundColor: activeTab === 'task3' ? '#61dafb' : '#333',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Task 3: Loading & Error States
          </button>
        </nav>
      </header>

      <main style={{ padding: '20px' }}>
        {activeTab === 'task1' && (
          <div>
            <UserTable />
            <hr style={{ margin: '40px 0' }} />
            <JsonServerCRUD />
          </div>
        )}

        {activeTab === 'task2' && (
          <div>
            <FirebaseAuth />
            <hr style={{ margin: '40px 0' }} />
            <FirebaseCRUD />
          </div>
        )}

        {activeTab === 'task3' && (
          <div>
            <h2>Loading States and Error Handling Demo</h2>
            <p>All components above demonstrate loading spinners and error handling.</p>
            <UserTable />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
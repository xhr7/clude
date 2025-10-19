import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { FeedbackForm } from './pages/FeedbackForm';
import { FeedbackList } from './pages/FeedbackList';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'form' | 'list'>('form');

  const handleSuccess = () => {
    alert('Feedback submitted successfully!');
    setCurrentPage('list');
  };

  return (
    <div>
      <nav
        style={{
          backgroundColor: '#333',
          padding: '15px',
          color: 'white',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '20px' }}>
          <button
            onClick={() => setCurrentPage('form')}
            style={{
              padding: '8px 16px',
              backgroundColor: currentPage === 'form' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Submit Feedback
          </button>
          <button
            onClick={() => setCurrentPage('list')}
            style={{
              padding: '8px 16px',
              backgroundColor: currentPage === 'list' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            View Feedback
          </button>
        </div>
      </nav>

      <main>
        {currentPage === 'form' && <FeedbackForm onSuccess={handleSuccess} />}
        {currentPage === 'list' && <FeedbackList />}
      </main>

      <footer style={{ textAlign: 'center', padding: '20px', color: '#666', marginTop: '40px' }}>
        <p>⚠️ This application contains intentional security weaknesses for educational purposes</p>
      </footer>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

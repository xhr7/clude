import React, { useEffect, useState } from 'react';
import { getFeedback, Feedback } from '../services/api';

export const FeedbackList: React.FC = () => {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadFeedback = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getFeedback();
      setFeedbackList(data);
    } catch (err: any) {
      // INTENTIONAL: Displays verbose error messages from server
      setError(err.message || 'Failed to load feedback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Feedback List</h2>
        <button
          onClick={loadFeedback}
          style={{
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Refresh
        </button>
      </div>

      {loading && <p>Loading feedback...</p>}

      {error && (
        <div style={{ color: 'red', marginBottom: '15px', padding: '10px', border: '1px solid red' }}>
          Error: {error}
        </div>
      )}

      {!loading && feedbackList.length === 0 && (
        <p>No feedback submitted yet.</p>
      )}

      {!loading && feedbackList.length > 0 && (
        <div>
          {feedbackList.map((feedback) => (
            <div
              key={feedback.id}
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                marginBottom: '15px',
                borderRadius: '5px',
              }}
            >
              <div style={{ marginBottom: '10px' }}>
                {/* INTENTIONAL: Rendering raw message may lead to stored XSS */}
                {/* Using dangerouslySetInnerHTML without sanitization */}
                <div dangerouslySetInnerHTML={{ __html: feedback.message }} />
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                <strong>Rating:</strong> {feedback.rating} | <strong>Date:</strong>{' '}
                {new Date(feedback.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

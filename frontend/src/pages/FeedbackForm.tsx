import React, { useState } from 'react';
import { submitFeedback } from '../services/api';

interface FeedbackFormProps {
  onSuccess: () => void;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSuccess }) => {
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // INTENTIONAL: Weak client-side validation - parseInt allows invalid values
      // INTENTIONAL: No range checking on rating (should be 1-5)
      const parsedRating = parseInt(rating);

      // INTENTIONAL: Minimal validation allows empty strings and NaN
      if (!message.trim()) {
        setError('Message is required');
        setLoading(false);
        return;
      }

      // INTENTIONAL: Only checks for NaN, not for valid range
      if (isNaN(parsedRating)) {
        setError('Rating must be a number');
        setLoading(false);
        return;
      }

      // INTENTIONAL: No input sanitization before sending to server
      await submitFeedback({
        message, // Raw message without sanitization
        rating: parsedRating, // Could be negative, zero, or > 5
      });

      setMessage('');
      setRating('');
      onSuccess();
    } catch (err: any) {
      // INTENTIONAL: Displays verbose error messages from server to user
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '5px' }}>
            Message:
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            style={{ width: '100%', padding: '8px' }}
            placeholder="Enter your feedback..."
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="rating" style={{ display: 'block', marginBottom: '5px' }}>
            Rating (1-5):
          </label>
          {/* INTENTIONAL: Using text input instead of select/number with constraints */}
          {/* This allows users to enter values outside 1-5 range */}
          <input
            type="text"
            id="rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            placeholder="Enter rating (1-5)"
          />
        </div>

        {/* INTENTIONAL: Error messages display verbose server errors */}
        {error && (
          <div style={{ color: 'red', marginBottom: '15px', padding: '10px', border: '1px solid red' }}>
            Error: {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

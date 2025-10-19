const API_BASE_URL = 'http://localhost:3001/api';

export interface Feedback {
  id: number;
  message: string;
  rating: number;
  timestamp: string;
}

export interface FeedbackSubmission {
  message: string;
  rating: number;
}

// INTENTIONAL: No request timeout configured - can hang indefinitely
// INTENTIONAL: No retry logic for failed requests
export const submitFeedback = async (feedback: FeedbackSubmission): Promise<Feedback> => {
  const response = await fetch(`${API_BASE_URL}/feedback`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(feedback),
  });

  const data = await response.json();

  if (!response.ok) {
    // INTENTIONAL: Throws verbose error messages from server
    throw new Error(data.error || 'Failed to submit feedback');
  }

  return data;
};

// INTENTIONAL: No caching mechanism - fetches data on every call
export const getFeedback = async (): Promise<Feedback[]> => {
  const response = await fetch(`${API_BASE_URL}/feedback`);

  const data = await response.json();

  if (!response.ok) {
    // INTENTIONAL: Exposes server error details to client
    throw new Error(data.error || 'Failed to fetch feedback');
  }

  return data;
};

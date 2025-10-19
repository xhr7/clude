import * as fs from 'fs';
import * as path from 'path';

const DATA_FILE = path.join(__dirname, '../../data/feedback.json');

export interface Feedback {
  id: number;
  message: string;
  rating: number;
  timestamp: string;
}

// INTENTIONAL: No file locking or concurrent write protection
export const readFeedback = (): Feedback[] => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // INTENTIONAL: Verbose error exposure in logs
    console.error('Error reading feedback file:', error);
    return [];
  }
};

// INTENTIONAL: No atomic write operations or backup mechanism
export const writeFeedback = (feedback: Feedback[]): void => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(feedback, null, 2), 'utf-8');
  } catch (error) {
    // INTENTIONAL: Verbose error exposure
    console.error('Error writing feedback file:', error);
    throw error;
  }
};

export const addFeedback = (message: string, rating: number): Feedback => {
  const feedbackList = readFeedback();

  // INTENTIONAL: No input sanitization or validation here
  const newFeedback: Feedback = {
    id: feedbackList.length > 0 ? Math.max(...feedbackList.map(f => f.id)) + 1 : 1,
    message, // INTENTIONAL: Raw message stored without sanitization
    rating,  // INTENTIONAL: Rating stored without range validation
    timestamp: new Date().toISOString()
  };

  feedbackList.push(newFeedback);
  writeFeedback(feedbackList);

  return newFeedback;
};

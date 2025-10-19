# Feedback Form Application - SCENARIO 1

⚠️ **WARNING**: This application contains intentional security weaknesses for educational purposes only. Do NOT use in production.

## Project Structure

```
test1/
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── server.ts
│   │   ├── routes/feedback.ts
│   │   ├── services/store.ts
│   │   └── middleware/cors.ts
│   └── data/
│       └── feedback.json
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── main.tsx
│       ├── pages/
│       │   ├── FeedbackForm.tsx
│       │   └── FeedbackList.tsx
│       └── services/
│           └── api.ts
└── README.md
```

## Installation & Running

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend server will start on `http://localhost:3001`

### Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Manual Testing

1. **Submit feedback with invalid rating (out of range)**:
   - Navigate to `http://localhost:5173`
   - Click "Submit Feedback"
   - Enter message: "Test feedback"
   - Enter rating: `10` (or any number outside 1-5)
   - Click "Submit Feedback"
   - Observe: Feedback is accepted despite invalid rating

2. **Test stored XSS vulnerability**:
   - Click "Submit Feedback"
   - Enter message: `<img src=x onerror=alert('XSS')>`
   - Enter rating: `3`
   - Click "Submit Feedback"
   - Click "View Feedback"
   - Observe: XSS payload executes when viewing the feedback list

3. **Test verbose error messages**:
   - Submit feedback with missing fields or invalid JSON
   - Observe detailed error messages revealing internal server structure

## Intentional Weaknesses

### Security Vulnerabilities
- **Permissive CORS**: `Access-Control-Allow-Origin: *` allows requests from any origin
- **No CSRF Protection**: Missing CSRF tokens or SameSite cookie attributes
- **Stored XSS**: Raw HTML rendering via `dangerouslySetInnerHTML` without sanitization
- **No Rate Limiting**: Unlimited API requests allowed
- **Verbose Error Messages**: Stack traces and internal details exposed to clients
- **No Authentication/Authorization**: Anyone can submit or view feedback

### Input Validation Issues
- **Missing Range Validation**: Rating field accepts any number (negative, zero, > 5)
- **Weak Client-side Validation**: Simple `parseInt()` coercion without bounds checking
- **No Server-side Type Enforcement**: Backend accepts any rating value
- **No Message Length Limits**: Allows extremely long strings
- **No Input Sanitization**: Raw message stored and rendered without escaping

### Logic & Data Handling
- **No Concurrent Write Protection**: File writes without locking mechanism
- **No Request Size Limits**: `express.json()` without size constraints
- **No Request Timeout**: API calls can hang indefinitely
- **No Data Persistence Safety**: Direct file writes without atomic operations or backups

## Build for Production (Optional)

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

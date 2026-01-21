# Slide2Notes - API Documentation

Complete API reference for the Slide2Notes backend.

## Base URL

```
http://localhost:5000/api
```

## Endpoints

### Health Check

#### GET /api/health

Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "message": "Slide2Notes API is running"
}
```

---

### Upload & Summary

#### POST /api/upload

Upload a file and generate an AI summary.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `file`: File (PPT, PPTX, or PDF, max 20MB)
  - `role`: String (`"student"` or `"instructor"`)

**Example (curl):**
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "file=@lecture1.pptx" \
  -F "role=student"
```

**Response (Success - 200):**
```json
{
  "success": true,
  "id": "uuid-here",
  "fileName": "lecture1.pptx",
  "summary": "AI-generated summary text...",
  "documentInfo": {
    "wordCount": 500,
    "charCount": 3000,
    "lineCount": 50,
    "pages": 10,
    "preview": "First 500 characters..."
  },
  "message": "File uploaded and processed successfully"
}
```

**Response (Error - 400/500):**
```json
{
  "error": "Error message",
  "details": "Detailed error description"
}
```

#### GET /api/upload/:id

Get summary by ID.

**Response:**
```json
{
  "success": true,
  "id": "uuid-here",
  "fileName": "lecture1.pptx",
  "role": "student",
  "uploadDate": "2026-01-21T10:30:00Z",
  "summary": "Summary text...",
  "documentInfo": { ... },
  "chatHistory": []
}
```

---

### Chat

#### POST /api/chat

Send a question about the document.

**Request:**
```json
{
  "id": "uuid-here",
  "question": "What are the main topics covered?"
}
```

**Response:**
```json
{
  "success": true,
  "question": "What are the main topics covered?",
  "answer": "The main topics are...",
  "chatHistory": [
    {
      "role": "user",
      "content": "What are the main topics covered?",
      "timestamp": "2026-01-21T10:35:00Z"
    },
    {
      "role": "assistant",
      "content": "The main topics are...",
      "timestamp": "2026-01-21T10:35:05Z"
    }
  ]
}
```

#### GET /api/chat/:id

Get chat history for a document.

**Response:**
```json
{
  "success": true,
  "id": "uuid-here",
  "chatHistory": [ ... ]
}
```

#### DELETE /api/chat/:id

Clear chat history for a document.

**Response:**
```json
{
  "success": true,
  "message": "Chat history cleared"
}
```

---

### Export

#### GET /api/export/:id/:format

Export summary as PDF or DOCX.

**Parameters:**
- `id`: Document ID
- `format`: `"pdf"` or `"docx"`

**Example:**
```bash
curl http://localhost:5000/api/export/uuid-here/pdf --output summary.pdf
```

**Response:**
- Content-Type: `application/pdf` or `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- Binary file data

---

### History

#### GET /api/history

Get all upload history records.

**Query Parameters:**
- `query` (optional): Search by file name
- `limit` (optional): Limit number of results

**Example:**
```bash
curl "http://localhost:5000/api/history?limit=10"
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "records": [
    {
      "id": "uuid-1",
      "fileName": "lecture1.pptx",
      "fileType": "pptx",
      "role": "student",
      "uploadDate": "2026-01-21T10:30:00Z",
      "wordCount": 500,
      "pages": 10
    }
  ]
}
```

#### GET /api/history/:id

Get specific history record with full details.

**Response:**
```json
{
  "success": true,
  "record": {
    "id": "uuid-here",
    "fileName": "lecture1.pptx",
    "fileType": "pptx",
    "role": "student",
    "uploadDate": "2026-01-21T10:30:00Z",
    "wordCount": 500,
    "pages": 10
  },
  "summary": "Full summary text...",
  "documentInfo": { ... },
  "chatHistory": [],
  "createdAt": "2026-01-21T10:30:00Z",
  "updatedAt": "2026-01-21T10:35:00Z"
}
```

#### DELETE /api/history/:id

Delete a history record and its associated files.

**Response:**
```json
{
  "success": true,
  "message": "Record deleted successfully"
}
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "error": "Error message",
  "details": "Detailed description (in development mode)"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (invalid input)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently, there are no rate limits in the MVP version. For production deployment, consider implementing rate limiting.

---

## Authentication

The MVP version does not include authentication. All endpoints are publicly accessible.

For production deployment, implement JWT or session-based authentication.

---

## CORS

CORS is configured to allow requests from:
- `http://localhost:3000` (default frontend URL)
- Can be customized via `FRONTEND_URL` environment variable

---

## File Size Limits

- Maximum file size: **20MB** (configurable via `MAX_FILE_SIZE` in `.env`)
- Supported formats: PDF, PPT, PPTX

---

## Example: Complete Upload Flow

```javascript
// 1. Upload file
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('role', 'student');

const uploadResponse = await fetch('http://localhost:5000/api/upload', {
  method: 'POST',
  body: formData
});
const uploadData = await uploadResponse.json();
console.log('Summary ID:', uploadData.id);

// 2. Ask a question
const chatResponse = await fetch('http://localhost:5000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: uploadData.id,
    question: 'Can you explain the first concept?'
  })
});
const chatData = await chatResponse.json();
console.log('Answer:', chatData.answer);

// 3. Export as PDF
window.location.href = `http://localhost:5000/api/export/${uploadData.id}/pdf`;
```


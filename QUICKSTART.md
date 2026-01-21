# Slide2Notes - Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Gemini API key from https://ai.google.dev/

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

Create `backend/.env`:

```bash
GEMINI_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=20971520
FRONTEND_URL=http://localhost:3000
```

### 3. Start the Application

```bash
npm run dev
```

### 4. Open in Browser

Navigate to: **http://localhost:3000**

## Usage

1. **Upload**: Drag & drop a PPT or PDF file
2. **Select Role**: Choose Student or Instructor mode
3. **Generate**: Click "Generate Summary"
4. **Interact**: Ask questions in the chat
5. **Export**: Download as PDF or DOCX
6. **History**: View past uploads in History page

## Troubleshooting

**Issue:** Backend won't start  
**Fix:** Make sure `backend/.env` exists with a valid `GEMINI_API_KEY`

**Issue:** Port already in use  
**Fix:** Stop other services on ports 3000 and 5000

**Issue:** Module not found  
**Fix:** Run `rm -rf node_modules && npm install`

## For Detailed Documentation

- Setup Guide: See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- API Reference: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## Project Structure

```
fyp/
├── frontend/     # Next.js UI (port 3000)
├── backend/      # Express API (port 5000)
└── package.json  # Monorepo config
```

## Features

✅ File upload (PPT, PDF)  
✅ AI summarization (Student & Instructor modes)  
✅ Interactive chat  
✅ Export (PDF & DOCX)  
✅ Upload history  
✅ No database required (JSON storage)

## Need Help?

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for comprehensive troubleshooting.


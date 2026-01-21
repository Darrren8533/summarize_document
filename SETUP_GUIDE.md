# Slide2Notes - Setup Guide

Complete setup instructions for the Slide2Notes MVP application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18 or higher ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Gemini API Key** from Google AI Studio ([Get one here](https://ai.google.dev/))

## Step-by-Step Installation

### 1. Clone or Extract the Project

```bash
cd fyp
```

### 2. Install Dependencies

Install all dependencies for both frontend and backend:

```bash
npm install
```

This will install dependencies for the root workspace, frontend, and backend.

### 3. Configure Backend Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=20971520
FRONTEND_URL=http://localhost:3000
```

**Important:** Never commit your `.env` file to version control!

### 4. Configure Frontend Environment Variables (Optional)

Create a `.env.local` file in the `frontend` directory if you want to customize the API URL:

```bash
cd frontend
cp .env.local.example .env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 5. Start the Application

From the root directory, start both frontend and backend:

```bash
npm run dev
```

This will start:
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:3000`

Alternatively, you can start them separately:

```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

### 6. Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

## Testing the Application

### Manual Testing Checklist

1. **File Upload**
   - Go to http://localhost:3000
   - Select Student or Instructor mode
   - Drag & drop or select a PPT/PDF file
   - Click "Generate Summary"
   - Verify that the summary page loads

2. **Summary Page**
   - Check that the summary is displayed correctly
   - Verify file information (name, date, word count)
   - Test the export buttons (PDF and DOCX)

3. **Interactive Chat**
   - Ask a question about the document
   - Verify that the AI responds appropriately
   - Check that chat history is maintained

4. **History Page**
   - Navigate to History page
   - Verify previous uploads are listed
   - Test the search functionality
   - Click "View" to see a previous summary
   - Test delete functionality

5. **Export Features**
   - Click "Export" button
   - Try both PDF and DOCX formats
   - Verify downloads work correctly

### API Testing

You can test the backend API directly using curl or tools like Postman:

```bash
# Health check
curl http://localhost:5000/api/health

# Get history
curl http://localhost:5000/api/history
```

## Troubleshooting

### Backend won't start

**Issue:** Port 5000 is already in use

**Solution:** 
- Check what's using port 5000: `lsof -i :5000` (Mac/Linux) or `netstat -ano | findstr :5000` (Windows)
- Kill the process or change the PORT in `backend/.env`

**Issue:** "GEMINI_API_KEY is not set"

**Solution:**
- Make sure you've created `backend/.env`
- Verify your API key is correct
- Don't include quotes around the key

### Frontend won't start

**Issue:** Port 3000 is already in use

**Solution:**
- Kill the process using port 3000
- Or set a different port: `PORT=3001 npm run dev --workspace=frontend`

### File Upload Fails

**Issue:** "Failed to parse document"

**Solution:**
- Ensure the file is a valid PPT/PPTX or PDF
- Check file size is under 20MB
- Try a different file to isolate the issue

**Issue:** "Failed to generate summary"

**Solution:**
- Verify your Gemini API key is valid
- Check backend logs for detailed error messages
- Ensure you have internet connectivity

### Module Not Found Errors

**Issue:** "Cannot find module..."

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
```

## Project Structure

```
fyp/
├── backend/                    # Express.js backend
│   ├── src/
│   │   ├── server.js          # Main server file
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── middlewares/       # Express middlewares
│   │   └── config/            # Configuration files
│   ├── uploads/               # Uploaded files (auto-created)
│   ├── data/                  # JSON storage (auto-created)
│   └── package.json
├── frontend/                   # Next.js frontend
│   ├── src/
│   │   ├── app/               # Next.js app router pages
│   │   ├── components/        # React components
│   │   └── lib/               # Utilities and API client
│   └── package.json
└── package.json               # Root workspace config
```

## Development Tips

### Hot Reloading

Both frontend and backend support hot reloading:
- Frontend: Changes to React components are reflected immediately
- Backend: Nodemon restarts the server when files change

### Viewing Logs

Backend logs are printed to the console where you ran `npm run dev`. Look for:
- `📄 Processing file:` - File upload started
- `✅ Successfully processed` - File processing complete
- `🤖 Generating summary` - AI summary generation
- Any errors will be printed with stack traces

### Data Storage

Upload history and summaries are stored in:
- `backend/uploads/` - Uploaded files
- `backend/data/records.json` - Upload metadata
- `backend/data/summaries/` - Summary content and chat history

To reset all data, delete these files/folders. They will be recreated automatically.

## Building for Production

### Backend

```bash
cd backend
npm run start
```

### Frontend

```bash
cd frontend
npm run build
npm run start
```

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

## Getting Help

If you encounter issues:

1. Check this guide's Troubleshooting section
2. Review the backend console logs for errors
3. Verify all environment variables are set correctly
4. Ensure all dependencies are installed (`npm install`)

## Next Steps

After successful setup:
1. Try uploading a sample PPT or PDF file
2. Explore the different features
3. Check the History page to see your uploads
4. Customize the prompts in `backend/src/services/geminiService.js` if needed


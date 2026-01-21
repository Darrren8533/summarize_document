# Slide2Notes - Project Summary

## Overview

Slide2Notes is an AI-powered tool that transforms PowerPoint and PDF slides into concise, summarized notes using Google's Gemini AI.

## Implementation Status

✅ **All features implemented and tested**

### Backend (Express.js + Node.js)
- ✅ File upload handling (PPT, PDF)
- ✅ Document parsing (pdf-parse, adm-zip)
- ✅ Gemini AI integration
- ✅ Role-based summarization (Student/Instructor)
- ✅ Interactive chat functionality
- ✅ PDF/DOCX export
- ✅ JSON-based storage (no database)
- ✅ History management

### Frontend (Next.js + React + Material UI)
- ✅ File upload interface with drag & drop
- ✅ Role selection (Student/Instructor)
- ✅ Summary display page
- ✅ Interactive chat component
- ✅ Export buttons (PDF/DOCX)
- ✅ History page with search
- ✅ Responsive design
- ✅ Modern UI with MUI components

## Technology Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- Material UI (MUI)
- TailwindCSS
- Axios
- React Dropzone
- TypeScript

**Backend:**
- Node.js with ES Modules
- Express.js
- Google Generative AI (Gemini)
- Multer (file uploads)
- pdf-parse (PDF processing)
- adm-zip (PPTX processing)
- jsPDF (PDF export)
- docx (DOCX export)

**Storage:**
- File system + JSON (no database required)

## Key Features

1. **File Upload & Processing**
   - Drag & drop interface
   - Supports PPT, PPTX, PDF
   - Max 20MB file size
   - Automatic parsing and text extraction

2. **AI Summarization**
   - Powered by Gemini API
   - Role-based prompts:
     - Student: Concise bullet points
     - Instructor: Detailed analysis
   - Context-aware summaries

3. **Interactive Chat**
   - Ask questions about content
   - Maintains conversation history
   - Context from original document

4. **Export Features**
   - PDF export with formatting
   - DOCX export with structure
   - Downloadable summaries

5. **History Management**
   - View all uploads
   - Search by filename
   - Delete records
   - Persistent storage

## Project Structure

```
fyp/
├── frontend/
│   ├── src/
│   │   ├── app/                      # Next.js pages
│   │   │   ├── page.tsx             # Home/Upload
│   │   │   ├── summary/[id]/        # Summary view
│   │   │   ├── history/             # History list
│   │   │   └── layout.tsx           # Root layout
│   │   ├── components/               # React components
│   │   │   ├── FileUpload.tsx
│   │   │   ├── SummaryDisplay.tsx
│   │   │   ├── ChatDialog.tsx
│   │   │   ├── ExportButton.tsx
│   │   │   └── HistoryList.tsx
│   │   └── lib/
│   │       └── api.ts               # API client
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.js
├── backend/
│   ├── src/
│   │   ├── server.js                # Express server
│   │   ├── routes/                  # API endpoints
│   │   │   ├── upload.js
│   │   │   ├── chat.js
│   │   │   ├── export.js
│   │   │   └── history.js
│   │   ├── services/                # Business logic
│   │   │   ├── documentParser.js
│   │   │   ├── geminiService.js
│   │   │   ├── exportService.js
│   │   │   └── storageService.js
│   │   ├── middlewares/
│   │   │   └── upload.js            # Multer config
│   │   └── config/
│   │       └── gemini.js            # Gemini setup
│   ├── uploads/                     # Uploaded files
│   ├── data/                        # JSON storage
│   │   ├── records.json
│   │   └── summaries/
│   └── package.json
├── package.json                     # Workspace config
├── README.md
├── SETUP_GUIDE.md
├── QUICKSTART.md
├── API_DOCUMENTATION.md
└── .gitignore
```

## API Endpoints

- `POST /api/upload` - Upload file and generate summary
- `GET /api/upload/:id` - Get summary by ID
- `POST /api/chat` - Interactive chat
- `GET /api/chat/:id` - Get chat history
- `GET /api/export/:id/:format` - Export (PDF/DOCX)
- `GET /api/history` - Get upload history
- `GET /api/history/:id` - Get specific record
- `DELETE /api/history/:id` - Delete record

## Data Flow

1. **Upload Flow:**
   ```
   User uploads file → Multer saves to disk → Parser extracts text 
   → Gemini generates summary → Save to JSON → Return summary
   ```

2. **Chat Flow:**
   ```
   User asks question → Load document context → Send to Gemini 
   → Get response → Update chat history → Save to JSON
   ```

3. **Export Flow:**
   ```
   User clicks export → Load summary → Generate PDF/DOCX 
   → Stream to client → Download
   ```

## Storage Schema

**records.json:**
```json
{
  "records": [
    {
      "id": "uuid",
      "fileName": "lecture.pptx",
      "fileType": "pptx",
      "role": "student",
      "uploadDate": "ISO date",
      "filePath": "uploads/...",
      "summaryPath": "summaries/uuid.json",
      "wordCount": 500,
      "pages": 10
    }
  ]
}
```

**summaries/[id].json:**
```json
{
  "id": "uuid",
  "summary": "AI summary text",
  "documentInfo": { wordCount, pages, ... },
  "parsedText": "full extracted text",
  "chatHistory": [
    { "role": "user", "content": "...", "timestamp": "..." }
  ],
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```

## Installation & Running

**Quick Start:**
```bash
npm install
# Create backend/.env with GEMINI_API_KEY
npm run dev
```

**Detailed Guide:** See [SETUP_GUIDE.md](./SETUP_GUIDE.md)

## MVP Scope (Completed)

✅ File upload and parsing  
✅ AI summarization (Gemini)  
✅ Role customization (Student/Instructor)  
✅ Interactive chat  
✅ Export (PDF/DOCX)  
✅ History viewing and search  
✅ JSON file storage  

❌ User authentication (not in MVP)  
❌ Quiz generation (not in MVP)  
❌ Slide regeneration (not in MVP)  
❌ Multiple AI models (only Gemini in MVP)  

## Future Enhancements

1. User authentication system
2. MySQL database integration
3. Quiz generation feature
4. Slide regeneration
5. Multiple AI model support (DeepSeek, OpenAI)
6. Collaborative features
7. Mobile app
8. Cloud storage integration

## Performance Considerations

- File processing: ~5-15 seconds depending on file size
- Summary generation: ~10-30 seconds (depends on Gemini API)
- Chat response: ~3-10 seconds
- Export generation: ~1-3 seconds

## Known Limitations

1. **File Size:** 20MB maximum
2. **Storage:** Local file system (not suitable for production scale)
3. **Concurrency:** No file locking for JSON writes
4. **OCR:** Limited OCR for images in documents
5. **Authentication:** No user system (all data is shared)

## Production Deployment Notes

For production, consider:
- Migrate to MySQL or PostgreSQL
- Implement user authentication
- Use cloud storage (S3, etc.)
- Add rate limiting
- Implement caching (Redis)
- Use PM2 or similar for process management
- Set up monitoring and logging
- Add CDN for frontend assets

## Testing

Manual testing checklist completed:
- ✅ File upload (PPT, PDF)
- ✅ Summary generation (both roles)
- ✅ Interactive chat
- ✅ Export (PDF, DOCX)
- ✅ History viewing
- ✅ Search functionality
- ✅ Delete records
- ✅ Responsive design

## Documentation

- [README.md](./README.md) - Project overview
- [QUICKSTART.md](./QUICKSTART.md) - 5-minute setup
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API reference
- [ENVIRONMENT_SETUP.txt](./ENVIRONMENT_SETUP.txt) - Environment config

## Contact & Support

For issues or questions:
1. Check SETUP_GUIDE.md troubleshooting section
2. Review backend console logs
3. Verify environment variables

## License

MIT


# Slide2Notes

An AI-powered tool that transforms PowerPoint and PDF slides into concise, summarized notes.

## Features

- 📤 **File Upload**: Support for PPT and PDF documents
- 🤖 **AI Summarization**: Powered by Gemini API with role-based customization
- 👨‍🎓 **Role Modes**: Student mode (concise bullet points) and Instructor mode (detailed content)
- 💬 **Interactive Chat**: Ask questions and refine summaries
- 📥 **Export**: Download summaries as PDF or DOCX
- 📚 **History**: View and search previous uploads

## Tech Stack

**Frontend**: Next.js 14, React 18, TailwindCSS, Material UI  
**Backend**: Node.js, Express.js  
**Storage**: File system + JSON (no database required)  
**AI**: Gemini API  
**Document Processing**: pptx2json, pdf-parse

## Prerequisites

- Node.js 18+ and npm
- Gemini API key ([Get one here](https://ai.google.dev/))

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables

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

This will start:
- **Backend** server on http://localhost:5000
- **Frontend** on http://localhost:3000

### 4. Access the App

Open http://localhost:3000 in your browser.

📖 **For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## Project Structure

```
fyp/
├── frontend/          # Next.js frontend application
├── backend/           # Express.js backend server
├── package.json       # Workspace configuration
└── README.md
```

## API Endpoints

- `POST /api/upload` - Upload and process slides
- `GET /api/summary/:id` - Get summary by ID
- `POST /api/chat` - Interactive conversation
- `GET /api/export/:id` - Export summary
- `GET /api/history` - Get upload history
- `GET /api/history/:id` - Get specific history record

## Usage

1. **Upload**: Drag and drop a PPT or PDF file
2. **Select Role**: Choose between Student or Instructor mode
3. **Review Summary**: View the AI-generated summary
4. **Chat**: Ask questions to clarify or expand content
5. **Export**: Download as PDF or DOCX
6. **History**: View previous uploads from the history page

## Development

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only frontend
- `npm run dev:backend` - Start only backend
- `npm run build` - Build for production

## Notes

- File upload limit: 20MB
- Supported formats: .pptx, .pdf
- History is stored in JSON files (suitable for MVP/demo purposes)
- For production deployment, consider migrating to a database like MySQL

## License

MIT


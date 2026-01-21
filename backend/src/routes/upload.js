import express from 'express';
import upload from '../middlewares/upload.js';
import { parseDocument, extractSummaryInfo } from '../services/documentParser.js';
import { addRecord, saveSummary } from '../services/storageService.js';
import { generateSummary } from '../services/geminiService.js';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';

const router = express.Router();

/**
 * POST /api/upload
 * Upload and process a document file
 */
router.post('/', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const { role } = req.body; // 'student' or 'instructor'
    
    if (!role || !['student', 'instructor'].includes(role)) {
      return res.status(400).json({ error: 'Invalid or missing role. Must be "student" or "instructor"' });
    }
    
    const fileId = uuidv4();
    const filePath = req.file.path;
    const fileName = req.file.originalname;
    const fileType = path.extname(fileName).toLowerCase().replace('.', '');
    
    console.log(`📄 Processing file: ${fileName} (${fileType}) for ${role}`);
    
    // Step 1: Parse the document
    let parsedData;
    try {
      parsedData = await parseDocument(filePath, fileType);
    } catch (parseError) {
      console.error('Parse error:', parseError);
      // Clean up uploaded file
      fs.unlinkSync(filePath);
      return res.status(400).json({ 
        error: 'Failed to parse document', 
        details: parseError.message 
      });
    }
    
    // Step 2: Extract summary info
    const docInfo = extractSummaryInfo(parsedData);
    
    // Step 3: Generate AI summary using Gemini
    let summary;
    try {
      summary = await generateSummary(parsedData.text, role);
    } catch (summaryError) {
      console.error('Summary generation error:', summaryError);
      // Clean up uploaded file
      fs.unlinkSync(filePath);
      return res.status(500).json({ 
        error: 'Failed to generate summary', 
        details: summaryError.message 
      });
    }
    
    // Step 4: Create record
    const record = {
      id: fileId,
      fileName,
      fileType,
      role,
      uploadDate: new Date().toISOString(),
      filePath: filePath,
      summaryPath: `summaries/${fileId}.json`,
      wordCount: docInfo.wordCount,
      pages: docInfo.pages
    };
    
    // Step 5: Save summary data
    const summaryData = {
      id: fileId,
      summary,
      documentInfo: docInfo,
      parsedText: parsedData.text,
      chatHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    saveSummary(fileId, summaryData);
    addRecord(record);
    
    console.log(`✅ Successfully processed file: ${fileName} (ID: ${fileId})`);
    
    // Step 6: Return response
    res.json({
      success: true,
      id: fileId,
      fileName,
      summary,
      documentInfo: docInfo,
      message: 'File uploaded and processed successfully'
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    
    // Clean up file if it exists
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {
        console.error('Error cleaning up file:', e);
      }
    }
    
    res.status(500).json({ 
      error: 'Failed to process upload', 
      details: error.message 
    });
  }
});

/**
 * GET /api/upload/:id
 * Get summary by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { readSummary, getRecordById } = await import('../services/storageService.js');
    
    const summary = readSummary(id);
    const record = getRecordById(id);
    
    if (!summary || !record) {
      return res.status(404).json({ error: 'Summary not found' });
    }
    
    res.json({
      success: true,
      id,
      fileName: record.fileName,
      role: record.role,
      uploadDate: record.uploadDate,
      summary: summary.summary,
      documentInfo: summary.documentInfo,
      chatHistory: summary.chatHistory || []
    });
    
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ 
      error: 'Failed to fetch summary', 
      details: error.message 
    });
  }
});

export default router;


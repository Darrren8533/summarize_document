import express from 'express';
import { readSummary, getRecordById } from '../services/storageService.js';
import { exportToPDF, exportToDOCX, getFileExtension, getMimeType } from '../services/exportService.js';

const router = express.Router();

/**
 * GET /api/export/:id/:format
 * Export summary in specified format (pdf or docx)
 */
router.get('/:id/:format', async (req, res) => {
  try {
    const { id, format } = req.params;
    
    if (!['pdf', 'docx'].includes(format)) {
      return res.status(400).json({ 
        error: 'Invalid format. Supported formats: pdf, docx' 
      });
    }
    
    // Get summary and record data
    const summaryData = readSummary(id);
    const record = getRecordById(id);
    
    if (!summaryData || !record) {
      return res.status(404).json({ error: 'Summary not found' });
    }
    
    console.log(`📥 Exporting document ${id} as ${format.toUpperCase()}`);
    
    let buffer;
    let fileName = record.fileName.replace(/\.[^/.]+$/, ''); // Remove original extension
    
    // Generate export based on format
    if (format === 'pdf') {
      buffer = await exportToPDF(summaryData, record.fileName);
      fileName += '_summary.pdf';
    } else if (format === 'docx') {
      buffer = await exportToDOCX(summaryData, record.fileName);
      fileName += '_summary.docx';
    }
    
    console.log(`✅ Export complete: ${fileName}`);
    
    // Set response headers
    res.setHeader('Content-Type', getMimeType(format));
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('Content-Length', buffer.byteLength || buffer.length);
    
    // Send file
    res.send(Buffer.from(buffer));
    
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ 
      error: 'Failed to export document', 
      details: error.message 
    });
  }
});

/**
 * POST /api/export
 * Export with custom options (future expansion)
 */
router.post('/', async (req, res) => {
  try {
    const { id, format, options } = req.body;
    
    if (!id || !format) {
      return res.status(400).json({ 
        error: 'Missing required fields: id and format' 
      });
    }
    
    // Redirect to GET endpoint for now
    res.redirect(`/api/export/${id}/${format}`);
    
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ 
      error: 'Failed to export document', 
      details: error.message 
    });
  }
});

export default router;


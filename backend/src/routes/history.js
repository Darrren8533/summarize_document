import express from 'express';
import { 
  readRecords, 
  getRecordById, 
  searchRecords, 
  getRecentRecords,
  readSummary,
  deleteRecord
} from '../services/storageService.js';
import fs from 'fs';

const router = express.Router();

/**
 * GET /api/history
 * Get all history records or search with query
 */
router.get('/', async (req, res) => {
  try {
    const { query, limit } = req.query;
    
    let records;
    
    if (query) {
      // Search records
      records = searchRecords(query);
    } else if (limit) {
      // Get recent records with limit
      records = getRecentRecords(parseInt(limit));
    } else {
      // Get all records
      const data = readRecords();
      records = data.records;
    }
    
    // Sort by upload date (newest first)
    records.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    
    res.json({
      success: true,
      count: records.length,
      records: records.map(record => ({
        id: record.id,
        fileName: record.fileName,
        fileType: record.fileType,
        role: record.role,
        uploadDate: record.uploadDate,
        wordCount: record.wordCount,
        pages: record.pages
      }))
    });
    
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ 
      error: 'Failed to fetch history', 
      details: error.message 
    });
  }
});

/**
 * GET /api/history/:id
 * Get specific history record with full summary
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const record = getRecordById(id);
    
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    
    const summaryData = readSummary(id);
    
    if (!summaryData) {
      return res.status(404).json({ error: 'Summary data not found' });
    }
    
    res.json({
      success: true,
      record: {
        id: record.id,
        fileName: record.fileName,
        fileType: record.fileType,
        role: record.role,
        uploadDate: record.uploadDate,
        wordCount: record.wordCount,
        pages: record.pages
      },
      summary: summaryData.summary,
      documentInfo: summaryData.documentInfo,
      chatHistory: summaryData.chatHistory || [],
      createdAt: summaryData.createdAt,
      updatedAt: summaryData.updatedAt
    });
    
  } catch (error) {
    console.error('Error fetching history record:', error);
    res.status(500).json({ 
      error: 'Failed to fetch record', 
      details: error.message 
    });
  }
});

/**
 * DELETE /api/history/:id
 * Delete a history record and its associated files
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const record = getRecordById(id);
    
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    
    // Delete uploaded file if it exists
    if (record.filePath && fs.existsSync(record.filePath)) {
      fs.unlinkSync(record.filePath);
    }
    
    // Delete summary file
    const summaryPath = `backend/data/summaries/${id}.json`;
    if (fs.existsSync(summaryPath)) {
      fs.unlinkSync(summaryPath);
    }
    
    // Delete record from records.json
    deleteRecord(id);
    
    console.log(`🗑️ Deleted record ${id}`);
    
    res.json({
      success: true,
      message: 'Record deleted successfully'
    });
    
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({ 
      error: 'Failed to delete record', 
      details: error.message 
    });
  }
});

/**
 * GET /api/history/stats
 * Get statistics about history
 */
router.get('/api/stats', async (req, res) => {
  try {
    const data = readRecords();
    const records = data.records;
    
    const stats = {
      totalRecords: records.length,
      totalByType: {},
      totalByRole: {},
      recentUploads: records
        .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
        .slice(0, 5)
        .map(r => ({
          id: r.id,
          fileName: r.fileName,
          uploadDate: r.uploadDate
        }))
    };
    
    // Count by type
    records.forEach(record => {
      stats.totalByType[record.fileType] = (stats.totalByType[record.fileType] || 0) + 1;
      stats.totalByRole[record.role] = (stats.totalByRole[record.role] || 0) + 1;
    });
    
    res.json({
      success: true,
      stats
    });
    
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics', 
      details: error.message 
    });
  }
});

export default router;


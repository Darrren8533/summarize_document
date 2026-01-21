import express from 'express';
import { generateChatResponse } from '../services/geminiService.js';
import { readSummary, updateSummary } from '../services/storageService.js';

const router = express.Router();

/**
 * POST /api/chat
 * Generate a response to a user question about the document
 */
router.post('/', async (req, res) => {
  try {
    const { id, question } = req.body;
    
    if (!id || !question) {
      return res.status(400).json({ 
        error: 'Missing required fields: id and question' 
      });
    }
    
    // Get the summary data
    const summaryData = readSummary(id);
    
    if (!summaryData) {
      return res.status(404).json({ error: 'Summary not found' });
    }
    
    console.log(`💬 Processing chat question for document ${id}`);
    
    // Generate response using Gemini
    const answer = await generateChatResponse(
      summaryData.parsedText,
      summaryData.summary,
      question,
      summaryData.chatHistory || []
    );
    
    // Update chat history
    const chatHistory = summaryData.chatHistory || [];
    chatHistory.push(
      { role: 'user', content: question, timestamp: new Date().toISOString() },
      { role: 'assistant', content: answer, timestamp: new Date().toISOString() }
    );
    
    // Save updated chat history
    updateSummary(id, { 
      chatHistory,
      updatedAt: new Date().toISOString()
    });
    
    console.log(`✅ Chat response generated for document ${id}`);
    
    res.json({
      success: true,
      question,
      answer,
      chatHistory
    });
    
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to generate response', 
      details: error.message 
    });
  }
});

/**
 * GET /api/chat/:id
 * Get chat history for a document
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const summaryData = readSummary(id);
    
    if (!summaryData) {
      return res.status(404).json({ error: 'Summary not found' });
    }
    
    res.json({
      success: true,
      id,
      chatHistory: summaryData.chatHistory || []
    });
    
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({ 
      error: 'Failed to fetch chat history', 
      details: error.message 
    });
  }
});

/**
 * DELETE /api/chat/:id
 * Clear chat history for a document
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const summaryData = readSummary(id);
    
    if (!summaryData) {
      return res.status(404).json({ error: 'Summary not found' });
    }
    
    // Clear chat history
    updateSummary(id, { 
      chatHistory: [],
      updatedAt: new Date().toISOString()
    });
    
    res.json({
      success: true,
      message: 'Chat history cleared'
    });
    
  } catch (error) {
    console.error('Error clearing chat history:', error);
    res.status(500).json({ 
      error: 'Failed to clear chat history', 
      details: error.message 
    });
  }
});

export default router;


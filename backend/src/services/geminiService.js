import { getModel } from '../config/gemini.js';

/**
 * Generate a summary of the document text based on the user role
 * @param {string} text - The document text to summarize
 * @param {string} role - Either 'student' or 'instructor'
 * @returns {Promise<string>} - The generated summary
 */
export async function generateSummary(text, role = 'student') {
  try {
    const model = getModel();
    
    // Create role-specific prompts
    const prompts = {
      student: `You are an AI assistant helping students learn from lecture slides. 
      
Please create a concise, easy-to-understand summary of the following content. Format it as:
- Use clear bullet points for key concepts
- Highlight important terms and definitions
- Keep explanations brief and student-friendly
- Focus on main ideas and takeaways
- Use simple language

Content to summarize:
${text}

Provide a well-structured summary:`,

      instructor: `You are an AI assistant helping instructors review and improve their teaching materials.

Please create a detailed analysis and summary of the following content. Format it as:
- Comprehensive overview of topics covered
- Identify key learning objectives
- Note areas that might need more explanation
- Suggest potential improvements or additions
- Include pedagogical insights
- Maintain professional, detailed explanations

Content to analyze:
${text}

Provide a thorough summary and analysis:`
    };
    
    const prompt = prompts[role] || prompts.student;
    
    console.log(`🤖 Generating ${role} summary with Gemini...`);
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();
    
    console.log(`✅ Summary generated successfully (${summary.length} characters)`);
    
    return summary;
    
  } catch (error) {
    console.error('Error generating summary with Gemini:', error);
    throw new Error(`Failed to generate summary: ${error.message}`);
  }
}

/**
 * Generate a response to a user question about the document
 * @param {string} documentText - The original document text
 * @param {string} summary - The previously generated summary
 * @param {string} question - The user's question
 * @param {array} chatHistory - Previous conversation history
 * @returns {Promise<string>} - The AI's response
 */
export async function generateChatResponse(documentText, summary, question, chatHistory = []) {
  try {
    const model = getModel();
    
    // Build conversation context
    let context = `You are an AI assistant helping users understand document content.

Document Summary:
${summary}

`;
    
    // Add chat history if available
    if (chatHistory && chatHistory.length > 0) {
      context += `Previous conversation:\n`;
      chatHistory.slice(-5).forEach(msg => {
        context += `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
      });
      context += `\n`;
    }
    
    context += `User Question: ${question}

Please provide a helpful, accurate response based on the document content. If the question cannot be answered from the document, politely indicate that.`;
    
    console.log(`💬 Generating chat response...`);
    
    const result = await model.generateContent(context);
    const response = await result.response;
    const answer = response.text();
    
    console.log(`✅ Chat response generated`);
    
    return answer;
    
  } catch (error) {
    console.error('Error generating chat response:', error);
    throw new Error(`Failed to generate response: ${error.message}`);
  }
}

/**
 * Refine or regenerate a summary based on user feedback
 * @param {string} originalSummary - The original summary
 * @param {string} instruction - User's instruction for refinement
 * @returns {Promise<string>} - The refined summary
 */
export async function refineSummary(originalSummary, instruction) {
  try {
    const model = getModel();
    
    const prompt = `Here is a summary of a document:

${originalSummary}

User request: ${instruction}

Please modify the summary according to the user's request. Maintain the same general structure and quality.`;
    
    console.log(`🔄 Refining summary based on instruction...`);
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const refinedSummary = response.text();
    
    console.log(`✅ Summary refined successfully`);
    
    return refinedSummary;
    
  } catch (error) {
    console.error('Error refining summary:', error);
    throw new Error(`Failed to refine summary: ${error.message}`);
  }
}

/**
 * Stream a summary generation (for real-time display)
 * @param {string} text - The document text
 * @param {string} role - User role
 * @param {function} onChunk - Callback for each chunk of text
 */
export async function generateSummaryStream(text, role, onChunk) {
  try {
    const model = getModel();
    
    const prompts = {
      student: `You are an AI assistant helping students learn. Create a concise summary with bullet points of key concepts from this content:\n\n${text}`,
      instructor: `You are an AI assistant helping instructors. Create a detailed analysis and summary of this content:\n\n${text}`
    };
    
    const prompt = prompts[role] || prompts.student;
    
    const result = await model.generateContentStream(prompt);
    
    let fullText = '';
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      if (onChunk) {
        onChunk(chunkText);
      }
    }
    
    return fullText;
    
  } catch (error) {
    console.error('Error in stream generation:', error);
    throw error;
  }
}


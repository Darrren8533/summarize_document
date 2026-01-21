import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';
import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

/**
 * Parse PDF file and extract text content
 */
export async function parsePDF(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    
    return {
      text: data.text,
      numPages: data.numpages,
      info: data.info,
      metadata: data.metadata
    };
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF file');
  }
}

/**
 * Parse PPTX file and extract text content
 * Note: This is a simplified version. For production, consider using a more robust library
 */
export async function parsePPTX(filePath) {
  try {
    // For PPTX, we'll use a simple approach with unzip and XML parsing
    // This is a basic implementation - for production, use a library like pptx2json
    
    const AdmZip = await import('adm-zip').then(m => m.default);
    const zip = new AdmZip(filePath);
    const zipEntries = zip.getEntries();
    
    let textContent = [];
    let slideCount = 0;
    
    zipEntries.forEach((entry) => {
      if (entry.entryName.match(/ppt\/slides\/slide\d+\.xml/)) {
        slideCount++;
        const content = entry.getData().toString('utf8');
        
        // Extract text from XML (basic regex approach)
        const textMatches = content.match(/<a:t>([^<]+)<\/a:t>/g);
        if (textMatches) {
          const slideTexts = textMatches.map(match => 
            match.replace(/<a:t>|<\/a:t>/g, '')
          );
          textContent.push(`\n--- Slide ${slideCount} ---\n${slideTexts.join(' ')}`);
        }
      }
    });
    
    return {
      text: textContent.join('\n'),
      numSlides: slideCount,
      metadata: {
        type: 'pptx'
      }
    };
  } catch (error) {
    console.error('Error parsing PPTX:', error);
    throw new Error('Failed to parse PPTX file');
  }
}

/**
 * Main parser function that routes to appropriate parser based on file type
 */
export async function parseDocument(filePath, fileType) {
  const ext = fileType || path.extname(filePath).toLowerCase();
  
  switch (ext) {
    case '.pdf':
    case 'pdf':
      return await parsePDF(filePath);
      
    case '.pptx':
    case '.ppt':
    case 'pptx':
    case 'ppt':
      return await parsePPTX(filePath);
      
    default:
      throw new Error(`Unsupported file type: ${ext}`);
  }
}

/**
 * Extract summary information from parsed document
 */
export function extractSummaryInfo(parsedData) {
  const { text, numPages, numSlides } = parsedData;
  
  // Basic text statistics
  const wordCount = text.split(/\s+/).length;
  const charCount = text.length;
  const lineCount = text.split('\n').length;
  
  return {
    wordCount,
    charCount,
    lineCount,
    pages: numPages || numSlides || 0,
    preview: text.substring(0, 500) + (text.length > 500 ? '...' : '')
  };
}


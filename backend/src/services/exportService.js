import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import fs from 'fs';
import path from 'path';

/**
 * Export summary as PDF
 * @param {object} summaryData - The summary data to export
 * @param {string} fileName - Original file name
 * @returns {Buffer} - PDF file buffer
 */
export async function exportToPDF(summaryData, fileName) {
  try {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('Slide2Notes Summary', 20, 20);
    
    // Add file info
    doc.setFontSize(12);
    doc.text(`File: ${fileName}`, 20, 35);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 42);
    
    // Add a line
    doc.setLineWidth(0.5);
    doc.line(20, 47, 190, 47);
    
    // Add summary content
    doc.setFontSize(10);
    
    // Split summary into lines to fit page width
    const summaryLines = doc.splitTextToSize(summaryData.summary, 170);
    
    let yPosition = 55;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;
    
    summaryLines.forEach((line) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = 20;
      }
      doc.text(line, 20, yPosition);
      yPosition += lineHeight;
    });
    
    // Add document info at the end
    if (summaryData.documentInfo) {
      yPosition += 10;
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(8);
      doc.setTextColor(100);
      doc.text(`Document Statistics:`, 20, yPosition);
      yPosition += 6;
      doc.text(`Words: ${summaryData.documentInfo.wordCount || 'N/A'}`, 20, yPosition);
      yPosition += 5;
      doc.text(`Pages: ${summaryData.documentInfo.pages || 'N/A'}`, 20, yPosition);
    }
    
    return doc.output('arraybuffer');
    
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw new Error('Failed to export to PDF');
  }
}

/**
 * Export summary as DOCX
 * @param {object} summaryData - The summary data to export
 * @param {string} fileName - Original file name
 * @returns {Buffer} - DOCX file buffer
 */
export async function exportToDOCX(summaryData, fileName) {
  try {
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            // Title
            new Paragraph({
              text: 'Slide2Notes Summary',
              heading: HeadingLevel.HEADING_1,
              spacing: {
                after: 200,
              },
            }),
            
            // File info
            new Paragraph({
              children: [
                new TextRun({
                  text: 'File: ',
                  bold: true,
                }),
                new TextRun(fileName),
              ],
              spacing: {
                after: 100,
              },
            }),
            
            new Paragraph({
              children: [
                new TextRun({
                  text: 'Generated: ',
                  bold: true,
                }),
                new TextRun(new Date().toLocaleDateString()),
              ],
              spacing: {
                after: 300,
              },
            }),
            
            // Summary heading
            new Paragraph({
              text: 'Summary',
              heading: HeadingLevel.HEADING_2,
              spacing: {
                before: 200,
                after: 200,
              },
            }),
            
            // Summary content - split by paragraphs
            ...summaryData.summary.split('\n\n').map(para => 
              new Paragraph({
                text: para,
                spacing: {
                  after: 150,
                },
              })
            ),
            
            // Document statistics
            ...(summaryData.documentInfo ? [
              new Paragraph({
                text: 'Document Statistics',
                heading: HeadingLevel.HEADING_2,
                spacing: {
                  before: 400,
                  after: 200,
                },
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Word Count: ',
                    bold: true,
                  }),
                  new TextRun(`${summaryData.documentInfo.wordCount || 'N/A'}`),
                ],
                spacing: {
                  after: 100,
                },
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Pages/Slides: ',
                    bold: true,
                  }),
                  new TextRun(`${summaryData.documentInfo.pages || 'N/A'}`),
                ],
              }),
            ] : []),
          ],
        },
      ],
    });
    
    const buffer = await Packer.toBuffer(doc);
    return buffer;
    
  } catch (error) {
    console.error('Error exporting to DOCX:', error);
    throw new Error('Failed to export to DOCX');
  }
}

/**
 * Get appropriate file extension based on format
 */
export function getFileExtension(format) {
  const extensions = {
    pdf: '.pdf',
    docx: '.docx',
  };
  return extensions[format] || '.txt';
}

/**
 * Get MIME type based on format
 */
export function getMimeType(format) {
  const mimeTypes = {
    pdf: 'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
  return mimeTypes[format] || 'application/octet-stream';
}


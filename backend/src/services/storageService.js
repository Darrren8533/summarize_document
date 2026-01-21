import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');
const RECORDS_FILE = path.join(DATA_DIR, 'records.json');
const SUMMARIES_DIR = path.join(DATA_DIR, 'summaries');

// Ensure directories exist
function ensureDirectories() {
  [DATA_DIR, SUMMARIES_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  if (!fs.existsSync(RECORDS_FILE)) {
    fs.writeFileSync(RECORDS_FILE, JSON.stringify({ records: [] }, null, 2));
  }
}

/**
 * Read all records from records.json
 */
export function readRecords() {
  ensureDirectories();
  try {
    const data = fs.readFileSync(RECORDS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading records:', error);
    return { records: [] };
  }
}

/**
 * Write records to records.json
 */
export function writeRecords(data) {
  ensureDirectories();
  try {
    fs.writeFileSync(RECORDS_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing records:', error);
    return false;
  }
}

/**
 * Add a new record
 */
export function addRecord(record) {
  const data = readRecords();
  data.records.push(record);
  return writeRecords(data);
}

/**
 * Get a specific record by ID
 */
export function getRecordById(id) {
  const data = readRecords();
  return data.records.find(record => record.id === id);
}

/**
 * Update a record
 */
export function updateRecord(id, updates) {
  const data = readRecords();
  const index = data.records.findIndex(record => record.id === id);
  
  if (index !== -1) {
    data.records[index] = { ...data.records[index], ...updates };
    return writeRecords(data);
  }
  
  return false;
}

/**
 * Delete a record
 */
export function deleteRecord(id) {
  const data = readRecords();
  data.records = data.records.filter(record => record.id !== id);
  return writeRecords(data);
}

/**
 * Save summary data to a separate file
 */
export function saveSummary(id, summaryData) {
  ensureDirectories();
  const summaryPath = path.join(SUMMARIES_DIR, `${id}.json`);
  
  try {
    fs.writeFileSync(summaryPath, JSON.stringify(summaryData, null, 2));
    return summaryPath;
  } catch (error) {
    console.error('Error saving summary:', error);
    throw new Error('Failed to save summary');
  }
}

/**
 * Read summary data from file
 */
export function readSummary(id) {
  const summaryPath = path.join(SUMMARIES_DIR, `${id}.json`);
  
  try {
    if (!fs.existsSync(summaryPath)) {
      return null;
    }
    const data = fs.readFileSync(summaryPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading summary:', error);
    return null;
  }
}

/**
 * Update summary data
 */
export function updateSummary(id, updates) {
  const existingSummary = readSummary(id);
  
  if (!existingSummary) {
    return saveSummary(id, updates);
  }
  
  const updatedSummary = { ...existingSummary, ...updates };
  return saveSummary(id, updatedSummary);
}

/**
 * Search records by query
 */
export function searchRecords(query) {
  const data = readRecords();
  
  if (!query) {
    return data.records;
  }
  
  const lowerQuery = query.toLowerCase();
  return data.records.filter(record => 
    record.fileName.toLowerCase().includes(lowerQuery) ||
    (record.role && record.role.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get recent records
 */
export function getRecentRecords(limit = 10) {
  const data = readRecords();
  return data.records
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, limit);
}



import { RAW_CSV_DATA } from '../constants';
import { StudentRecord } from '../types';

export const parseCSV = (): StudentRecord[] => {
  const lines = RAW_CSV_DATA.split('\n');
  const result: StudentRecord[] = [];
  
  // Skip header
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    // Handle CSV quoting for fields with commas
    const regex = /(".*?"|[^,]+)(?=\s*,|\s*$)/g;
    const matches = line.match(regex);
    
    if (matches && matches.length >= 6) {
      const record: StudentRecord = {
        id: matches[0].trim(),
        lastName: matches[1].replace(/"/g, '').trim(),
        firstName: matches[2].replace(/"/g, '').trim(),
        grade: parseInt(matches[3].trim(), 10),
        summary: matches[4].replace(/"/g, '').trim(),
        feedback: matches[5].replace(/"/g, '').trim(),
      };
      result.push(record);
    }
  }
  return result;
};

export const findStudentById = (id: string): StudentRecord | null => {
  const students = parseCSV();
  return students.find(s => s.id === id) || null;
};

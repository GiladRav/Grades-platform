
import { RAW_CSV_DATA } from '../constants';
import { StudentRecord } from '../types';

export const parseCSV = (): StudentRecord[] => {
  const lines = RAW_CSV_DATA.split('\n');
  const result: StudentRecord[] = [];
  
  // Skip header line
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const parts: string[] = [];
    let currentPart = '';
    let inQuotes = false;
    
    // Manual CSV parsing to handle commas inside quotes correctly
    for (let charIndex = 0; charIndex < line.length; charIndex++) {
      const char = line[charIndex];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        parts.push(currentPart);
        currentPart = '';
      } else {
        currentPart += char;
      }
    }
    parts.push(currentPart); // Push last part

    // Ensure we have at least ID, LastName, FirstName, Grade, Summary, Feedback
    if (parts.length >= 6) {
      result.push({
        id: parts[0].trim(),
        lastName: parts[1].trim(),
        firstName: parts[2].trim(),
        grade: parseInt(parts[3].trim(), 10) || 0,
        summary: parts[4].replace(/^"|"$/g, '').trim(),
        feedback: parts[5].replace(/^"|"$/g, '').trim(),
      });
    }
  }
  return result;
};

export const findStudentById = (id: string): StudentRecord | null => {
  const students = parseCSV();
  return students.find(s => s.id === id) || null;
};

export const getAllStudents = (): StudentRecord[] => {
  return parseCSV();
};

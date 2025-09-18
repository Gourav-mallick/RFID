// Unchanged
import { executeSql } from "./db";

export async function createTables() {
  await executeSql(`
    CREATE TABLE IF NOT EXISTS institutes (
      instId TEXT PRIMARY KEY,
      instName TEXT,
      academicYear TEXT,
      universityId TEXT,
      address TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS classes (
      classId TEXT PRIMARY KEY,
      instId TEXT,
      className TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS division (
      divId TEXT PRIMARY KEY,
      classId TEXT,
      divName TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS students (
      stuId TEXT PRIMARY KEY,
      instId TEXT,
      classId TEXT,
      divId TEXT,
      stuName TEXT,
      rollNo TEXT,
      rfidTag TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS teachers (
      teacherId TEXT PRIMARY KEY,
      instId TEXT,
      teacherName TEXT,
      teacherEmail TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS subjects (
      subId TEXT PRIMARY KEY,
      instId TEXT,
      subName TEXT,
      subShortName TEXT,
      subCode TEXT,
      isElective INTEGER
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS subjectHeads (
      headId TEXT PRIMARY KEY,
      type TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS courses (
      courseId TEXT PRIMARY KEY,
      subId TEXT,
      headId TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS coursePeriods (
      periodId TEXT PRIMARY KEY,
      courseId TEXT,
      divId TEXT,
      teacherId TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS sessions (
      sessionId TEXT PRIMARY KEY,
      periodId TEXT,
      date TEXT,
      startTime TEXT,
      endTime TEXT,
      isMerged INTEGER,
      instId TEXT
    )
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS attendance (
      atteid INTEGER PRIMARY KEY AUTOINCREMENT,
  classId TEXT,
  className TEXT,
  teacher TEXT,
  subjects TEXT,      
  divisions TEXT,    
  students TEXT,      
  date TEXT,          
  status TEXT,        
  markedAt TEXT,     
  syncStatus TEXT  
    )
  `);
}
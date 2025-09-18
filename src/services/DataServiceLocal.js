// src/services/DataServiceLocal.js
import { Platform } from "react-native";
import { executeSql } from "../storage/db";

// Auto-detect base URL

 const API_URL = "http://192.168.1.57:3000";
  
 
// For real device, replace with LAN IP like Windows: c → look for IPv4 "10.162.193.67"



export { API_URL };

// Endpoints
const endpoints = [
  "institutes",
  "classes",
  "division",
  "students",
  "teachers",
  "subjects",
  "subjectHeads",
  "courses",
  "coursePeriods",
  "sessions",
  "attendance",
  "login"
];

// Fetch single endpoint
async function fetchEndpoint(endpoint) {
  try {
    const res = await fetch(`${API_URL}/${endpoint}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`⚠️ Failed fetching ${endpoint}:`, err.message);
    throw err;
  }
}

export async function fetchInstitutes() {
  return fetchEndpoint("institutes");
}

export async function fetchLogins() {
  return fetchEndpoint("login");
}

export async function fetchAllData() {
  const data = {};
  for (const ep of endpoints) {
    try {
      data[ep] = await fetchEndpoint(ep);
    } catch (err) {
      data[ep] = [];
    }
  }
  return data;
}

// Save to SQLite with filtering
export async function saveDataToSQLite(data = {}, instIds = []) {
  const selectedInstIds = new Set(instIds);

  // Dependency maps
  const classMap = {};
  const divMap = {};
  const teacherMap = {};
  const subjectMap = {};
  const courseMap = {};
  const periodMap = {};
  const sessionMap = {};

  // Institutes
  for (const inst of data.institutes || []) {
    if (!selectedInstIds.has(inst.instId)) continue;
    await executeSql(
      `INSERT OR REPLACE INTO institutes (instId, instName, academicYear, universityId, address) VALUES (?, ?, ?, ?, ?)`,
      [inst.instId, inst.instName, inst.academicYear || "", inst.universityId || "", inst.address || ""]
    );
  }

  // Classes
  for (const cls of data.classes || []) {
    if (!selectedInstIds.has(cls.instId)) continue;
    classMap[cls.classId] = cls.instId;
    await executeSql(
      `INSERT OR REPLACE INTO classes (classId, instId, className) VALUES (?, ?, ?)`,
      [cls.classId, cls.instId, cls.className || ""]
    );
  }

  // Division
  for (const div of data.division || []) {
    if (!classMap[div.classId]) continue;
    divMap[div.divId] = div.classId;
    await executeSql(
      `INSERT OR REPLACE INTO division (divId, classId, divName) VALUES (?, ?, ?)`,
      [div.divId, div.classId, div.divName || ""]
    );
  }

  // Students
  for (const stu of data.students || []) {
    if (!selectedInstIds.has(stu.instId)) continue;
    if (stu.classId && !classMap[stu.classId]) continue;
    if (stu.divId && !divMap[stu.divId]) continue;
    await executeSql(
      `INSERT OR REPLACE INTO students (stuId, instId, classId, divId, stuName, rollNo, rfidTag) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [stu.stuId, stu.instId, stu.classId, stu.divId || "", stu.stuName, stu.rollNo || "", stu.rfidTag || ""]
    );
  }

  // Teachers
  for (const tch of data.teachers || []) {
    if (!selectedInstIds.has(tch.instId)) continue;
    teacherMap[tch.teacherId] = tch.instId;
    await executeSql(
      `INSERT OR REPLACE INTO teachers (teacherId, instId, teacherName, teacherEmail) VALUES (?, ?, ?, ?)`,
      [tch.teacherId, tch.instId, tch.teacherName, tch.teacherEmail || ""]
    );
  }

  // Subjects
  for (const sub of data.subjects || []) {
    if (!selectedInstIds.has(sub.instId)) continue;
    subjectMap[sub.subId] = sub.instId;
    await executeSql(
      `INSERT OR REPLACE INTO subjects (subId, instId, subName, subShortName, subCode, isElective) VALUES (?, ?, ?, ?, ?, ?)`,
      [sub.subId, sub.instId, sub.subName, sub.subShortName || "", sub.subCode || "", sub.isElective ? 1 : 0]
    );
  }

  // Subject Heads
  for (const head of data.subjectHeads || []) {
    await executeSql(
      `INSERT OR REPLACE INTO subjectHeads (headId, type) VALUES (?, ?)`,
      [head.headId, head.type || ""]
    );
  }

  // Courses
  for (const course of data.courses || []) {
    if (!subjectMap[course.subId]) continue;
    courseMap[course.courseId] = course.subId;
    await executeSql(
      `INSERT OR REPLACE INTO courses (courseId, subId, headId) VALUES (?, ?, ?)`,
      [course.courseId, course.subId, course.headId]
    );
  }

  // Course Periods
  for (const cp of data.coursePeriods || []) {
    if (!courseMap[cp.courseId]) continue;
    if (cp.divId && !divMap[cp.divId]) continue;
    if (cp.teacherId && !teacherMap[cp.teacherId]) continue;
    periodMap[cp.periodId] = cp.courseId;
    await executeSql(
      `INSERT OR REPLACE INTO coursePeriods (periodId, courseId, divId, teacherId) VALUES (?, ?, ?, ?)`,
      [cp.periodId, cp.courseId, cp.divId, cp.teacherId]
    );
  }

  // Sessions
  for (const ses of data.sessions || []) {
    const courseId = periodMap[ses.periodId];
    if (!courseId) continue;
    const subId = courseMap[courseId];
    const instId = subjectMap[subId];
    if (!selectedInstIds.has(instId)) continue;
    sessionMap[ses.sessionId] = instId;
    await executeSql(
      `INSERT OR REPLACE INTO sessions (sessionId, periodId, date, startTime, endTime, isMerged, instId) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [ses.sessionId, ses.periodId, ses.date, ses.startTime || "", ses.endTime || "", ses.isMerged ? 1 : 0, instId]
    );
  }

  // Attendance
  for (const att of data.attendance || []) {
    const instId = sessionMap[att.sessionId];
    if (!selectedInstIds.has(instId)) continue;
    await executeSql(
      `INSERT OR REPLACE INTO attendance (atteId, sessionId, stuId, status, markedAt, deviceId, syncStatus, instId) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [att.atteId, att.sessionId, att.stuId, att.status, att.markedAt || "", att.deviceId || "", att.syncStatus || "pending", instId]
    );
  }

  console.log("✅ Data saved to SQLite for institutes:", instIds.join(", "));
}



/**
 * Check if local data exists in SQLite
 * Returns true if at least one institute record exists, false otherwise
 */

export async function loadData() {
  try {
    const tables = [
      "institutes",
      "classes",
      "division",
      "students",
      "teachers",
      "subjects",
      "courses",
      "sessions"
    ];

    for (const table of tables) {
      try {
        const result = await executeSql(`SELECT COUNT(*) as count FROM ${table}`);
        if (result.rows && result.rows.length > 0) {
          const count = result.rows.item(0).count;
          if (count > 0) {
            console.log(`📊 Local data found in table: ${table} (${count} rows)`);
            return true; // ✅ Local data exists
          }
        }
      } catch (err) {
        console.warn(`⚠️ Could not check table ${table}:`, err.message);
      }
    }

    console.log("❌ No local data found in any table");
    return false;
  } catch (err) {
    console.warn("⚠️ Error checking local data:", err.message);
    return false;
  }
}

export async function clearLocalData() {
  const tables = [
    "institutes",
    "classes",
    "division",
    "students",
    "teachers",
    "subjects",
    "subjectHeads",
    "courses",
    "coursePeriods",
    "sessions",
    "attendance"
  ];

  try {
    for (const table of tables) {
      await executeSql(`DELETE FROM ${table}`);
    }
    console.log("🗑️ All local data cleared successfully!");
    return true;
  } catch (err) {
    console.warn("⚠️ Failed to clear local data:", err.message);
    return false;
  }
}



export async function getTableData(tableName) {
  try {
    const result = await executeSql(`SELECT * FROM ${tableName}`);
    const rows = [];
    for (let i = 0; i < result.rows.length; i++) {
      rows.push(result.rows.item(i));
    }
    console.log(`📊 Data from ${tableName}:`, rows);
    return rows;
  } catch (err) {
    console.warn(`⚠️ Failed to fetch data from ${tableName}:`, err.message);
    return [];
  }
}


// src/services/DataServiceLocal.js

// ✅ Get all classes for an institute
export async function getClassesByInstitute(instId) {
  try {
    const result = await executeSql(
      "SELECT * FROM classes WHERE instId = ?",
      [instId]
    );
    return result.rows._array || [];
  } catch (err) {
    console.warn("⚠️ Failed to fetch classes:", err.message);
    return [];
  }
}

// ✅ Get all divisions of a class
export async function getDivisionsByClass(classId) {
  try {
    const result = await executeSql(
      "SELECT * FROM division WHERE classId = ?",
      [classId]
    );
    return result.rows._array || [];
  } catch (err) {
    console.warn("⚠️ Failed to fetch divisions:", err.message);
    return [];
  }
}

// ✅ Get students of a class or division
export async function getStudents(classId, divId = null) {
  try {
    let query = "SELECT * FROM students WHERE classId = ?";
    let params = [classId];

    if (divId) {
      query += " AND divId = ?";
      params.push(divId);
    }

    const result = await executeSql(query, params);
    return result.rows._array || [];
  } catch (err) {
    console.warn("⚠️ Failed to fetch students:", err.message);
    return [];
  }
}

// ✅ Get teacher allocation for a class
export async function getTeacherAllocation(classId) {
  try {
    const result = await executeSql(
      "SELECT * FROM teacher_allocation WHERE classId = ?",
      [classId]
    );
    return result.rows._array || [];
  } catch (err) {
    console.warn("⚠️ Failed to fetch teacher allocation:", err.message);
    return [];
  }
}

// ✅ Get sessions for a date (e.g. daily timetable)
export async function getSessionsByDate(instId, date) {
  try {
    const result = await executeSql(
      "SELECT * FROM sessions WHERE instId = ? AND date = ?",
      [instId, date]
    );
    return result.rows._array || [];
  } catch (err) {
    console.warn("⚠️ Failed to fetch sessions:", err.message);
    return [];
  }
}



export async function saveAttendanceToSQLite({ classId, className, teacher, subjects, divisions, students, date }) {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        classId TEXT,
        className TEXT,
        teacher TEXT,
        subjects TEXT,
        divisions TEXT,
        students TEXT,
        date TEXT
      )`
    );

    tx.executeSql(
      `INSERT INTO attendance (classId, className, teacher, subjects, divisions, students, date)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        classId,
        className,
        teacher,
        JSON.stringify(subjects),
        JSON.stringify(divisions),
        JSON.stringify(students),
        date.toISOString(),
      ]
    );
  });
}



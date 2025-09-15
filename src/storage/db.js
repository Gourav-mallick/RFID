// Unchanged
import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const DB_NAME = 'attendance.db';
let db;

export async function openDB() {
  if (!db) {
    db = await SQLite.openDatabase({ name: DB_NAME, location: 'default' }, () => {
      console.log("Database created");
    }, (error) => {
      console.error("Database error:", error);
    });
  }
  return db;
}

export async function executeSql(sql, params = []) {
  const database = await openDB();
  const [results] = await database.executeSql(sql, params);
  return results;
}

export async function transaction(txFunc) {
  const database = await openDB();
  return database.transaction(txFunc);
}
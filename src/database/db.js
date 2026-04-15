import * as SQLite from "expo-sqlite";

let db = null;

export async function getDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("asistencia.db");

    await db.execAsync(`
      PRAGMA foreign_keys = ON;
    `);
  }

  return db;
}

export async function transaction(callback) {
  const database = await getDB();

  await database.withTransactionAsync(callback);
}

export async function execute(sql, params = []) {
  const database = await getDB();

  return await database.runAsync(sql, params);
}

export async function query(sql, params = []) {
  const database = await getDB();

  return await database.getAllAsync(sql, params);
}

export async function queryOne(sql, params = []) {
  const database = await getDB();

  return await database.getFirstAsync(sql, params);
}
import { execute, query, queryOne } from "../database/db";

export async function createPueblo(nombre) {
  return await execute(
    "INSERT INTO pueblos (nombre) VALUES (?)",
    [nombre]
  );
}

export async function getPueblos() {
  return await query(
    "SELECT * FROM pueblos ORDER BY nombre"
  );
}

export async function getPuebloById(id) {
  return await queryOne(
    "SELECT * FROM pueblos WHERE id = ?",
    [id]
  );
}

export async function updatePueblo(id, nombre) {
  return await execute(
    "UPDATE pueblos SET nombre = ? WHERE id = ?",
    [nombre, id]
  );
}

export async function deletePueblo(id) {
  return await execute(
    "DELETE FROM pueblos WHERE id = ?",
    [id]
  );
}
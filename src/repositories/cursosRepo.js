import { execute, query, queryOne } from "../database/db";

export async function createCurso({
  nombre,
  pueblo_id,
  dia_semana,
  hora_inicio,
  hora_fin
}) {

  return await execute(
    `INSERT INTO cursos
     (nombre, pueblo_id, dia_semana, hora_inicio, hora_fin)
     VALUES (?, ?, ?, ?, ?)`,
    [nombre, pueblo_id, dia_semana, hora_inicio, hora_fin]
  );
}

export async function getCursosByPueblo(puebloId) {
  return await query(
    `SELECT * 
     FROM cursos
     WHERE pueblo_id = ?
     ORDER BY dia_semana, hora_inicio`,
    [puebloId]
  );
}

export async function getCursoById(id) {
  return await queryOne(
    "SELECT * FROM cursos WHERE id = ?",
    [id]
  );
}

export const getCursosPorDia = async (
  puebloId,
  diaSemana
) => {

   return await await query(
    `
    SELECT DISTINCT c.*
    FROM cursos c
    WHERE c.pueblo_id = ?
    AND c.dia_semana = ?
    `,
    [puebloId, diaSemana]
  );

};

export async function updateCurso(id, data) {
  return await execute(
    `UPDATE cursos
     SET nombre = ?, pueblo_id = ?, dia_semana = ?, hora_inicio = ?, hora_fin = ?
     WHERE id = ?`,
    [
      data.nombre,
      data.pueblo_id,
      data.dia_semana,
      data.hora_inicio,
      data.hora_fin,
      id
    ]
  );
}

export async function deleteCurso(id) {
  return await execute(
    "DELETE FROM cursos WHERE id = ?",
    [id]
  );
}
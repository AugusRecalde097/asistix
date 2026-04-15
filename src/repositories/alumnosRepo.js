import { execute, query, queryOne } from "../database/db";

export async function createAlumno({
  curso_id,
  nombre_completo,
  dni,
  fecha_nacimiento
}) {
  console.log([curso_id, nombre_completo, dni, fecha_nacimiento])
  return await execute(
    `INSERT INTO alumnos
     (curso_id, nombre_completo, dni, fecha_nacimiento)
     VALUES (?, ?, ?, ?)`,
    [curso_id, nombre_completo, dni, fecha_nacimiento]
  );
}

export async function getAlumnosByCurso(cursoId) {
  const res = await query(
    `SELECT *
     FROM alumnos
     -- WHERE curso_id = ?
     ORDER BY nombre_completo`,
    [cursoId]
  );
  console.log(res)
  return await query(
    `SELECT *
     FROM alumnos
     WHERE curso_id = ?
     ORDER BY nombre_completo`,
    [cursoId]
  );
}

export async function getAlumnoById(id) {
  return await queryOne(
    "SELECT * FROM alumnos WHERE id = ?",
    [id]
  );
}

export async function updateAlumno(id, data) {
  return await execute(
    `UPDATE alumnos
     SET nombre_completo = ?, dni = ?, fecha_nacimiento = ?
     WHERE id = ?`,
    [
      data.nombre_completo,
      data.dni,
      data.fecha_nacimiento,
      id
    ]
  );
}

export async function deleteAlumno(id) {
  return await execute(
    "DELETE FROM alumnos WHERE id = ?",
    [id]
  );
}

export async function insertAlumnosBatch(cursoId, alumnos) {

  for (const alumno of alumnos) {
    await execute(
      `INSERT INTO alumnos
       (curso_id, nombre_completo, dni, fecha_nacimiento)
       VALUES (?, ?, ?, ?)`,
      [
        cursoId,
        alumno.nombre_completo,
        alumno.dni,
        alumno.fecha_nacimiento
      ]
    );
  }

}
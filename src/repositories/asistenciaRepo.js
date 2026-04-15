import { execute, query, queryOne, transaction } from "../database/db";
/**
 * Registrar ausencia o tardanza correspondiente a un alumno.
 * INSERT OR REPLACE aprovecha la restricción UNIQUE(fecha, alumno_id) para evitar duplicados y permitir correcciones.
 * @param {Object} param
 * @returns 
 */
export async function registrarAsistencia({
  fecha,
  curso_id,
  alumno_id,
  estado,
  observacion
}) {
  return await execute(
    `INSERT OR REPLACE INTO asistencias
     (fecha, curso_id, alumno_id, estado, observacion)
     VALUES (?, ?, ?, ?, ?)`,
    [fecha, curso_id, alumno_id, estado, observacion]
  );
}
/**
 * Obtener asistencias de un curso en una fecha.
Se utiliza cuando se abre la pantalla de asistencia para precargar ausencias existentes.
 * @param {Number} cursoId 
 * @param {Date} fecha 
 * @returns 
 */
export async function getAsistenciasByCursoFecha(cursoId, fecha) {
  return await query(
    `SELECT *
     FROM asistencias
     WHERE curso_id = ?
     AND fecha = ?`,
    [cursoId, fecha]
  );
}

/**
 * Obtener asistencia de un alumno en una fecha.l
 * @param {Number} alumnoId 
 * @param {Date} fecha 
 * @returns 
 */
export async function getAsistenciaAlumnoFecha(alumnoId, fecha) {
  return await queryOne(
    `SELECT *
     FROM asistencias
     WHERE alumno_id = ?
     AND fecha = ?`,
    [alumnoId, fecha]
  );
}

/**
 * Actualizar estado u observación
 */
export async function updateAsistencia(id, estado, observacion) {
  return await execute(
    `UPDATE asistencias
     SET estado = ?, observacion = ?
     WHERE id = ?`,
    [estado, observacion, id]
  );
}

/*
Eliminar registro (volver a presente. Si el docente cambia un alumno a presente, el registro se elimina.
*/
export async function deleteAsistencia(id) {
  return await execute(
    `DELETE FROM asistencias
     WHERE id = ?`,
    [id]
  );
}

/**
 * Consulta útil para reportes.
 * Permite listar ausencias de un curso en una fecha junto con datos del alumno.
 * @param {Number} cursoId 
 * @param {Number} fecha 
 * @returns 
 */
export async function getReporteAsistencia(cursoId, fecha) {
  return await query(
    `SELECT 
        a.id,
        a.estado,
        a.observacion,
        al.nombre_completo
     FROM asistencias a
     JOIN alumnos al ON al.id = a.alumno_id
     WHERE a.curso_id = ?
     AND a.fecha = ?`,
    [cursoId, fecha]
  );
}

export async function guardarAsistencia({
  cursoId,
  fecha,
  asistencias
}) {

  const sql = `
    INSERT OR REPLACE INTO asistencias
    (fecha, curso_id, alumno_id, estado, observacion)
    VALUES (?, ?, ?, ?, ?)
  `;

  await transaction(async () => {

    for (const item of asistencias) {

      await execute(sql, [
        fecha,
        cursoId,
        item.alumnoId,
        item.estado,
        item.observacion ?? null
      ]);

    }

  });

}

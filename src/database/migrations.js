import { execute } from "./db";

export async function initDatabase() {

  await execute(`
    CREATE TABLE IF NOT EXISTS pueblos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    )
  `);

  await execute(`
    CREATE TABLE IF NOT EXISTS cursos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    pueblo_id INTEGER NOT NULL,
    dia_semana INTEGER NOT NULL,
    hora_inicio TEXT NOT NULL,
    hora_fin TEXT,

    FOREIGN KEY (pueblo_id) REFERENCES pueblos(id),

    UNIQUE(nombre, pueblo_id, dia_semana, hora_inicio)
    );
  `);

  await execute(`
    CREATE TABLE IF NOT EXISTS alumnos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    curso_id INTEGER NOT NULL,
    nombre_completo TEXT NOT NULL,
    dni TEXT,
    fecha_nacimiento TEXT,
    FOREIGN KEY (curso_id) REFERENCES cursos(id),
    UNIQUE(curso_id, dni)
    );
  `);

  await execute(`
        CREATE TABLE IF NOT EXISTS asistencias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fecha TEXT NOT NULL,
        curso_id INTEGER NOT NULL,
        alumno_id INTEGER NOT NULL,
        estado TEXT NOT NULL,
        observacion TEXT,

        FOREIGN KEY (curso_id) REFERENCES cursos(id),
        FOREIGN KEY (alumno_id) REFERENCES alumnos(id),

        UNIQUE(fecha, alumno_id)
        );
  `);

}
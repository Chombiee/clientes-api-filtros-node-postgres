const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

// permite recibir JSON
app.use(express.json());
// permite conexión con el frontend
app.use(cors());
// carpeta pública para el frontend
app.use(express.static("public"));

// obtener clientes con filtros opcionales
app.get("/clientes", async (req, res) => {

  // obtenemos los parámetros de la URL
  const { rut, edad, edadMin, edadMax, nombre } = req.query;
  try {
    let resultado;
    // buscar por rut 
    if (rut) {
      const sql = "SELECT rut, nombre, edad FROM clientes WHERE rut = $1";
      resultado = await pool.query(sql, [rut]);
      if (resultado.rows.length === 0) {
        return res.json({ mensaje: "cliente no existe" });
      }
      return res.json(resultado.rows);
    }

    // buscar por edad exacta
    if (edad) {
      const sql = "SELECT rut, nombre, edad FROM clientes WHERE edad = $1";
      resultado = await pool.query(sql, [edad]);
      if (resultado.rows.length === 0) {
        return res.json({
          mensaje: "no hay clientes que cumplan con el criterio"
        });
      }
      return res.json(resultado.rows);
    }

    // buscar por rango de edad
    if (edadMin && edadMax) {
      const sql = `
        SELECT rut, nombre, edad
        FROM clientes
        WHERE edad BETWEEN $1 AND $2
      `;
      resultado = await pool.query(sql, [edadMin, edadMax]);
      if (resultado.rows.length === 0) {
        return res.json({
          mensaje: "no hay coincidencias"
        });
      }
      return res.json(resultado.rows);
    }

    // buscar por nombre (comienza con)
    if (nombre) {
      const sql = `
        SELECT rut, nombre, edad
        FROM clientes
        WHERE nombre ILIKE $1
      `;
      resultado = await pool.query(sql, [nombre + "%"]);
      if (resultado.rows.length === 0) {
        return res.json({
          mensaje: "no hay coincidencias"
        });
      }
      return res.json(resultado.rows);
    }

    // si no hay filtros, devolver todos ordenados por nombre
    const { rows } = await pool.query(
      "SELECT rut, nombre, edad FROM clientes ORDER BY nombre"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({
      error: "Error al consultar clientes"
    });
  }
});


// crear nuevo cliente
app.post("/clientes", async (req, res) => {
  const { rut, nombre, edad } = req.body;
  // validar edad numérica
  if (!rut || !nombre || isNaN(edad)) {
    return res.status(400).json({
      error: "Datos inválidos"
    });
  }
  try {
    await pool.query(
      "INSERT INTO clientes (rut, nombre, edad) VALUES ($1,$2,$3)",
      [rut, nombre, edad]
    );
    res.status(201).json({
      mensaje: "Cliente creado"
    });
  } catch (error) {
    // error de llave duplicada
    if (error.code === "23505") {
      return res.status(409).json({
        error: "El rut ya existe"
      });
    }
    res.status(500).json({
      error: "Error al crear cliente"
    });
  }
});

// eliminar cliente por rut
app.delete("/clientes/:rut", async (req, res) => {
  const { rut } = req.params;
  try {
    const resultado = await pool.query(
      "DELETE FROM clientes WHERE rut = $1 RETURNING nombre",
      [rut]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({
        mensaje: "cliente no encontrado"
      });
    }
    res.json({
      eliminado: resultado.rows[0].nombre
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar"
    });
  }
});

// eliminar clientes por edad o rango de edad
app.delete("/clientes", async (req, res) => {
  const { edad, edadMin, edadMax } = req.query;
  try {
    let resultado;
    if (edad) {
      const sql = `
        DELETE FROM clientes
        WHERE edad = $1
        RETURNING nombre
      `;
      resultado = await pool.query(sql, [edad]);
    }

    else if (edadMin && edadMax) {
      const sql = `
        DELETE FROM clientes
        WHERE edad BETWEEN $1 AND $2
        RETURNING nombre
      `;
      resultado = await pool.query(sql, [edadMin, edadMax]);
    }

    if (!resultado || resultado.rows.length === 0) {
      return res.json({
        mensaje: "no hay coincidencias"
      });
    }
    res.json({
      eliminados: resultado.rows
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar"
    });
  }
});

// actualizar nombre de cliente por rut
app.put("/clientes/:rut", async (req, res) => {
  const { rut } = req.params;
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({
      error: "nombre inválido"
    });
  }

  try {
    const resultado = await pool.query(
      "UPDATE clientes SET nombre = $1 WHERE rut = $2",
      [nombre, rut]
    );

    if (resultado.rowCount === 0) {
      return res.status(404).json({
        mensaje: "cliente no existe"
      });
    }

    res.json({
      mensaje: "nombre actualizado"
    });

  } catch (error) {
    res.status(500).json({
      error: "Error al actualizar"
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor funcionando en http://localhost:3000");
});
# API de Clientes con Filtros - Node.js y PostgreSQL

Aplicación web que permite gestionar clientes utilizando Node.js, Express y PostgreSQL.  
Incluye operaciones CRUD y consultas parametrizadas con filtros por distintos criterios.

---

# Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- pg
- HTML
- CSS
- JavaScript

---

# Funcionalidades

- Crear clientes
- Consultar todos los clientes
- Buscar cliente por RUT
- Buscar clientes por edad
- Buscar clientes por rango de edad
- Buscar clientes por nombre o prefijo
- Modificar nombre de cliente
- Eliminar cliente por RUT
- Eliminar clientes por edad
- Eliminar clientes por rango de edad

---

# Estructura del proyecto

```
proyecto-clientes
│
├── public
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
└── README.md
```

---

# Endpoints de la API

### Obtener todos los clientes

```
GET /clientes
```

---

### Buscar cliente por RUT

```
GET /clientes?rut=<rut>
```

---

### Buscar clientes por edad

```
GET /clientes?edad=<edad>
```

---

### Buscar clientes por rango de edad

```
GET /clientes?edadMin=<min>&edadMax=<max>
```

---

### Buscar clientes por nombre o prefijo

```
GET /clientes?nombre=<nombre>
```

---

### Crear cliente

```
POST /clientes
```

Body JSON:

```
{
  "rut": "12345678-9",
  "nombre": "Juan Perez",
  "edad": 30
}
```

---

### Modificar nombre de cliente

```
PUT /clientes/:rut
```

Body JSON:

```
{
  "nombre": "Nuevo Nombre"
}
```

---

### Eliminar cliente por RUT

```
DELETE /clientes/:rut
```

---

### Eliminar clientes por edad

```
DELETE /clientes?edad=<edad>
```

---

### Eliminar clientes por rango de edad

```
DELETE /clientes?edadMin=<min>&edadMax=<max>
```

---

# Instalación

1. Clonar el repositorio

```
git clone https://github.com/usuario/clientes-api-filtros-node-postgres.git
```

2. Instalar dependencias

```
npm install
```

3. Configurar variables de entorno creando un archivo `.env`

```
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=clientesdb
DB_PORT=5432
```

4. Ejecutar el servidor

```
node server.js
```

5. Abrir en el navegador

```
http://localhost:3000
```

---

# Base de datos

Tabla utilizada:

```sql
CREATE TABLE clientes (
  rut VARCHAR(20) PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL
);
```

---

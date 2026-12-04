# ControlLabs API — Sesiones 5 y 6

Proyecto Express + TypeScript con arquitectura por capas, PostgreSQL, Prisma ORM y autenticación JWT con autorización RBAC.

## Qué se agregó

### Sesión 5 — Servicios y persistencia
- Esquema Prisma para `users`, `rooms`, `equipment`, `loans`, `loan_equipment` e `incidents`.
- Cliente Prisma compartido y conexión PostgreSQL desde variables `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD` y `PGSCHEMA`.
- `PrismaLoanRepository` implementa el contrato `LoanRepository`.
- `LoanService` mantiene la coordinación del caso de uso; el controller no contiene consultas SQL.
- El identificador `BIGINT` se entrega como texto para serializarlo sin perder precisión.
- Se conserva `db/controllabs.sql`, incluyendo la tabla adicional `loan_equipment` que ya tenía este proyecto.

### Sesión 6 — JWT y RBAC
- Login `POST /api/v1/auth/login` con bcrypt.
- Perfil `GET /api/v1/auth/me`.
- JWT HS256, emisor y audiencia definidos, duración de 15 minutos.
- Middleware `authenticate` y `authorize`.
- Roles válidos: `ADMIN`, `GUARDA`, `INSTRUCTOR`.
- Préstamos protegidos: el guarda autenticado queda como creador; el servicio comprueba que el instructor destinatario exista y esté activo; guardas e instructores solo consultan sus préstamos; solo el instructor asignado puede aceptar.
- Respuestas 401 (sin autenticación), 403 (sin permiso), 404 y 409.

## Requisitos previos
- Node.js 18 o superior.
- PostgreSQL instalado y activo.
- Una base de datos llamada `controllabs` (o el nombre que configures).

## Instalación

1. Abre una terminal en la carpeta raíz del proyecto.
2. Instala dependencias:

```bash
npm install
```

3. Copia `.env.example` como `.env` y cambia los valores por los de tu PostgreSQL. `JWT_SECRET` debe ser una cadena aleatoria de al menos 32 bytes. No compartas el archivo `.env`.

4. Si la base todavía no existe, créala:

```powershell
psql -U postgres -c "CREATE DATABASE controllabs;"
```

5. Si la base está vacía, ejecuta el SQL inicial una sola vez:

```powershell
psql -U postgres -d controllabs -f .\bd.sql
```

**Si ya tienes tablas o información, NO ejecutes `bd.sql` de nuevo.** En ese caso aplica solo el parche:

```bash
npx prisma db execute --schema prisma/schema.prisma --file prisma/patches/add_user_password_hash.sql
```

6. Genera Prisma Client y valida:

```bash
npm run db:generate
npx prisma validate
```

7. Compila y ejecuta:

```bash
npm run build
npm run dev
```

La API inicia en `http://localhost:5000` (o el puerto configurado).

## Preparar una contraseña para los usuarios de prueba

El SQL inicial crea usuarios de ejemplo, pero por seguridad no asigna contraseñas conocidas. Hasta que se asigne un hash, el login de esas cuentas debe fallar.

En PowerShell, genera un hash bcrypt sin guardar la contraseña en el proyecto:

```powershell
$env:INITIAL_PASSWORD = Read-Host "Escribe una contraseña temporal"
node -e "require('bcryptjs').hash(process.env.INITIAL_PASSWORD, 12).then(console.log)"
Remove-Item Env:INITIAL_PASSWORD
```

Copia el hash que imprime y actualiza el usuario correspondiente en PostgreSQL:

```sql
UPDATE users
SET password_hash = 'PEGA_AQUI_EL_HASH'
WHERE email = 'guarda.seguridad@sena.edu.co';
```

Repite para el usuario instructor o administrador que vayas a probar. Usa contraseñas distintas y no las incluyas en capturas ni archivos del proyecto.

## Probar autenticación en Postman

### 1. Iniciar sesión

`POST http://localhost:5000/api/v1/auth/login`

Body → raw → JSON:

```json
{
  "email": "guarda.seguridad@sena.edu.co",
  "password": "TU_CONTRASEÑA"
}
```

La respuesta contiene `accessToken`, `expiresIn` y un perfil sin contraseña ni hash.

### 2. Consultar el perfil

`GET http://localhost:5000/api/v1/auth/me`

Header:

```text
Authorization: Bearer PEGA_EL_ACCESS_TOKEN
```

### 3. Crear un préstamo

`POST http://localhost:5000/api/v1/loans`

Header: `Authorization: Bearer TOKEN_DEL_GUARDA`

```json
{
  "roomId": "UUID_REAL_DE_UN_AMBIENTE",
  "instructorId": "UUID_REAL_DEL_INSTRUCTOR",
  "numeroPc": 1
}
```

El `guardaId` ya no se envía: se toma del usuario autenticado.

### 4. Consultar préstamos

- `GET /api/v1/loans/search` — requiere token.
- `GET /api/v1/loans/:id` — requiere token.
- ADMIN consulta todos; GUARDA consulta los que creó; INSTRUCTOR consulta los asignados.

### 5. Aceptar préstamo

`PUT /api/v1/loans/:id/accept`

Solo el instructor asignado puede aceptar. La primera aceptación cambia el estado a `APROBADO_Y_FIRMADO`; una segunda aceptación devuelve 409.

## Rutas que siguen pendientes
Los controladores originales de usuarios, ambientes, equipos, novedades y dashboard conservan sus respuestas 501. La sesión 5 presenta esos módulos como la siguiente ruta de ampliación; este paquete implementa la persistencia relacional y el flujo de préstamos descrito en la guía, sin inventar reglas de negocio que el material deja pendientes de confirmar.

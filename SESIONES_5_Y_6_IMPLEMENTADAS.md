# Evidencias técnicas — ControlLabs sesiones 5 y 6

## Sesión 5: capa de servicios y persistencia real

La API separa las responsabilidades:
- **Controller:** recibe la petición HTTP y entrega la respuesta.
- **Service:** coordina el caso de uso.
- **Repository:** define el contrato de persistencia.
- **PrismaLoanRepository:** implementa el contrato usando Prisma ORM y PostgreSQL.

La base relacional contiene usuarios, ambientes, equipos, préstamos, relación de equipos prestados e incidentes. Las claves primarias, foráneas y restricciones CHECK permanecen en PostgreSQL. Los nombres camelCase de TypeScript se relacionan con las columnas snake_case mediante `@map`.

El servicio de préstamos utiliza `LoanRepository`, mientras que `container.ts` conecta la implementación Prisma. El ID de préstamo es BIGINT y se transforma a texto al responder JSON.

## Sesión 6: autenticación y autorización

- **Autenticación:** verifica correo y contraseña con bcrypt y genera un JWT firmado.
- **JWT:** HS256, emisor `controllabs-api`, audiencia `controllabs-client`, expiración de 900 segundos.
- **Autorización RBAC:** permite o niega operaciones de acuerdo con `ADMIN`, `GUARDA` e `INSTRUCTOR`.
- **Identidad segura:** `guardaId` se toma de `req.user.id`, no del body.
- **Alcance:** el guarda consulta préstamos propios, el instructor los asignados y ADMIN todos.
- **Aceptación:** solo el instructor asignado puede aceptar el préstamo.

## Códigos HTTP esperados

| Código | Significado |
|---|---|
| 200 | Consulta, login o aceptación correcta |
| 201 | Préstamo creado |
| 400 | Datos o parámetros inválidos |
| 401 | Falta token o credenciales incorrectas |
| 403 | Usuario autenticado sin permiso |
| 404 | Préstamo inexistente o fuera del alcance del usuario |
| 409 | Préstamo que ya fue aceptado |
| 500 | Error inesperado |

## Nota sobre usuarios de prueba

Los usuarios insertados por el SQL inicial no tienen contraseña. Se debe asignar un hash bcrypt a cada cuenta que se vaya a usar para iniciar sesión. El procedimiento está en `README.md`.

# Side B - Aplicación web de tienda de CDs y vinilos

## Requisitos previos

- Acceso a [Killercoda](https://killercoda.com/).
- Playground de Ubuntu.

## 1. Preparar el entorno

Instalar Docker Compose V2 para evitar incompatibilidades con versiones antiguas.

```bash
apt-get update
apt-get install -y docker-compose-v2
```

Comprobar las versiones instaladas:

```bash
docker --version
docker compose version
```

## 2. Clonar el repositorio

```bash
git clone https://github.com/gutierrezgoc/talent-side-b.git
cd talent-side-b
```

## 3. Levantar la aplicación

```bash
docker compose up -d --build
```

Comprobar que los servicios están en ejecución:

```bash
docker compose ps
```

Esperar a que el backend y la base de datos estén en estado `healthy`.

## 4. Acceder a la aplicación

Desde Killercoda, abrir el menú de las tres líneas, seleccionar **Traffic / Ports** e introducir el puerto `3000` para acceder a la tienda desde el navegador.

| Servicio | Puerto |
|---|---|
| Frontend (React + Nginx) | 3000 |
| Backend (Spring Boot) | 8080 |
| Base de datos (PostgreSQL, interno) | 5432 |

## 5. Comandos útiles

| Comando | Descripción |
|---|---|
| `docker compose up -d` | Levantar la aplicación|
| `docker compose up -d --build` | Construir las imágenes y levantar los servicios|
| `docker compose ps` | Consultar el estado de los servicios|
| `docker compose down` | Detener y eliminar los contenedores|
| `docker compose logs` | Consultar los logs de todos los servicios|
| `docker compose logs -f backend` | Consultar los logs del backend |
| `docker compose logs -f frontend` | Consultar los logs del frontend|
| `docker compose logs -f database` | Consultar los logs de PostgreSQL |
| `docker compose restart frontend` | Reiniciar el frontend|
| `docker ps` | Listar los contenedores en ejecución |
| `docker images` | Listar las imágenes disponibles |

Para salir de la visualización de logs, pulsar `Ctrl + C`.

## 6. Aplicar modificaciones

Después de modificar el código fuente:

```bash
docker compose down
docker compose up -d --build
```

Después de modificar las variables de entorno (`.env`):

```bash
docker compose down
docker compose up -d
```

## 7. Comprobaciones

Comprobar el estado del backend:

```bash
curl http://localhost:8080/actuator/health
```

Consultar el catálogo:

```bash
curl http://localhost:3000/api/products
```

Consultar la configuración de la tienda:

```bash
curl http://localhost:3000/api/config
```

Acceder a PostgreSQL:

```bash
docker compose exec database psql -U sideb -d sideb
```

Para salir de PostgreSQL, ejecutar `\q`.
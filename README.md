# Servidor HTTP Nativo con Node.js - CRUD de Productos y Clientes

## Objetivo
El objetivo de este proyecto es desarrollar un servidor HTTP nativo en Node.js utilizando TypeScript, sin depender de frameworks externos como Express. La aplicación proporciona una API REST completa para realizar operaciones CRUD (Create, Read, Update, Delete) sobre las entidades de **Productos** y **Clientes**, garantizando la validación estricta de datos, el manejo de errores y la persistencia en archivos JSON locales.

---

## Tecnologías Utilizadas
* **Node.js** (Módulo nativo `http`)
* **TypeScript**
* **pnpm** (Gestor de paquetes)
* **tsx** (Ejecutor de TypeScript en tiempo de desarrollo)
* **Postman** (Pruebas de la API REST)

---

## Instalación y Configuración del Proyecto

Sigue estos pasos para instalar y configurar el entorno localmente:

1. **Ubicar la carpeta del proyecto:**  
   Asegúrate de estar en la raíz de la carpeta `Servidor-crud-HT`.

2. **Instalar las dependencias de desarrollo:**  
   Utilizando `pnpm`, ejecuta el siguiente comando para instalar TypeScript, las definiciones de Node.js y el motor de ejecución `tsx`:
   ```bash
   pnpm install

## Ejecución del Servidor

Para iniciar el servidor HTTP nativo en el entorno de desarrollo con recarga en tiempo real (*hot reload*:

```bash
pnpm run dev

Una vez ejecutado el comando, verás en la consola la confirmación del servidor activo y escuchando peticiones:

=================================
Servidor escuchando en puerto 3000
http://localhost:3000
=================================

## Rutas Disponibles (API REST)

Todas las peticiones y respuestas son manejadas exclusivamente en formato JSON (`Content-Type: application/json`).

### 📦 Módulo de Productos

Gestión de la entidad **Producto** (`id`, `nombre`, `descripcion`, `precio`, `stock`, `categoria`, `estado`).

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| **GET** | `/productos` | Muestra el listado completo de productos almacenados |
| **GET** | `/productos/:id` | Busca y retorna un producto según su ID |
| **POST** | `/productos` | Crea y guarda un nuevo producto en el sistema |
| **PUT** | `/productos/:id` | Actualiza la información de un producto existente |
| **DELETE** | `/productos/:id` | Elimina permanentemente un producto por su ID |

---

### 👤 Módulo de Clientes

Gestión de la entidad **Cliente** (`id`, `nombre`, `apellido`, `correo`, `telefono`, `direccion`, `estado`).

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| **GET** | `/clientes` | Muestra el listado completo de clientes registrados |
| **GET** | `/clientes/:id` | Busca y retorna un cliente según su ID |
| **POST** | `/clientes` | Registra un nuevo cliente |
| **PUT** | `/clientes/:id` | Actualiza la información de un cliente según su ID |
| **DELETE** | `/clientes/:id` | Elimina permanentemente a un cliente por su ID |
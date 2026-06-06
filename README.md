# AlmaNatura - Frontend

Frontend de la plataforma de agenda cultural rural AlmaNatura, desarrollado con React 19 y Vite.

## Tecnologías

- **React**: 19.2.6
- **Vite**: 8.0.12
- **React Router**: 7.15.0
- **Axios**: 1.16.0
- **Framer Motion**: 12.38.0
- **Lucide React**: 1.14.0
- **CSS Modules**

## Requisitos previos

- Node.js 18+
- NPM o Yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variable de entorno:
```bash
cp .env.example .env
```

4. Editar el archivo `.env` y configurar la URL del backend:
```env
VITE_API_URL=http://127.0.0.1:8000/api
```

## Ejecución en desarrollo

```bash
npm run dev
```
El servidor estará disponible en `http://localhost:5173`

## Build para producción

```bash
npm run build
```

Los archivos compilados se generarán en la carpeta `dist/`.

## Preview del build

```bash
npm run preview
```

## Estructura del proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.module.css
│   │   ├── Footer.jsx
│   │   ├── Footer.module.css
│   │   ├── EventFilters.jsx
│   │   ├── EventFilters.module.css
│   │   ├── Pagination.jsx
│   │   ├── Pagination.module.css
│   │   ├── TextSizeControls.jsx
│   │   ├── TextSizeControls.module.css
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.module.css
│   │   ├── Eventos.jsx
│   │   ├── Eventos.module.css
│   │   ├── Contacto.jsx
│   │   ├── Contacto.module.css
│   │   ├── admin/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AdminEventos.jsx
│   │   │   └── AdminAgentes.jsx
│   │   └── agent/
│   │       ├── Login.jsx
│   │       └── Dashboard.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── vite.config.js
└── package.json
```

## Características

- **Diseño responsive**: Optimizado para escritorio, tablet y móvil
- **Mobile First**: Enfoque prioritario en experiencia móvil
- **Accesibilidad**: Controles de tamaño de texto para usuarios con baja alfabetización digital
- **Autenticación**: Login para administradores y agentes
- **Filtrado y paginación**: Búsqueda eficiente de eventos por categoría
- **Animaciones suaves**: Transiciones con Framer Motion
- **CSS Modules**: Estilos encapsulados por componente

## Rutas públicas

- `/` - Página principal con carrusel de eventos
- `/eventos` - Listado de eventos con filtros y paginación
- `/contacto` - Formulario de contacto

## Rutas de administración

- `/login` - Login de administrador
- `/admin/dashboard` - Panel de administración
- `/admin/eventos` - Gestión de eventos
- `/admin/agentes` - Gestión de agentes

## Rutas de agentes

- `/agent/login` - Login de agente
- `/agent/dashboard` - Panel de agente

## Despliegue en producción

1. Build del proyecto:
```bash
npm run build
```

2. Subir la carpeta `dist/` al servidor web

3. Configurar servidor web (Apache/Nginx) para servir archivos estáticos

4. Configurar redirección de rutas a `index.html` (para React Router)

### Ejemplo de configuración Nginx:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://127.0.0.1:8000/api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Variables de entorno

- `VITE_API_URL`: URL del backend API (default: `http://127.0.0.1:8000/api`)

## Licencia

MIT

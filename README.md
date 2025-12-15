# Task Management Frontend

Este es el frontend de la aplicación de gestión de tareas desarrollado con Angular 21.

## Características

- **Framework**: Angular 21
- **UI Library**: Angular Material
- **Gestión de Estado**: Servicios Angular
- **Testing**: Vitest
- **Estilos**: SCSS

## Funcionalidades

- Dashboard principal con resumen de tareas
- Gestión completa de proyectos (CRUD)
- Gestión completa de tareas (CRUD)
- Interfaz responsive con Angular Material
- Interceptores para manejo de errores
- Servicios modulares para API

## Estructura del Proyecto

```
src/
├── app/
│   ├── core/                 # Servicios principales y modelos
│   │   ├── models/          # Interfaces y tipos
│   │   ├── services/        # Servicios de API
│   │   └── interceptors/    # Interceptores HTTP
│   ├── features/            # Módulos de funcionalidades
│   │   ├── dashboard/       # Dashboard principal
│   │   ├── projects/        # Gestión de proyectos
│   │   └── tasks/           # Gestión de tareas
│   └── shared/              # Componentes compartidos
│       └── components/      # Componentes reutilizables
├── environments/            # Configuraciones de entorno
└── assets/                  # Recursos estáticos
```

## Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd Frontend
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura el entorno:
   - Edita `src/environments/environment.ts` con la URL de tu backend

## Desarrollo

Para ejecutar el servidor de desarrollo:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`

## Build

Para construir el proyecto para producción:

```bash
npm run build
```

Los archivos de build se generarán en el directorio `dist/`

## Testing

Para ejecutar las pruebas:

```bash
npm test
```

## Tecnologías Utilizadas

- **Angular 21**: Framework principal
- **Angular Material**: Componentes UI
- **Angular CDK**: Herramientas de desarrollo
- **RxJS**: Programación reactiva
- **TypeScript**: Lenguaje de programación
- **SCSS**: Preprocesador CSS
- **Vitest**: Framework de testing

## API Backend

Este frontend está diseñado para trabajar con el backend de Spring Boot. Asegúrate de que el backend esté ejecutándose en el puerto configurado en `environment.ts`.

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
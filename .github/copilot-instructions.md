# Instrucciones para agentes de IA en este repositorio

## Arquitectura y componentes principales
- Proyecto React + TypeScript, estructurado para una SPA moderna usando Vite.
- Los componentes principales están en la carpeta `components/` (ej: `Header.tsx`, `Hero.tsx`, `Footer.tsx`, etc.).
- El punto de entrada es `App.tsx` y `index.tsx`.
- El flujo de datos sigue el patrón estándar de React (props, estado local). No se detectan stores globales ni contextos personalizados.

## Flujos de desarrollo críticos
- **Instalación:** Ejecuta `npm install` para instalar dependencias.
- **Variables de entorno:** Crea `.env.local` y define `GEMINI_API_KEY` para la integración con Gemini API.
- **Ejecución local:** Usa `npm run dev` para iniciar el servidor de desarrollo (Vite).
- **Build de producción:** Usa `npm run build` para generar la versión optimizada en la carpeta `dist/`.
- **No se detectan scripts de test ni configuración de testing.**

## Convenciones y patrones específicos
- Los componentes están organizados por funcionalidad en `components/`.
- Se utiliza CSS global en `index.css`.
- No se detectan hooks personalizados ni patrones avanzados de composición.
- No hay integración directa con backend; la comunicación externa es vía Gemini API (clave en `.env.local`).

## Dependencias e integración
- Basado en React, TypeScript y Vite.
- Integración con Gemini API mediante clave de entorno.
- No se detectan middlewares, routers ni gestión avanzada de estado.

## Ejemplo de flujo típico
```sh
npm install
# Edita .env.local y agrega GEMINI_API_KEY=tu_clave
npm run dev
```

## Archivos clave
- `App.tsx`, `index.tsx`: Entradas principales.
- `components/`: Componentes reutilizables.
- `index.css`: Estilos globales.
- `.env.local`: Variables de entorno (no versionado).

## Notas
- Sigue el patrón de componentes funcionales.
- Si agregas integración con backend, documenta endpoints y flujos.
- Mantén las instrucciones actualizadas si cambian los flujos de build o dependencias.

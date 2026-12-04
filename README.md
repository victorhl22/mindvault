MindVault — El teu segon cervell

Aplicación web para gestionar notas y tareas personales. En esta fase se ha configurado la arquitectura base del proyecto (frontend y backend) y se ha construido la primera interfaz funcional en React con TypeScript, siguiendo una metodología guiada por pruebas (TDD).

📁 Estructura del proyecto

mindvault/
├── .gitignore                 # Exclusión de dependencias, entornos virtuales y secretos (.env)
├── backend/
│   ├── config.py              # Carga centralizada de variables de entorno (python-dotenv)
│   ├── pytest.ini             # Configuración de rutas de ejecución para Pytest
│   └── .env.example           # Plantilla de variables de entorno
└── frontend/
    ├── vite.config.ts         # Configuración de Vite y Vitest (entorno jsdom)
    └── src/
        ├── types.ts           # Interfaces TypeScript (Note y Task)
        ├── App.tsx            # Componente raíz con datos de ejemplo
        ├── components/        # Header, NoteCard, NoteList y TaskCard
        └── tests/             # setup.ts + 5 suites de pruebas (14 tests en total)


⚙️ Instalación y comandos principales

1. Backend (Variables de entorno)

El archivo .env contiene secretos y nunca se sube a Git. Para inicializarlo en local:

cd backend
cp .env.example .env   # En Windows: copy .env.example .env


Toda la configuración (BBDD, GEMINI_MODEL, JWT_SECRET, GEMINI_API_KEY) se lee desde un único punto en backend/config.py.

2. Frontend (React + TypeScript + Vitest)

Desde la carpeta frontend/:

npm install          # Instalar dependencias
npm run dev          # Iniciar servidor local en http://localhost:5173
npm test             # Ejecutar los 14 tests unitarios y de integración
npm run typecheck    # Validar tipos con el compilador de TypeScript (tsc)


🧩 Arquitectura y decisiones técnicas

Tipado estricto (src/types.ts): Define los contratos Note y Task. Se importan con import type porque solo existen en tiempo de compilación y no generan código JavaScript extra.

Componentes puros y semánticos: La interfaz se divide en componentes sin estado (Header, NoteCard, NoteList, TaskCard) que reciben datos de lectura mediante props desde App.tsx, utilizando HTML semántico (<header>, <main>, <section>, <article>) y renderizado de listas con claves únicas (key={note.id}).

Metodología TDD (Rojo → Verde): Primero se definieron los tipos y los 5 archivos de test (consultando el DOM exclusivamente por roles accesibles y textos visibles, sin selectores frágiles), y después se implementaron los componentes hasta superar todas las pruebas.

Doble capa de validación (test vs. typecheck): Mientras que npm test verifica el comportamiento visual en el DOM simulado, npm run typecheck garantiza la integridad estructural de los datos antes de ejecutar el código, detectando errores que las pruebas visuales podrían pasar por alto (como la ausencia de una propiedad obligatoria en un objeto).
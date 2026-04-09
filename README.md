# HistoriasUsuario-TypeScript

Instrucciones rápidas:

- Instalar dependencias:

```bash
npm install
```

- Ejecutar en modo desarrollo:

```bash
npm start
```

Funcionalidades implementadas en la rama `historiadeusuario2`:

- Login modular (`src/components/Login.tsx`) que usa `src/utils/auth.ts`.
- Interfaz `User` en `src/interfaces/User.ts` y datos mock en `src/data/users.ts`.
- `UserStore` con métodos CRUD y logs simulados en `src/utils/UserStore.ts`.
- Decorador `WithDefaults` en `src/utils/decorators.ts` que enriquece usuarios creados.

# Getting Started with Create React App (E-Commerce Lite)

Este proyecto cumple con la implementación de varias Historias de Usuario usando React + TypeScript.

## Novedades (Rama historiadeusuario2)

**TASK 1: Implementación de Login Modular**
- Validación de credenciales empleando usuarios mockeados (`admin`/`adminpassword` o `user1`/`user123`).
- Redirección con `react-router-dom` al Dashboard tras login exitoso.

**TASK 2: Clase con operaciones CRUD y Logs Simulados**
- `UserStore` en `utils/UserStore.ts` soporta `list`, `findByName`, `create`, `update`, `remove`.
- Imprime requests simulados por consola (GET, POST, PATCH, DELETE).

**TASK 3: Decoradores**
- El método `create` usa el decorador `@ExtendUser()`. Se inyectan automáticamente los datos `role: "user"` y la marca de tiempo `createdAt`.
- Configuramos `experimentalDecorators` a `true` en el `tsconfig.json`.

---

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

## Preparación para GitHub

Para dejar este proyecto listo para subir a tu cuenta de GitHub sigue estos pasos desde la raíz del proyecto:

1. Inicializar el repositorio (si aún no está inicializado):

```bash
git init
git add .
git commit -m "chore: inicial commit"
```

2. Crear y cambiar a la rama solicitada:

```bash
git checkout -b historiaUsuario1
```

3. Crear el repositorio remoto en GitHub (usa la interfaz web) y después conectar el remoto y subir la rama:

```bash
git remote add origin https://github.com/tu-usuario/nombre-del-repo.git
git push -u origin historiaUsuario1
```

Sustituye `tu-usuario` y `nombre-del-repo` por tu cuenta y nombre de repositorio en GitHub.

Si prefieres usar SSH, usa la URL SSH que te proporciona GitHub en lugar de la HTTPS.


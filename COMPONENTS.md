# Componentes UI Reutilizables

Se agregaron componentes reutilizables tipados en TypeScript en `src/components/ui/`:

- `Button`: acepta `text`, `variant?: "primary" | "secondary" | "danger"`, `size?: "sm" | "md" | "lg"`, `disabled`, `loading`, `leftIcon`, `rightIcon`, `onClick`.
- `Badge`: acepta `label`, opcional `status?: "success" | "warning" | "info" | "error" | "neutral"`, y `icon`.
- `Card`: acepta `title`, `type: "green" | "white" | "black"`, `badges` (obligatorio), `imageUrl?`, `footer?`.

Ejemplo: `ProductCard` fue refactorizado para usar `Card`, `Badge` y `Button` y muestra un listado de tarjetas en el `Dashboard`.

Para ver la demo localmente:

```bash
npm install
npm start
```

Los componentes están documentados inline y tipados para evitar errores en tiempo de compilación.

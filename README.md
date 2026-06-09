# ⚡ UltraCMS — Headless Content Management Engine

> Un gestor de contenidos Headless premium, 100% marca blanca y multi-proyecto, integrado con Supabase y diseñado con Next.js 16, React 19 y Tailwind CSS v4.

**UltraCMS** es una plataforma de administración de contenidos moderna y desacoplada. A diferencia de los CMS tradicionales atados a una única base de datos, UltraCMS permite a desarrolladores y clientes conectarse de forma dinámica a cualquier repositorio/proyecto de Supabase en caliente.

---

## ✨ Características Principales

*   **🔌 Conexión Dinámica (Multi-Proyecto)**: Conecta el CMS a cualquier proyecto de Supabase ingresando la URL y Anon Key desde la pantalla de login. Las credenciales se almacenan de manera segura en cookies y se comparten en SSR y Middleware.
*   **📂 Gestión de Contenidos Completa**:
    *   **Artículos / Blog**: Editor de publicaciones con soporte para internacionalización (ES/EN) y conteo de interacciones/likes.
    *   **Servicios**: Administrador de servicios y prestaciones dinámicas.
    *   **Mensajes / Prospectos**: Bandeja de entrada unificada para gestionar clientes interesados y correos provenientes del sitio web.
    *   **Calendario**: Ajuste de disponibilidad en tiempo real bloqueando días completos o bloques horarios específicos.
*   **🎨 Sistema de Diseño Sincronizado**: Los colores, tipografías y variables se configuran en un archivo central `DESIGN.MD`. Un script en tiempo real compila y genera `src/app/globals.css` automáticamente.
*   **⌨️ Atajo de Teclado Global**: Presiona `Ctrl + B` o `Cmd + B` (Mac) en cualquier lugar del sitio para alternar instantáneamente entre el modo Claro y Oscuro.
*   **🧩 Componentes Homologados**: Todos los estados vacíos (empty states) están unificados bajo el componente adaptativo `<EmptyState />` con soporte nativo para contrastes oscuros y claros.

---

## 🛠️ Stack Tecnológico

*   **Framework**: [Next.js 16 (App Router)](https://nextjs.org/) con soporte de Server Components.
*   **Lógica de Renderizado**: [React 19](https://react.dev/).
*   **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) & Tailwind Typography.
*   **Base de Datos & Auth**: [Supabase](https://supabase.com/) (usando `@supabase/ssr` para autenticación persistente).
*   **Internacionalización**: [next-intl](https://next-intl-docs.vercel.app/).
*   **Animaciones**: [Framer Motion](https://www.framer.com/motion/).

---

## 🚀 Inicio Rápido

### 1. Clonar el repositorio
```bash
git clone https://github.com/ultracms/ultracms-website.git
cd ultracms-website
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Variables de Entorno (Opcional por defecto)
Crea un archivo `.env.local` en la raíz del proyecto para definir una base de datos por defecto (fallback local):
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Opcionales para el envío de formularios de contacto
RESEND_API_KEY=re_tu_key_aqui
CONTACT_EMAIL=admin@tusitio.com
```

### 4. Inicializar Base de Datos en Supabase
Si deseas aprovisionar las tablas en tu nuevo proyecto de Supabase, copia y ejecuta las sentencias del script SQL en el editor SQL de tu panel de control de Supabase:
*   [SUPABASE_SCHEMA.md](file:///Users/fcophox/code/ultracms-website-fcophox/SUPABASE_SCHEMA.md)

### 5. Ejecutar el servidor de desarrollo
El comando `dev` ejecuta concurrentemente el servidor de Next.js y el vigilante de tokens de diseño (`sync-design.mjs`):
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🎨 Personalización del Sistema de Diseño

El sistema de diseño cuenta con una única fuente de verdad: el archivo `DESIGN.MD`.
Para cambiar la tipografía (como la actual `Sansation`) o los colores del CMS, edita los tokens en la sección `---tokens`:

```markdown
colors.background.light: "#F2F4F6"
colors.background.dark: "#0D0F12"
colors.foreground.light: "#1A1F23"
fonts.sans: "Sansation, system-ui, sans-serif"
```

El script `sync-design.mjs` regenerará `src/app/globals.css` al guardar los cambios de forma automática.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

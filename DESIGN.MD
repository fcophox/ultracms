# DESIGN — Master Control


**Build · Big Pickle OpenCode Zen**

> Fuente de verdad del sistema de diseño.
> Modifica este archivo y los estilos se actualizan en tiempo real.

---

## Tokens

```
---tokens
colors.background.light: "#F2F4F6"
colors.background.dark: "#0D0F12"
colors.foreground.light: "#1A1F23"
colors.foreground.dark: "#F2F4F6"
colors.primary.light: "#0F2A2E"
colors.primary.dark: "#B7CEC7"
colors.secondary.light: "#3A464D"
colors.secondary.dark: "#8A9299"
colors.accent.light: "#B7CEC7"
colors.accent.dark: "#DDE3E6"
colors.muted.light: "#8A9299"
colors.muted.dark: "#8A9299"
colors.surface.light: "#ffffff"
colors.surface.dark: "#14171C"
colors.border.light: "#DDE3E6"
colors.border.dark: "#1C2126"
fonts.sans: "Sansation, system-ui, sans-serif"
fonts.mono: "Geist Mono, Fira Code, monospace"
spacing.xs: "0.25rem"
spacing.sm: "0.5rem"
spacing.md: "1rem"
spacing.lg: "1.5rem"
spacing.xl: "2rem"
spacing.2xl: "4rem"
radii.sm: "0.375rem"
radii.md: "0.5rem"
radii.lg: "1rem"
radii.full: "9999px"
breakpoints.sm: "40rem"
breakpoints.md: "48rem"
breakpoints.lg: "64rem"
breakpoints.xl: "80rem"
breakpoints.2xl: "96rem"
shadows.sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)"
shadows.md: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
shadows.lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)"
animations.fast: "150ms"
animations.normal: "300ms"
animations.slow: "500ms"
---
```

---

## Colores

| Variable   | Light      | Dark       | Uso              |
|------------|------------|------------|------------------|
| background | `#F2F4F6`  | `#0D0F12`  | Fondo página     |
| foreground | `#1A1F23`  | `#F2F4F6`  | Texto principal  |
| surface    | `#ffffff`  | `#14171C`  | Tarjetas         |
| border     | `#DDE3E6`  | `#1C2126`  | Bordes           |
| primary    | `#0F2A2E`  | `#B7CEC7`  | Acción principal |
| secondary  | `#3A464D`  | `#8A9299`  | Acción secundaria|
| accent     | `#B7CEC7`  | `#DDE3E6`  | Énfasis          |
| muted      | `#8A9299`  | `#8A9299`  | Texto secundario |

## Tipografía

| Rol   | Font Stack                          |
|-------|-------------------------------------|
| Sans  | `Sansation, system-ui, sans-serif`       |
| Mono  | `Geist Mono, Fira Code, monospace`  |

## Espaciado

| Token | Valor     |
|-------|-----------|
| xs    | `0.25rem` |
| sm    | `0.5rem`  |
| md    | `1rem`    |
| lg    | `1.5rem`  |
| xl    | `2rem`    |
| 2xl   | `4rem`    |

## Radios

| Token | Valor       |
|-------|-------------|
| sm    | `0.375rem`  |
| md    | `0.5rem`    |
| lg    | `1rem`      |
| full  | `9999px`    |

## Sombras

| Token | Valor                                        |
|-------|----------------------------------------------|
| sm    | `0 1px 2px 0 rgb(0 0 0 / 0.05)`             |
| md    | `0 4px 6px -1px rgb(0 0 0 / 0.1)`           |
| lg    | `0 10px 15px -3px rgb(0 0 0 / 0.1)`         |

## Animaciones

| Token  | Valor    |
|--------|----------|
| fast   | `150ms`  |
| normal | `300ms`  |
| slow   | `500ms`  |

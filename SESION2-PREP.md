# Preparación para la Sesión 2 — Git Branching

¡Hola! Si ya completaste la Sesión 1, estás listo para lo que sigue.

## ¿Qué viene en S2?

La Sesión 2 se llama **"Ramas que no duelen"** y cubre:

- Crear y navegar ramas con `git branch` / `git checkout -b`
- Mergear ramas y entender el historial con `git log --graph`
- Resolver conflictos de merge paso a paso

## Repos que usaremos en S2

| Repo | Propósito |
|------|-----------|
| [workshop-git-s1-vacio](https://github.com/Govil-web/workshop-git-s1-vacio) | Base limpia para la demo en vivo |
| [workshop-git-s1-env](https://github.com/Govil-web/workshop-git-s1-env) | Conflicto pre-armado para resolver en pareja |
| [workshop-git-s1-practica](https://github.com/Govil-web/workshop-git-s1-practica) | Historial de demo — git log --graph |

## Qué hacer antes de la sesión

```bash
# Clona los repos de S2 si aún no los tienes
git clone https://github.com/Govil-web/workshop-git-s1-vacio
git clone https://github.com/Govil-web/workshop-git-s1-env
git clone https://github.com/Govil-web/workshop-git-s1-practica

# Verifica que puedes ver las ramas del repo de conflicto
cd workshop-git-s1-env
git branch -a
```

## Recordatorio de S1

Los archivos de práctica de la Sesión 1 siguen disponibles en este repo:
`auth.js`, `calculator.js`, `filter.js`, `logger.js`, `utils.js`

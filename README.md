# Taller Git: escenarios de conflicto (paso a paso)

Este repo es para practicar conflictos Git de forma interactiva

## Reglas del ejercicio

- Cada persona trabaja en su propia rama salvo en el Escenario 2.
- Siempre usa `git status` para entender que esta pasando.
- Si aparece un conflicto, no borres el archivo: resuelvelo a mano y commitea.

## Archivos del repo

- `auth.js`
- `calculator.js`
- `filter.js`
- `logger.js`
- `utils.js`
- `COMMITS.md`

---

# Escenario 1: "Choque de Trenes" (PR con conflicto)

## Objetivo
Dos ramas modifican la misma linea y el PR queda en conflicto.

## Archivo a usar
`auth.js`

## Linea a tocar
Dentro de `CONFIG`, cambia la linea de `timeout`.

### Dev A (rama feature-estilos)

```bash
git checkout main
git pull origin main
git checkout -b feature-estilos
```

Cambios (solo esta linea en `auth.js`):

```js
timeout: 5000,
```

```bash
git add auth.js
git commit -m "feat: aumentar timeout auth"
git push -u origin feature-estilos
```

Abrir PR a `main`.

### Dev B (rama feature-darkmode)

```bash
git checkout main
git pull origin main
git checkout -b feature-darkmode
```

Cambios (misma linea en `auth.js`):

```js
timeout: 1000,
```

```bash
git add auth.js
git commit -m "feat: reducir timeout auth"
git push -u origin feature-darkmode
```

Abrir PR a `main`.

### Que debe pasar
Se mergea primero el PR de Dev A. El PR de Dev B queda en conflicto.

## Resolucion (Dev B)

```bash
git checkout feature-darkmode
git pull origin main
```

- Abre `auth.js`.
- Resuelve el conflicto eligiendo el valor final de `timeout`.
- Quita los marcadores `<<<<<<<`, `=======`, `>>>>>>>`.

```bash
git add auth.js
git commit -m "fix: resolver conflicto de timeout"
git push
```

---

# Escenario 2: "Descuido en el Pull" (conflicto en main)

## Objetivo
Simular un push rechazado por no hacer pull en `main`.

## Archivo a usar
`COMMITS.md`

### Dev A (trabaja en main)

```bash
git checkout main
git pull origin main
```

Cambia esta linea:

```md
- `fix2`
```

Por esta:

```md
- `fix: typo`
```

```bash
git add COMMITS.md
git commit -m "docs: mejorar ejemplos"
git push origin main
```

### Dev B (sin hacer pull)

```bash
git checkout main
```

Cambia la misma linea `- `fix2`` por esta otra:

```md
- `fix: example`
```

```bash
git add COMMITS.md
git commit -m "docs: ajustar ejemplos"
git push origin main
```

### Que debe pasar
El push de Dev B falla con error tipo `rejected (fetch first)`.

## Resolucion (Dev B)

```bash
git pull origin main
```

- Abre `COMMITS.md`.
- Resuelve el conflicto.
- Elige una sola linea final.

```bash
git add COMMITS.md
git commit -m "fix: resolver conflicto en main"
git push origin main
```

---

# Escenario 3: "Triangulo de las Bermudas" (rename + cambios)

## Objetivo
Conflicto por renombrado de archivo y cambios simultaneos.

## Archivo a usar
`auth.js`

### Dev A (Arquitecto) en main

```bash
git checkout main
git pull origin main
```

Renombra el archivo:

```bash
git mv auth.js auth-service.js
```

Opcional: cambia el comentario del inicio a `// Modulo de auth`.

```bash
git add .
git commit -m "refactor: renombrar auth.js"
git push origin main
```

### Dev B (rama fix-ui)

```bash
git checkout main
git pull origin main
git checkout -b fix-ui
```

En `auth.js` (archivo viejo), agrega esta linea dentro de `login` antes del `try`:

```js
if (password.length < 6) return { success: false, error: 'Password corto' };
```

```bash
git add auth.js
git commit -m "feat: validar password"
```

### Dev C (rama test-auth)

```bash
git checkout main
git pull origin main
git checkout -b test-auth
```

En `auth.js` (archivo viejo), cambia este texto:

```js
return { success: false, error: 'Email invalido' };
```

```bash
git add auth.js
git commit -m "fix: ajustar mensaje de email"
```

### Que debe pasar
Al traer `main`, Git detecta conflicto porque el archivo se renombro.

## Resolucion (Dev B y Dev C)

```bash
git pull origin main
```

- Veras que `auth.js` ya no existe en `main`.
- Pasa tus cambios manualmente a `auth-service.js`.
- Si Git mantiene `auth.js` como eliminado, aceptalo.

```bash
git add auth-service.js
git rm auth.js
git commit -m "fix: adaptar cambios al rename"
git push
```

---

# Como resolver conflictos (recordatorio rapido)

Cuando veas esto:

```js
<<<<<<< HEAD
...
=======
...
>>>>>>> main
```

1. Decide que version dejar.
2. Borra los marcadores.
3. Guarda.
4. `git add`.
5. `git commit`.

---

# Nota para facilitacion

Es buena practica que el equipo haga el ejercicio solo.
Este formato mejora la comprension real de Git.


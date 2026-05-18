# Calculadora Científica

Calculadora científica en HTML/CSS/JS puro, lista para desplegar con Docker o en Render.

## Funciones implementadas

| Botón | Función JS |
|-------|-----------|
| `=`   | `eval()` — evalúa expresiones como `5+6+8` → `19` |
| `√`   | `Math.sqrt()` — raíz cuadrada del valor en pantalla |
| `x^n` | `Math.pow()` + `prompt()` — pide el exponente al usuario |
| `log` | `Math.log()` — logaritmo natural del valor en pantalla |

## Ejecutar localmente con Docker

```bash
docker build -t calculadora .
docker run -p 8080:80 calculadora
```

Abre http://localhost:8080

## Desplegar en Render

1. Sube este repositorio a GitHub.
2. En [render.com](https://render.com) → **New → Web Service**.
3. Elige tu repositorio.
4. Configura:
   - **Environment**: Docker
   - **Dockerfile Path**: `./Dockerfile`
   - **Port**: `80`
5. Haz clic en **Create Web Service**.

Render detectará el `Dockerfile` automáticamente y desplegará la app.

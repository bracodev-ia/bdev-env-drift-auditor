![splash](splash.webp)

<p align="center">

🌐 [English](README.md) | **Español**

![Versión](https://img.shields.io/badge/Versión-0.0.3-informational)
![Rules](https://img.shields.io/badge/OpenCode-Rules-green)
[![Licencia: Apache 2.0](https://img.shields.io/badge/Licencia-Apache%202.0-06B6D4.svg)](./LICENSE)

</p>

Regla de código que asegura que las variables de entorno usadas en código estén declaradas en plantillas `.env.example`.

## Características

- Detecta desajustes entre referencias en código y `.env.example`.
- Identifica claves faltantes y claves sin usar que pueden eliminarse.
- Maneja claves dinámicas, valores por defecto condicionales y múltiples formatos de archivos env.
- Nunca lee archivos `.env` reales (solo archivos example/template).

## Estructura del Repositorio

- `RULE.md`: Instrucciones principales de la regla.
- `evals/evals.json`: Benchmarks de evaluación.
- `COMMAND.md`: Definición de comando.
- `README.md`: Documentación en inglés.
- `README.es.md`: Documentación en español.
- `CONTRIBUTING.md`: Guía de contribuciones.
- `LICENSE`: Licencia Apache 2.0.
- `NOTICE`: Aviso de copyright y atribución.
- `splash.webp`: Banner del proyecto.

## Instalación

```bash
mkdir -p .opencode/rules/bdev-env-drift-auditor
cp RULE.md .opencode/rules/bdev-env-drift-auditor/RULE.md
```

## Uso

Ejecuta antes de despliegues o PRs para asegurar que `.env.example` esté sincronizado.

```bash
$bdev:env-drift --path=./src
```

## Evaluación

Ejecuta los escenarios de evaluación para verificar el comportamiento de la regla:

```bash
# Verifica cada escenario en evals/evals.json
```

## Límites y Verificación

- **Nunca leer archivos `.env`**: Solo leer `.env.example`, `.env.template`
- **Sin auto-modificación**: Solo reportar drift, nunca agregar claves
- **Verificación**: Ejecutar antes de cualquier commit, fallar build si se detecta drift

## Casos Extremos

- Claves dinámicas (literales de plantilla en búsquedas de env)
- Valores por defecto condicionales que ocultan claves faltantes
- Múltiples formatos de archivos env (`.env.example`, `env.example`, `.env.schema.json`)
- Patrones de acceso anidados (`process.env.DB.HOST`)

## Contribuir

Ver [CONTRIBUTING.md](./CONTRIBUTING.md) para guías.

## Licencia

Licenciado bajo [Apache License 2.0](./LICENSE). Ver [NOTICE](./NOTICE) para detalles de atribución.

## Autor

**Brayan Rincón** (`bracodev` / `BDEV`) — [braco.dev](https://braco.dev) · `dev@braco.dev`
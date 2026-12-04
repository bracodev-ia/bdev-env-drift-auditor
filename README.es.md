# bdev-env-drift-auditor

Skill para agentes de IA que detecta discrepancias entre las variables de entorno usadas en el código y la plantilla `.env.example`.

## Características
- Evita estrictamente la lectura de archivos `.env` con credenciales reales.
- Extrae todas las llamadas a variables de entorno en el código fuente.
- Señala variables no documentadas u obsoletas.

## Estructura del Repositorio
- `SKILL.md`: Instrucciones principales de la skill.
- `README.md`: Documentación en inglés.
- `README.es.md`: Documentación en español e inglés.

## Instalación
```bash
mkdir -p .opencode/skills/bdev-env-drift-auditor
cp SKILL.md .opencode/skills/bdev-env-drift-auditor/SKILL.md
```

## Uso

Ejecútala antes de desplegar o abrir un Pull Request para mantener `.env.example` sincronizado.

## Licencia

Licencia MIT

## English Overview

An AI agent skill that detects mismatches between environment variables referenced in code and `.env.example` templates without touching real secrets. Licensed under MIT.
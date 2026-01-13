# Plan: claude-skills CLI

## Objetivo
Crear una CLI que permita acceder a skills de Claude Code bajo demanda, sin consumir contexto inicial.

---

## Decisiones de Diseño

### Stack: Bun + TypeScript
**Razón:**
- Igual que mcp-cli (inspiración directa)
- Single binary compilation
- Startup rápido (~10ms)
- TypeScript nativo
- Familiar para ti (ya usas Bun)

### Formato de Skills: YAML Frontmatter (existente)
Mantener el formato actual que ya usas:
```yaml
---
name: Work Plan Creator
description: Expert in creating work plans...
version: 1.0.0
---
# Contenido Markdown...
```

No necesitamos un `skill.yaml` separado.

---

## Comandos v1.0

```bash
# Listar skills disponibles
claude-skills list
claude-skills list -v              # Con descripciones

# Mostrar contenido de un skill
claude-skills show <skill>         # Por nombre
claude-skills show aws-cdk-builder # Ejemplo

# Buscar skills
claude-skills search <keyword>     # Busca en nombre y descripción
claude-skills search aws           # Ejemplo

# Gestión de configuración
claude-skills config               # Ver config actual
claude-skills config add <ruta>    # Agregar ruta de skills
claude-skills config remove <ruta> # Eliminar ruta

# Crear nuevo skill
claude-skills init                 # Wizard interactivo
claude-skills init --name "mi-skill"
```

---

## Estructura del Proyecto

```
claude-skills/
├── README.md
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts           # Entry point CLI
│   ├── commands/
│   │   ├── list.ts        # Comando list
│   │   ├── show.ts        # Comando show
│   │   ├── search.ts      # Comando search
│   │   ├── config.ts      # Comando config
│   │   └── init.ts        # Comando init
│   ├── lib/
│   │   ├── skill-parser.ts    # Parsear SKILL.md
│   │   ├── skill-finder.ts    # Buscar skills en paths
│   │   ├── config-manager.ts  # Gestión ~/.config/claude-skills/
│   │   └── types.ts           # Interfaces TypeScript
│   └── utils/
│       └── output.ts      # Formateo de salida
└── examples/
    └── sample-skill/
        └── SKILL.md
```

---

## Configuración

**Archivo:** `~/.config/claude-skills/config.json`

```json
{
  "paths": [
    "/Users/davidgonzalez/Workspace/repos/.claude/skills-common",
    "/Users/davidgonzalez/Workspace/repos/.claude/skills-archived"
  ],
  "default_editor": "code"
}
```

**Búsqueda de config (orden):**
1. `$CLAUDE_SKILLS_CONFIG`
2. `--config` flag
3. `./claude-skills.json` (directorio actual)
4. `~/.config/claude-skills/config.json`

---

## Archivos a Crear

| Archivo | Propósito |
|---------|-----------|
| `package.json` | Config proyecto + dependencias |
| `tsconfig.json` | Config TypeScript |
| `src/index.ts` | CLI entry point con commander |
| `src/commands/list.ts` | Listar skills |
| `src/commands/show.ts` | Mostrar skill |
| `src/commands/search.ts` | Buscar skills |
| `src/commands/config.ts` | Gestionar config |
| `src/commands/init.ts` | Crear nuevo skill |
| `src/lib/skill-parser.ts` | Parsear frontmatter + markdown |
| `src/lib/skill-finder.ts` | Buscar SKILL.md en paths |
| `src/lib/config-manager.ts` | Leer/escribir config |
| `src/lib/types.ts` | Interfaces TS |
| `README.md` | Documentación |

---

## Dependencias

```json
{
  "dependencies": {
    "commander": "^12.0.0",    // CLI framework
    "gray-matter": "^4.0.3",   // Parse frontmatter YAML
    "chalk": "^5.3.0",         // Colores en terminal
    "glob": "^10.0.0"          // Buscar archivos
  },
  "devDependencies": {
    "@types/bun": "latest",
    "typescript": "^5.0.0"
  }
}
```

---

## Plan de Implementación

### Fase 1: Setup (15 min)
- [ ] Crear repo `claude-skills` en `~/Workspace/repos/`
- [ ] Inicializar con `bun init`
- [ ] Configurar package.json y tsconfig.json
- [ ] Crear estructura de carpetas

### Fase 2: Core Library (30 min)
- [ ] `src/lib/types.ts` - Interfaces de Skill
- [ ] `src/lib/skill-parser.ts` - Parsear SKILL.md con gray-matter
- [ ] `src/lib/skill-finder.ts` - Buscar skills en paths configurados
- [ ] `src/lib/config-manager.ts` - Gestionar config JSON

### Fase 3: Comandos (45 min)
- [ ] `src/index.ts` - Setup commander
- [ ] `src/commands/list.ts` - Listar skills
- [ ] `src/commands/show.ts` - Mostrar skill
- [ ] `src/commands/search.ts` - Buscar por keyword
- [ ] `src/commands/config.ts` - Gestionar rutas

### Fase 4: Comando Init (15 min)
- [ ] `src/commands/init.ts` - Wizard para crear skill
- [ ] Template base para nuevo skill

### Fase 5: Build & Test (15 min)
- [ ] Configurar build para binario standalone
- [ ] Probar con tus skills existentes
- [ ] Agregar a PATH (`~/.local/bin/claude-skills`)

### Fase 6: Documentación (10 min)
- [ ] README.md con instalación y uso
- [ ] Actualizar CLAUDE.md para referenciar la herramienta

---

## Verificación

1. **Listar skills:**
   ```bash
   claude-skills list
   # Debe mostrar: work-plan-creator, slash-command-creator, + archivados
   ```

2. **Mostrar skill:**
   ```bash
   claude-skills show work-plan-creator
   # Debe mostrar el contenido completo
   ```

3. **Buscar:**
   ```bash
   claude-skills search aws
   # Debe encontrar: aws-cdk-builder, aws-lambda-*, etc.
   ```

4. **Config:**
   ```bash
   claude-skills config
   # Debe mostrar paths configurados
   ```

---

## Ubicación del Repo

`/Users/davidgonzalez/Workspace/repos/claude-skills/`

(En la raíz de repos, junto a Certainty, Isha, etc.)

---

## Setup Inicial

1. Crear directorio y repo local
2. Crear repo en GitHub con `gh repo create`
3. Primer commit con estructura base
4. Push inicial
5. Copiar este plan como `PLAN.md` en el repo para guiar implementación

# Skills vendored

Cinq ensembles open source (licence MIT) copiées dans le repo, à portée projet.
Elles se chargent automatiquement quand Claude Code est lancé dans `mon-blog`.

| Suite | Source | Tag | Commit | Copié le |
|---|---|---|---|---|
| claude-blog | https://github.com/AgriciDaniel/claude-blog | v2.2.0 | 7b6ca107adb40b7c59030568420c117e2ea61301 | 2026-10-08 |
| claude-seo | https://github.com/AgriciDaniel/claude-seo | v2.4.1 | ff87fcee0734845d3f59128c8c905799ee2298da | 2026-10-08 |
| humanizer | https://github.com/blader/humanizer | 4.0.0 | a32f24407364c74c812b43c15926d638bee1e072 | 2026-11-26 |
| no-ai-slop | https://github.com/petergyang/no-ai-slop | 1.0.6 | 000650b156983f5159695b441477f4e63b25dc85 | 2026-11-29 |
| taste-skill (`design-taste-frontend`) | https://github.com/Leonxlnx/taste-skill | 2.5.1 | 952435f63acece7d2fcb4b4d3c1786c1c43603e0 | 2026-11-29 |

## Ce qui a été copié

- claude-blog : `skills/*` → `.claude/skills/`, `agents/*.md` → `.claude/agents/`,
  `scripts/*.py` → `.claude/scripts/`, `data/google-updates.json` → `.claude/skills/blog/data/`.
- claude-seo : `skills/*` → `.claude/skills/`, `agents/*.md` → `.claude/agents/`,
  `scripts/`, `schema/`, `data/`, `hooks/` → `.claude/skills/seo/`.
- Non copié : les extensions payantes de claude-seo (DataForSEO, Banana).
- humanizer : `SKILL.md` et `LICENSE` → `.claude/skills/humanizer/`, sans modification.
  Non copié : le script de validation du paquet et les fichiers pour d'autres outils.
- no-ai-slop : `skills/no-ai-slop/SKILL.md`, `eval.md` et `LICENSE` → `.claude/skills/no-ai-slop/`,
  sans modification. Non copié : les fichiers pour Codex et ChatGPT.
- taste-skill, **copie légère** (2 Mo au lieu de 36) : `SKILL.md`, `references/`, `scripts/`,
  `library/` et `LICENSE` → `.claude/skills/design-taste-frontend/`.
  Non copié : `assets/` (photos, icônes, gabarits HTML et CSS). Les scripts qui lisent `assets/`
  ne fonctionnent donc pas ; le skill sert de guide de goût (`SKILL.md` et `references/`).
  Modifié dans `SKILL.md` : le bloc `hooks:` de l'en-tête est retiré (ce « Stop hook » lance
  `scripts/gate.mjs` et peut bloquer la fin d'une réponse), et une note en tête le rappelle.

## Qui fait quoi

- **Texte en français** : `humanizer`. **Texte en anglais**, ou « détecter sans réécrire » :
  `no-ai-slop` (ses listes de mots sont en anglais seulement).
- **Design du blog** : `DESIGN.md` l'emporte sur `design-taste-frontend`, qui vise des sites
  vitrines d'une page (il interdit par exemple la lavande, couleur de l'identité du blog).

## Différences avec les installeurs officiels

Les `install.sh` officiels écrivent dans `~/.claude`. Ils n'ont pas été lancés.
La copie reproduit leur disposition, avec ces chemins réécrits dans les `.md` :

- `${CLAUDE_PLUGIN_ROOT}/skills/` → `.claude/skills/`
- `${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo` → `"$(git rev-parse --show-toplevel)/.claude/skills/seo/scripts/claude-seo"`
- `$HOME/.claude/scripts` → `$(git rev-parse --show-toplevel)/.claude/scripts`
- `~/.claude/skills/` → `.claude/skills/`

Le hook `PostToolUse` de claude-seo (`hooks/validate-schema.py`) est copié mais **pas activé** :
il ne se branche que via une installation en plugin.

## Dépendances Python (non versionnées)

- claude-seo : `.claude/skills/seo/scripts/claude-seo setup --skip-browser`
  crée `.claude/skills/seo/.venv` (sans Chromium, donc sans rendu ni captures).
- claude-blog : `python3 -m venv .claude/.venv && .claude/.venv/bin/pip install textstat beautifulsoup4 lxml`.

Aucune clé API (Google, Gemini, Moz…) n'est configurée : les commandes qui en dépendent
se replient ou s'arrêtent.

## Mettre à jour

Cloner la nouvelle version, comparer avec `diff -r`, recopier, réappliquer les
réécritures de chemins ci-dessus, mettre à jour ce tableau.

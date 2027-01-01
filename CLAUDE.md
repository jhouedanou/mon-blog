# Consignes pour Claude Code

## Billets du blog

Pour toute création ou relecture d'un billet (`content/fr` et `content/en`) :

1. Écrire dans la voix de l'auteur : voir `VOICE.md`. L'auteur écrit ses billets ; Claude corrige,
   vérifie les sources et les liens, et signale chaque phrase écrite à sa place.
2. Appliquer le skill `signes-ecriture-ia` (`.claude/skills/signes-ecriture-ia/SKILL.md`) avant la
   publication : repérer les motifs lexicaux, grammaticaux et structurels d'un texte généré par IA,
   puis réécrire les phrases concernées sans changer les faits.
3. Ouvrir chaque lien externe cité et vérifier que la source dit bien ce que le billet lui attribue.
4. Écrire les scènes du billet avec le skill `scenes-billet`
   (`.claude/skills/scenes-billet/SKILL.md`) : une scène d'ouverture, puis une scène avant chaque
   intertitre, en phrases courtes, en français et en anglais. Donner à l'auteur la liste des
   phrases écrites à sa place.

## Commits

L'auteur ne veut pas voir Claude parmi les auteurs du dépôt sur GitHub. Pour chaque commit :

- auteur et committer : `Jean-Luc Houédanou <jhouedanou@users.noreply.github.com>` (à régler avec
  `git config user.name` et `git config user.email` dans le dépôt, avant le premier commit) ;
- aucune ligne `Co-Authored-By` ni `Claude-Session` dans le message.

# YouPlaySport

Ce dépôt est **public** : n'y mettre aucun secret ni aucun détail d'infrastructure interne. Le contexte détaillé des 3 applis de Pierre (Coach Soccer, Présences Foot, YouPlaySport) se trouve dans le CLAUDE.md du dépôt privé presences-foot.

Appli Next.js 14 (clubs et familles, multi-sport). Projet dormant mais conservé.

## Hébergement (depuis le 10/12/2026)
- Hébergée gratuitement sur Cloudflare Pages (branche `main`, `npm run build`, sortie `out`). Quand `CF_PAGES` est défini, `next.config.js` passe en export statique (`output: 'export'`), donc aucune route serveur dynamique n'est possible (`/api/health` est `force-static`). Les en-têtes sont dans `public/_headers`.
- youplaysport.app passe par un projet Vercel qui relaie tout vers Cloudflare (build Git désactivé). **Ce projet relais ne doit jamais être supprimé.** Un push sur `main` suffit à mettre le site à jour.
- Pas de Vercel Pro ni d'option payante : solutions gratuites uniquement.

## Base de données
- Base Supabase propre à YouPlaySport, dans une organisation gratuite : **elle se met en pause après 7 jours sans activité**. Il faut alors la relancer depuis le dashboard Supabase.
- Ne jamais supprimer un schéma Supabase sans vérifier d'abord Settings > API > « Exposed schemas ». Supprimer un schéma encore déclaré met toute l'API en panne (incident réel le 10/12/2026).

## Règles
- Ne rien supprimer (projets, données, domaines) sans l'accord explicite de Pierre.
- Écrire à Pierre en français.
- Pierre traite chaque appli dans un projet Claude séparé : dans un projet, ne parler que de l'appli de ce projet.

# Contribution — Enzo Bourgade (@peakthedev-art)

Projet **Résa** : application de réservation des salles du campus (Node.js, Express, PostgreSQL, Docker).

Dépôt : <https://github.com/mdeguil/resa>

## Synthèse

| Lab | Ticket                                           | Pull request                                   | Sujet                                       |
| --- | ------------------------------------------------ | ---------------------------------------------- | ------------------------------------------- |
| 1   | [#3](https://github.com/mdeguil/resa/issues/3)   | commits directs                                | Configuration par variables d'environnement |
| 1   | [#5](https://github.com/mdeguil/resa/issues/5)   | commit direct                                  | Environnement de développement partagé      |
| 1   | —                                                | commit direct                                  | README « démarrer en 3 commandes »          |
| 2   | —                                                | [#23](https://github.com/mdeguil/resa/pull/23) | Ajout à la section Équipe du README         |
| 2   | [#8](https://github.com/mdeguil/resa/issues/8)   | [#26](https://github.com/mdeguil/resa/pull/26) | Lint et formatage automatiques              |
| 3   | [#10](https://github.com/mdeguil/resa/issues/10) | [#27](https://github.com/mdeguil/resa/pull/27) | Dépendances vulnérables                     |
| 3   | [#11](https://github.com/mdeguil/resa/issues/11) | [#29](https://github.com/mdeguil/resa/pull/29) | Injection SQL dans la recherche             |
| 3   | —                                                | [#30](https://github.com/mdeguil/resa/pull/30) | Resynchronisation de `package-lock.json`    |
| 3   | [#13](https://github.com/mdeguil/resa/issues/13) | [#32](https://github.com/mdeguil/resa/pull/32) | En-têtes HTTP et gestion des erreurs        |
| 4   | [#14](https://github.com/mdeguil/resa/issues/14) | [#33](https://github.com/mdeguil/resa/pull/33) | Tests unitaires et bug de chevauchement     |
| 4   | [#15](https://github.com/mdeguil/resa/issues/15) | [#34](https://github.com/mdeguil/resa/pull/34) | Validation et codes HTTP                    |
| —   | [#18](https://github.com/mdeguil/resa/issues/18) | [#36](https://github.com/mdeguil/resa/pull/36) | Definition of Ready / Definition of Done    |
| —   | [#20](https://github.com/mdeguil/resa/issues/20) | cette PR                                       | Notes de contribution                       |

## Lab 1 — Environnement de développement

- **#3** : `.env.exemple` documentant les variables de connexion, `.env` ignoré par Git, lecture de la configuration dans `src/db.js` et `src/server.js`.
- **#5** : `.editorconfig`, `.gitattributes`, `.nvmrc`, extensions et réglages VS Code recommandés (`.vscode/`).
- README : démarrage du projet en 3 commandes et procédure pour développer sans reconstruire l'image Docker.

## Lab 2 — Collaborer proprement

- **PR #23** : ajout à la section Équipe du README via le cycle ticket → branche → PR relue.
- **#8 / PR #26** : ESLint (configuration flat), Prettier, lint-staged et hook `pre-commit` ; correction de l'erreur de lint du gestionnaire d'erreurs Express (paramètre `_next` conservé grâce à `argsIgnorePattern`).

## Lab 3 — Auditer et corriger

- **#10 / PR #27** : `npm audit` (10 vulnérabilités dont 1 critical et 5 high) → mise à jour d'Express en `^4.22.3`, suppression de `lodash` (tri déplacé dans la requête SQL avec `ORDER BY`), `npm audit fix` sur les dépendances transitives ; analyse de la vulnérabilité la plus grave (composant, chemin, impact, score et vecteur CVSS) ; hook `pre-push` lançant `npm audit --audit-level=high`.
- **#11 / PR #29** : démonstration d'une injection SQL `UNION` exposant la version de PostgreSQL et l'utilisateur de la base ; correction par requête paramétrée (`ILIKE $1`) et encodage de la saisie côté front (`encodeURIComponent`).
- **PR #30** : resynchronisation de `package-lock.json`, qui référençait encore `lodash` sur `main`.
- **#13 / PR #32** : `helmet` (Content-Security-Policy, `X-Frame-Options`, suppression de `X-Powered-By`), CORS limité à `APP_ORIGIN`, gestionnaire d'erreurs qui ne renvoie plus la pile d'appels au client.

## Lab 4 — Interface et composant métier

- **#14 / PR #33** : mise en place de Jest et de 13 tests unitaires sur `checkRules` ; le test « englobe » a mis en évidence le bug ; correction de `overlaps()` (`a.start < b.end && b.start < a.end`) ; refus des créneaux sur deux jours.
- **#15 / PR #34** : middleware `validate-booking` (objet, dates, salle existante via `findById` paramétré), codes HTTP distincts : 400 pour une entrée invalide, 409 pour un chevauchement, 201 pour une création.

## Organisation et qualité

- **#18 / PR #36** : `docs/definition-of-ready.md`, `docs/definition-of-done.md` (critères qualité et sécurité) et modèle de PR `.github/pull_request_template.md`.
- Chaque correctif livré par une branche `type/numero-description`, des commits Conventional Commits et une PR avec `Closes #n` et la preuve (exploit ou requête, résultat avant / après).

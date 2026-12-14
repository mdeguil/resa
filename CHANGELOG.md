# Changelog

Toutes les évolutions notables de Résa sont consignées dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet respecte le [versionnage sémantique](https://semver.org/lang/fr/). Les entrées sont regroupées d'après le type des [Conventional Commits](https://www.conventionalcommits.org/fr/) (`fix`, `docs`, `chore`…) ; chacune renvoie à son ticket et à sa pull request.

## [Non publié]

## [1.0.0] - 2026-12-14

Première version stable : l'application est conteneurisée, auditée, testée et accessible, et le projet dispose d'un processus de contribution outillé.

### Sécurité

- Le mot de passe de la base n'est plus versionné : configuration par variables d'environnement, `.env` ignoré par Git, `.env.exemple` documenté ([#3](https://github.com/mdeguil/resa/issues/3)).
- Blocage des secrets au commit : secretlint sur chaque fichier indexé et refus de tout fichier `.env` dans le hook `pre-commit` ([#9](https://github.com/mdeguil/resa/issues/9), [#28](https://github.com/mdeguil/resa/pull/28)).
- Dépendances vulnérables corrigées (Express `^4.22.3`, suppression de `lodash`) et hook `pre-push` lançant `npm audit --audit-level=high` ([#10](https://github.com/mdeguil/resa/issues/10), [#27](https://github.com/mdeguil/resa/pull/27)).
- Injection SQL dans la recherche : requête paramétrée (`ILIKE $1`) ([#11](https://github.com/mdeguil/resa/issues/11), [#29](https://github.com/mdeguil/resa/pull/29)).
- XSS stockée : les titres de réservation et les noms de salle sont affichés comme du texte, plus aucun `innerHTML` côté front ([#12](https://github.com/mdeguil/resa/issues/12), [#31](https://github.com/mdeguil/resa/pull/31)).
- En-têtes HTTP durcis avec `helmet`, CORS limité à `APP_ORIGIN`, erreurs 500 sans pile d'appels ([#13](https://github.com/mdeguil/resa/issues/13), [#32](https://github.com/mdeguil/resa/pull/32)).

### Corrections

- Une réservation qui englobe un créneau existant est désormais refusée, ainsi qu'un créneau à cheval sur deux jours ([#14](https://github.com/mdeguil/resa/issues/14), [#33](https://github.com/mdeguil/resa/pull/33)).
- Validation des réservations et codes HTTP distincts : 400 pour une entrée invalide, 409 pour un chevauchement, 201 pour une création ([#15](https://github.com/mdeguil/resa/issues/15), [#34](https://github.com/mdeguil/resa/pull/34)).
- Interface accessible (score Lighthouse Accessibility de départ : 34) : langue, labels, structure, bouton utilisable au clavier, contrastes, focus visible ([#16](https://github.com/mdeguil/resa/issues/16), [#35](https://github.com/mdeguil/resa/pull/35)).
- Interface utilisable sur mobile : largeur fluide et panneaux empilés sous 600 px ([#17](https://github.com/mdeguil/resa/issues/17), [#35](https://github.com/mdeguil/resa/pull/35)).
- `package.json` réparé après un conflit de merge qui empêchait `npm install` ([#28](https://github.com/mdeguil/resa/pull/28)).

### Maintenance

- Application et base PostgreSQL conteneurisées avec Docker Compose ([#4](https://github.com/mdeguil/resa/issues/4)).
- Version de Node.js fixée (`.nvmrc` et `engines`) ([#2](https://github.com/mdeguil/resa/issues/2)).
- Configuration de l'éditeur partagée : `.editorconfig`, `.gitattributes`, réglages VS Code ([#5](https://github.com/mdeguil/resa/issues/5)).
- Branche `main` protégée : pull request et approbation obligatoires, force-push interdit ([#6](https://github.com/mdeguil/resa/issues/6)).
- Messages de commit validés par commitlint (Conventional Commits) ([#7](https://github.com/mdeguil/resa/issues/7), [#25](https://github.com/mdeguil/resa/pull/25)).
- ESLint, Prettier et lint-staged en `pre-commit` ([#8](https://github.com/mdeguil/resa/issues/8), [#26](https://github.com/mdeguil/resa/pull/26)).
- Tests unitaires Jest sur les règles de réservation ([#14](https://github.com/mdeguil/resa/issues/14), [#33](https://github.com/mdeguil/resa/pull/33)).
- `package-lock.json` resynchronisé ([#30](https://github.com/mdeguil/resa/pull/30)).
- Version 1.0.0 et ce changelog ([#19](https://github.com/mdeguil/resa/issues/19)).

### Documentation

- README : démarrer le projet en 3 commandes ([#1](https://github.com/mdeguil/resa/issues/1)) et conventions de contribution ([#25](https://github.com/mdeguil/resa/pull/25)).
- Section Équipe du README ([#21](https://github.com/mdeguil/resa/issues/21), [#22](https://github.com/mdeguil/resa/issues/22), [#23](https://github.com/mdeguil/resa/pull/23), [#24](https://github.com/mdeguil/resa/pull/24)).
- Definition of Ready, Definition of Done et modèle de pull request ([#18](https://github.com/mdeguil/resa/issues/18), [#36](https://github.com/mdeguil/resa/pull/36)).
- Notes de contribution individuelles ([#20](https://github.com/mdeguil/resa/issues/20), [#37](https://github.com/mdeguil/resa/pull/37), [#38](https://github.com/mdeguil/resa/pull/38)).

## [0.1.0] - 2026-11-26

Version de départ du projet.

### Ajouté

- API Express de réservation des salles (`/api/rooms`, `/api/bookings`, recherche) sur PostgreSQL.
- Interface web : formulaire de réservation et liste des réservations.
- Schéma et données initiales de la base (`db/init.sql`).
- Backlog du projet (`backlog/`) et workflow de création des tickets GitHub.

[Non publié]: https://github.com/mdeguil/resa/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/mdeguil/resa/releases/tag/v1.0.0
[0.1.0]: https://github.com/mdeguil/resa/tree/eee0d50

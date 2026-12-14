# Contribution — Matéo Deguil (@mdeguil)

Projet **Résa** : application de réservation des salles du campus (Node.js, Express, PostgreSQL, Docker).

Dépôt : <https://github.com/mdeguil/resa>

## Synthèse

| Lab | Ticket                                           | Pull request                                   | Sujet                                          |
| --- | ------------------------------------------------ | ---------------------------------------------- | ---------------------------------------------- |
| 1   | —                                                | commit direct                                  | Création du dépôt et import du backlog         |
| 1   | [#4](https://github.com/mdeguil/resa/issues/4)   | commits directs                                | Conteneurisation de l'application et de la BDD |
| 1   | [#6](https://github.com/mdeguil/resa/issues/6)   | ruleset GitHub                                 | Protection de la branche `main`                |
| 2   | [#22](https://github.com/mdeguil/resa/issues/22) | [#24](https://github.com/mdeguil/resa/pull/24) | Ajout à la section Équipe du README            |
| 2   | [#7](https://github.com/mdeguil/resa/issues/7)   | [#25](https://github.com/mdeguil/resa/pull/25) | Messages de commit normalisés (commitlint)     |
| 3   | [#9](https://github.com/mdeguil/resa/issues/9)   | [#28](https://github.com/mdeguil/resa/pull/28) | Réparation de `package.json` et secretlint     |
| 3   | [#12](https://github.com/mdeguil/resa/issues/12) | [#31](https://github.com/mdeguil/resa/pull/31) | XSS sur les titres de réservation              |
| 4   | [#16](https://github.com/mdeguil/resa/issues/16) | [#35](https://github.com/mdeguil/resa/pull/35) | Accessibilité de l'interface                   |
| 4   | [#17](https://github.com/mdeguil/resa/issues/17) | [#35](https://github.com/mdeguil/resa/pull/35) | Affichage mobile                               |
| —   | [#20](https://github.com/mdeguil/resa/issues/20) | cette PR                                       | Notes de contribution                          |

## Lab 1 — Environnement de développement

- Création du dépôt `mdeguil/resa` : import du code de départ, du schéma `db/init.sql` et du backlog (`backlog/*.md`), avec le workflow `seed-backlog.yml` qui crée les tickets GitHub à partir de ces fichiers.
- **#4** : `Dockerfile` de l'application, `.dockerignore` et `docker-compose.yml` avec deux services (`app` et `db` PostgreSQL 17), un volume persistant pour les données, l'initialisation de la base par `db/init.sql`, un `healthcheck` sur `db` et un démarrage de `app` conditionné à `service_healthy`.
- **#6** : ruleset `main` sur la branche par défaut : suppression et force-push interdits, passage obligatoire par une pull request avec au moins une approbation.

## Lab 2 — Collaborer proprement

- **#22 / PR #24** : ajout à la section Équipe du README via le cycle ticket → branche → PR relue.
- **#7 / PR #25** : commitlint avec `@commitlint/config-conventional` (règle `subject-case` désactivée pour écrire les sujets en français) et hook Husky `commit-msg` qui refuse un message non conforme ; documentation des conventions dans le README.

## Lab 3 — Auditer et corriger

- **#9 / PR #28** : réparation de `package.json`, rendu invalide par le merge des PR #25 et #26 (virgule manquante, `husky` et `commitlint` rangés dans `lint-staged` au lieu de `devDependencies`) : `npm install` échouait avec `EJSONPARSE`. Ajout de `secretlint` (preset recommandé) sur chaque fichier indexé via `lint-staged`, et blocage de tout fichier `.env` dans le hook `pre-commit`.
- **#12 / PR #31** : démonstration d'une XSS stockée (une réservation intitulée `<img src=x onerror=alert(1)>` exécutait du JavaScript chez tous les visiteurs) ; suppression de tous les `innerHTML` du front au profit de `createElement`, `textContent`, `append()` et `new Option()`.

## Lab 4 — Interface et composant métier

- **#16 / PR #35** : audit Lighthouse Accessibility (score de départ : 34) ; `lang="fr"`, balise `viewport`, structure `header` / `main` / `section` avec `h1` et `h2`, un `<label>` par champ, bouton « Réserver » en vrai `<button>` utilisable au clavier, `alt=""` sur le logo décoratif, `aria-live="polite"` sur le message de résultat ; contrastes portés à 4,5:1 minimum et focus visible.
- **#17 / PR #35** : conteneur en `max-width` avec marges latérales et panneaux empilés sous 600 px ; vérifié à 375 px, sans défilement horizontal.

## Organisation et qualité

- Relecture et approbation des PR d'Enzo : [#23](https://github.com/mdeguil/resa/pull/23), [#26](https://github.com/mdeguil/resa/pull/26), [#27](https://github.com/mdeguil/resa/pull/27), [#29](https://github.com/mdeguil/resa/pull/29), [#30](https://github.com/mdeguil/resa/pull/30), [#32](https://github.com/mdeguil/resa/pull/32), [#33](https://github.com/mdeguil/resa/pull/33), [#34](https://github.com/mdeguil/resa/pull/34), [#36](https://github.com/mdeguil/resa/pull/36) et [#37](https://github.com/mdeguil/resa/pull/37).
- Chaque correctif livré par une branche `type/numero-description`, des commits Conventional Commits et une PR avec `Closes #n` et la preuve (exploit, mesure Lighthouse, résultat avant / après).

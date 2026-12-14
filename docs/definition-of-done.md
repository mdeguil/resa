# Definition of Done

Un ticket est **Done** quand sa PR est fusionnée sur `main` et que tous ces critères sont remplis.

## Fonctionnel

- [ ] Tous les critères d'acceptation du ticket sont remplis et démontrés dans la PR (commande, résultat avant/après, capture).
- [ ] L'application démarre et fonctionne (`npm run dev`) : liste, réservation, recherche.

## Qualité

- [ ] `npm test` : tous les tests passent ; un bug corrigé est couvert par un test qui échouait avant la correction.
- [ ] `npm run lint` : aucune erreur ESLint.
- [ ] Code formaté avec Prettier (appliqué par le hook `pre-commit`).
- [ ] Pas de code mort, de `console.log` de débogage ni de fichier inutile.

## Sécurité

- [ ] `npm audit --audit-level=high` : aucune vulnérabilité high ou critical (vérifié par le hook `pre-push`).
- [ ] Aucun secret commité : pas de `.env`, de mot de passe, de clé ou de jeton (vérifié par secretlint en `pre-commit`) ; les nouvelles variables sont ajoutées à `.env.exemple` sans valeur sensible.
- [ ] Toute saisie utilisateur est validée côté serveur ; les requêtes SQL sont paramétrées ; aucune donnée n'est injectée avec `innerHTML`.
- [ ] Une erreur 500 ne révèle aucun détail interne au client.

## Processus

- [ ] Branche nommée `type/numero-description`.
- [ ] Commits au format Conventional Commits (vérifié par commitlint).
- [ ] PR relue et approuvée par au moins une autre personne.
- [ ] Description de PR avec `Closes #n`.
- [ ] Fusion en **squash merge** ; branche supprimée.
- [ ] Documentation mise à jour si le comportement ou l'installation change (README, `.env.exemple`).

Closes #

## Quoi et pourquoi

<!-- Ce que change la PR et le problème résolu -->

## Preuve

<!-- Commande ou requête, résultat avant / après, capture -->

## Definition of Done

### Fonctionnel

- [ ] Critères d'acceptation du ticket remplis et démontrés ci-dessus
- [ ] L'application démarre et fonctionne (liste, réservation, recherche)

### Qualité

- [ ] `npm test` vert ; bug corrigé couvert par un test
- [ ] `npm run lint` sans erreur
- [ ] Code formaté (Prettier)
- [ ] Pas de code mort ni de `console.log` de débogage

### Sécurité

- [ ] `npm audit --audit-level=high` : 0 vulnérabilité high/critical
- [ ] Aucun secret commité ; nouvelles variables ajoutées à `.env.exemple`
- [ ] Saisies validées côté serveur, SQL paramétré, pas d'`innerHTML` avec des données
- [ ] Aucune erreur 500 ne révèle de détail interne

### Processus

- [ ] Branche `type/numero-description`, commits Conventional Commits
- [ ] Relue et approuvée par au moins une autre personne
- [ ] Documentation à jour si nécessaire

Référence : `docs/definition-of-done.md`.

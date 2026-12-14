# Definition of Ready

Un ticket peut passer de **Backlog** à **Ready** (et être pris en charge) quand tous ces critères sont remplis.

## Compréhension

- [ ] Le titre décrit le besoin en une phrase.
- [ ] La description explique le **pourquoi** (problème constaté, utilisateur concerné, valeur attendue).
- [ ] Pour un bug : étapes pour le reproduire, résultat obtenu, résultat attendu.

## Critères d'acceptation

- [ ] Les critères d'acceptation sont listés et **vérifiables** (on sait comment prouver qu'ils sont remplis : commande, requête, test).
- [ ] Les cas limites et les erreurs attendues sont identifiés (codes HTTP, messages).

## Faisabilité

- [ ] Le ticket est assez petit pour tenir dans **une branche et une PR**.
- [ ] Les dépendances (autre ticket, accès, donnée de test) sont connues et levées.
- [ ] L'impact sécurité a été considéré (saisie utilisateur, données sensibles, nouvelle dépendance).

## Organisation

- [ ] Le ticket a un type (`feat`, `fix`, `docs`, `chore`…) qui servira au nom de branche et au commit.
- [ ] L'équipe est d'accord sur ce qui est attendu.

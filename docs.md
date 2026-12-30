## Réponses aux exercices

### Pourquoi `priority` est une union littérale (p. 13)

Avec `string`, n'importe quel texte serait accepté, par exemple `'urgent'`.
L'union `'low' | 'medium' | 'high'` limite le champ à trois valeurs : une erreur
est signalée pendant le développement et l'éditeur propose les bonnes valeurs.
Ce contrôle disparaît à l'exécution : le serveur doit aussi valider les données.


### Endpoints attendus côté Symfony (p. 28)

| Méthode | URL | Rôle | Réponse |
|---|---|---|---|
| GET | `/api/tasks` | Lister les tâches | 200 + `Task[]` |
| GET | `/api/tasks/{id}` | Détail d'une tâche | 200 ou 404 |
| POST | `/api/tasks` | Créer une tâche | 201 ou 422 |
| PATCH | `/api/tasks/{id}` | Modifier une tâche | 200, 404 ou 422 |
| DELETE | `/api/tasks/{id}` | Supprimer une tâche | 204 ou 404 |

API : https://github.com/NABIHAyman/Task_Flow_API
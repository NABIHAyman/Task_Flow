## Réponses aux exercices

### Pourquoi `priority` est une union littérale (p. 13)

Avec `string`, n'importe quel texte serait accepté, par exemple `'urgent'`.
L'union `'low' | 'medium' | 'high'` limite le champ à trois valeurs : une erreur
est signalée pendant le développement et l'éditeur propose les bonnes valeurs.
Ce contrôle disparaît à l'exécution : le serveur doit aussi valider les données.

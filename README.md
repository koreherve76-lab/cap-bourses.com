# Cap Bourses

Site d'information en français sur les bourses d'études en Europe, aux États-Unis et au Canada.
Un seul fichier : `index.html` (aucune base de données, aucun serveur nécessaire).

## Contenu
- 7 étapes de candidature, de 18 mois avant le départ jusqu'au visa
- Catalogue de 39 bourses (vérifiées le 22/12/2026 sur les sites officiels), dont 3 réservées aux Ivoiriens : recherche, filtres (destination, « Pour les Ivoiriens », niveau, financement), tri par date limite, badge « Ferme bientôt », favoris
- Calendrier des périodes de dépôt
- Démarches d'admission et de visa : Europe, États-Unis, Canada
- Calculateur de budget (7 destinations)
- Conseils de rédaction (lettre de motivation, recommandations, erreurs à éviter)
- Liste de documents à cocher, FAQ, alerte contre les arnaques
- Boutons de partage (WhatsApp, Facebook, LinkedIn, X, copier le lien)

## Mettre le site en ligne gratuitement
- **Netlify** : glisser le dossier sur https://app.netlify.com/drop
- **GitHub Pages** : créer un dépôt, y déposer `index.html`, puis Settings > Pages > branche `main`.

## Mettre à jour les bourses
Dans `index.html`, le tableau `const B=[...]` contient une ligne par bourse :
`e` = mois de clôture habituel (1 à 12, 0 si variable), `n` nom, `r` région (Europe, États-Unis, Canada),
`c` pays, `l` niveaux, `cov` "complet" ou "partiel", `m` montant, `d` période de dépôt, `w` public visé,
`x` description, `u` lien officiel.

Chiffres vérifiés en décembre 2026 : bourse Eiffel 1 200 €/mois (master), compte bloqué allemand 11 904 €/an,
preuve de fonds Canada 23 448 $ CA/an (depuis le 1er septembre 2026), frais SEVIS 350 $ et visa F-1 185 $.
Revoir les montants et dates chaque année avant septembre.

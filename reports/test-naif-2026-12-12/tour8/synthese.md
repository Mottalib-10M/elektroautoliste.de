# Synthèse — testeurs naïfs, tour 8 (2026-12-12), refonte « comparatifs d'abord », version 644de25

Trois nouveaux testeurs, mêmes personas et cas qu'au tour 7. Notes : testeur 1 (Sabine, liste familiale) 8 / 6 / 7 ; testeur 2 (Jonas, moins de 30 000 €) 8 / 7 / 7 ; testeur 3 (Gerhard, fiche Spring) 7 / 8 / 7. Moyennes 7,7 / 7,0 / 7,0, aucune note sous 6 : seuil atteint.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Filtre de prix sans palier à 30 000 ou 35 000 € sur la liste familiale | 1 | **corrigé** : paliers 30 000 à 50 000 € dès qu'un modèle les dépasse, libellé « Höchstpreis (Listenpreis, vor Prämie) », message qui renvoie à la prime si aucun modèle n'y entre |
| Bouton « Winter » trop sec | 1 | **corrigé** : « Reichweite im Winter » |
| « Winter um 0 °C : 941 € » lu comme un surcoût | 3 | **corrigé** : « Wenn es das ganze Jahr um 0 °C wäre » |
| Résumé familial qui cite l'EV3 sans dire qu'il reste sous 400 km l'hiver | 1 | **non retenu** : le résumé cite le modèle le moins cher du groupe avec son autonomie d'hiver en face ; la liste triée par hiver répond au croisement |
| Prime « Beispielhaushalt ohne Kinder » qui ne vaut pas pour une famille | 1, 3 | **non retenu** : la fourchette selon revenu et enfants est affichée en premier sur chaque fiche ; le calcul exact est dans le Prämie-Rechner, lié sous chaque liste |
| Pas de réponse pour qui charge seulement dehors ; option de recharge rapide sans prix | 2 | **non retenu** : prix d'option non lus dans les listes des constructeurs ; le coût de la recharge publique est sur la page Ladekosten, liée depuis le menu |
| « nicht veröffentlicht » (places, recharge rapide) | 1, 2 | **non retenu** : règle du site, aucune valeur inventée quand le constructeur ne la publie pas |
| Coût du courant à 12 000 km et 70 % à la maison | 2, 3 | **non retenu** : hypothèse unique annoncée, coût pour 1 000 km affiché pour recalculer ; le calcul personnel est sur la page Kosten |
| Comparer placé avant les résultats sur la fiche | 3 | **non retenu** : le premier champ doit rester dans le premier écran (check-premier-ecran) ; les résultats suivent immédiatement |
| Libellés de trame « Den Rest dieser Antwort lesen », « Ausführlich: Regeln, Ausnahmen, Beispiele » | 1, 2, 3 | **non retenu** : libellés de la trame commune |
| Accueil long, galerie de grandes photos | 2, 3 | **non retenu** : galerie demandée par l'éditeur (accueil avec les modèles en photos) ; listes compactes au-dessus depuis le tour 7 |
| Débordement sous le menu ouvert | 1, 2 | **non retenu** : décision du tour 4 (panneau de la trame) |
| Sigles DC, AC, kW, UVP | 3 | **non retenu** : termes des constructeurs, expliqués sur les pages Laden et Wallbox |

# Synthèse — testeurs naïfs, tour 3 (2026-12-12), version 4948445

Trois nouveaux testeurs, mêmes personas et cas. Notes : testeur 1 (Sabine) 8 / 8 / 7 ; testeur 2 (Jonas) 8 / 7 / 8 ; testeur 3 (Gerhard) 7 / 7 / 8. Moyennes 7,7 / 7,3 / 7,7, aucune note sous 6 : seuil atteint. Deux défauts d'exactitude relevés (coût annuel, liste « avec prime ») sont néanmoins corrigés, puis un tour 4 vérifie la version corrigée.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Coût annuel « Sommer und Winter gemischt » égal au chiffre du temps doux | 1, 3 | **corrigé** : la ligne donne une fourchette « mildes Wetter bis Winter um 0 °C », calculée avec les deux profils |
| Ligne « avec prime » : Elroq et Model 3 semblent manquer | 1 | **corrigé** : la ligne donne le nombre de modèles et précise « die günstigsten » avant les trois noms |
| Recharge 100 % à domicile : quoi saisir | 3 | **corrigé** : « Nur zu Hause? 100 eingeben » |
| « je Kilometer Normreichweite zahlen Sie rund 73 € » lu comme 73 € par km | 3 | **corrigé** : « auf jeden Kilometer Reichweite laut Prospekt kommen beim Kauf rund 73 € Listenpreis » |
| « warum das Schnellladen extra kostet » lu comme recharge plus chère | 2, 3 | **corrigé** : « warum Schnellladen beim Kauf Aufpreis kostet » |
| « Ergebnis für … auf dieser Seite. Ändern » ambigu | 3 | **non retenu** : libellé de trame verrouillé par ses tests (déjà signalé) |
| Un seul modèle cliquable dans le résultat | 1, 2 | **non retenu** : lignes de résultat en texte dans la trame ; lien vers le modèle le plus pertinent, menu « Ihr Modell » et galerie |
| Aide sur la prime trop longue, résultat sous le premier écran (günstig) | 2 | **non retenu** : check-premier-ecran à 0 (le premier champ est dans le premier écran) ; l'aide répond à la question « quel montant choisir » relevée aux tours 1 et 2 |
| WLTP pris pour une autonomie réelle | 1 | **non retenu** : expliqué sous le champ (« drei Viertel im Winter, gut die Hälfte bei Frost ») ; le filtre reste sur la valeur officielle comparable entre modèles |
| Leapmotor, marque inconnue | 1 | **non retenu** : aucune donnée sourcée sur le réseau ou la garantie ; la fiche du modèle donne prix, autonomie et source |
| Sigles AC, DC, kWh, UVP, KBA, BAFA | 2, 3 | **non retenu** : termes des constructeurs et de l'administration, expliqués sur les pages Laden, Wallbox et méthode |
| Cellules du Steckbrief collées sur mobile | 3 | **non retenu** : affichage en fiches de la trame (`lib/tableaux.ts`) ; check-rendu à 0 |
| Grande liste non filtrée | 1 | **non retenu** : annoncée « unabhängig von Ihren Angaben », lien « Die günstigsten zuerst » ajouté au tour 2 |
| Hyundai Inster dans la FAQ « günstig » | 2 | **non retenu** : la FAQ explique justement la rareté de la version Select |

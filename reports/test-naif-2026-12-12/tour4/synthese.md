# Synthèse — testeurs naïfs, tour 4 (2026-12-12), version 9b2ec83

Trois nouveaux testeurs, mêmes personas et cas. Notes : testeur 1 (Sabine) 8 / 6 / 7 ; testeur 2 (Jonas) 8 / 8 / 8 ; testeur 3 (Gerhard) 8 / 7 / 8. Moyennes 8,0 / 7,0 / 7,7, aucune note sous 6 : seuil atteint sur la version qui sera publiée. Les points ci-dessous sont des pistes d'amélioration, aucun ne signale un chiffre faux.

| Difficulté | Testeurs | Décision |
|---|---|---|
| « Knapp daneben » et « Keines der 26 Modelle » découragent quand la prime fait entrer des modèles | 1 | **non retenu** pour cette version : la prime dépend du foyer (non garantie) ; la réponse donne d'abord le résultat sans condition, puis la ligne « mit voller E-Auto-Prämie » nomme les modèles ; à reprendre si les mesures d'audience montrent des abandons sur l'accueil |
| Ligne prime : « 7 Modelle » mais 3 noms, autonomie non dite | 1 | **non retenu** : la ligne dit « die günstigsten » et applique la même autonomie minimale que le filtre (calcul `auswahl` avec `minWltp`) ; la liste complète est dans la galerie |
| 400 km WLTP pris pour 400 km l'hiver | 1 | **non retenu** : écrit sous le champ (« drei Viertel im Winter, gut die Hälfte bei Frost ») ; la fiche de chaque modèle calcule l'hiver |
| Un seul modèle cliquable dans le résultat | 1, 2 | **non retenu** : lignes de résultat en texte dans la trame ; lien vers le modèle le plus pertinent, menu « Ihr Modell », galerie et lien « Die günstigsten zuerst » |
| Coût annuel en fourchette « mild bis 0 °C » alors que −7 °C est choisi | 3 | **non retenu** : choix volontaire du tour 3 (une année entière à −7 °C surestimait le coût) ; le coût aux 100 km suit le profil choisi, la ligne annuelle dit sa plage |
| « 7 € » pour une charge contre « 10,23 € » pour 100 km | 3 | **non retenu** : deux grandeurs différentes (une charge 10 → 80 % à domicile, 100 km au tarif mixte par grand froid), chacune libellée |
| Part de recharge à domicile laissée à 70 % | 3 | **non retenu** : aide « Nur zu Hause? 100 eingeben » ajoutée au tour 3 ; 70 % est la valeur d'exemple du site |
| « Ergebnis für … auf dieser Seite. Ändern » ambigu | 3 | **non retenu** : libellé de trame verrouillé par ses tests ; signalé dans le compte rendu pour la trame |
| Sigles AC, DC, kWh, UVP, KBA dans le Steckbrief | 3 | **non retenu** : termes des constructeurs, expliqués sur les pages Laden et Wallbox |
| 10 810 immatriculations alors que le nouveau Spring est arrivé en décembre | 3 | **non retenu** : la page dit « unter dem Namen Spring » (le chiffre du KBA compte la série, ancienne génération comprise) |
| Prix de l'option de charge rapide du Spring absent | 2 | **non retenu** : prix de l'option non lu dans la liste Dacia, donc non écrit (règle : pas de chiffre non vérifié) |
| Prime : effet sur le budget, texte fiscal long | 2 | **non retenu** : l'aide calculée depuis la directive et le conseil « 3.000 €, Mindestbetrag » répondent à la question ; le résultat affiche le prix avant et après la prime choisie |
| Galerie triée par immatriculations | 2, 3 | **non retenu** : c'est le classement des modèles les plus vendus (KBA) ; lien « Die günstigsten zuerst » au-dessus |
| Bout de page « Modell: Opel » visible sous le menu ouvert | 2, 3 | **non retenu** : panneau du menu de la trame (hauteur pleine) capturé à mi-défilement ; check-rendu à 0 sur les menus ouverts |
| Tableau Steckbrief serré sur mobile | 3 | **non retenu** : rendu en fiches de la trame (`lib/tableaux.ts`) ; check-rendu à 0 |
| « Den Rest dieser Antwort lesen » | 1 | **non retenu** : libellé de trame (`Clamp`) |

# Synthèse — testeurs naïfs, tour 1 (2026-12-12), version d90f6d9

Notes : testeur 1 (Sabine, 45 ans, 32 000 €, 400 km) 8 / 6 / 5 ; testeur 2 (Jonas, 24 ans, 22 000 €) 8 / 8 / 7 ; testeur 3 (Gerhard, 61 ans, Spring, hiver) 7 / 6 / 7. Seuil non atteint (utilité 5, moyennes facilité 6,7 et utilité 6,3) : corrections puis tour 2 avec trois nouveaux testeurs.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Résultat vide « Keines der 26 Modelle » sans issue, « Nächster Schritt » absurde | 1 | **corrigé** : les outils de sélection (accueil, günstig, Kleinwagen, SUV) proposent les plus proches (le moins cher qui a l'autonomie, le plus autonome dans le budget) et le nombre de modèles qui entrent avec la prime maximale, avec un lien vers la fiche |
| La prime n'est pas prise en compte dans l'outil de l'accueil | 1 | **corrigé** : ligne « Mit E-Auto-Prämie bis 6.000 €, falls Ihr Haushalt sie bekommt : N Modelle » quand le budget ne suffit pas |
| WLTP jamais expliqué | 1, 3 | **corrigé** : aide sous le champ « Mindestreichweite » et libellé du Steckbrief « Normwert des Herstellers » ; note de l'outil réécrite |
| Photos manquantes à partir de la 7e carte | 1, 2, 3 | **corrigé** : vignettes de 480 px (548 Ko pour 26) chargées sans lazy-loading ; la capture ne les avait pas encore chargées |
| 245 km affichés pour 246 km WLTP avec 0 % d'abattement | 1, 2, 3 | **corrigé** : plus d'arrondi à 5 km dans l'outil modèle |
| « Größte Reichweite » égale à la version de base | 2, 3 | **corrigé** : ligne affichée seulement si la version longue autonomie va plus loin |
| Coût annuel « gemischt » alors que le profil « grand froid » est choisi ; 70 % puis 41 % | 3 | **corrigé** : coût annuel calculé avec le profil choisi (« wenn Sie das ganze Jahr so fahren ») ; la note dit « 70 % de consommation en plus, donc 41 % d'autonomie en moins » ; ligne « eine volle Ladung reicht für N Tage » ajoutée (verdict à sa mesure) |
| « Ergebnis für Dacia Spring auf dieser Seite. Ändern » ambigu | 1, 3 | **non retenu** : libellé de la trame verrouillé par ses tests (`trame-2026-11-25`, `trame-testeurs-naifs`) ; à proposer à la trame (« Anderes Modell wählen » pour un champ modèle) |
| La liste des 26 modèles est prise pour le résultat filtré | 1 | **corrigé** : « Alle Modelle, unabhängig von Ihren Angaben oben » |
| Spring difficile à atteindre depuis l'accueil | 3 | **corrigé** : lien « Schon ein Modell im Kopf? Zu allen Modellen mit Foto » sous l'outil (le menu « Ihr Modell » existait) |
| Résultats « günstig » sans autonomie | 2 | **corrigé** : WLTP sur chaque ligne |
| Quelle prime choisir ? | 2 | **corrigé** : aide calculée depuis la directive (sans enfant 3 000 à 5 000 €, avec enfants jusqu'à 6 000 €, plafond de revenu), sans barème détaillé |
| « kommt Ende 2026 zu den Händlern » (Spring) | 2 | **corrigé** : « führt der ADAC ab Dezember 2026 im Handel » |
| Rien sur l'hiver dans la FAQ du Spring | 3 | **corrigé** : question « Wie weit kommt der Dacia Spring im Winter? » |
| Seule la première ligne de résultat est cliquable | 2 | **non retenu** : les lignes d'un résultat de la trame sont du texte ; le lien « Zum … » mène au modèle le plus pertinent et le menu « Ihr Modell » à tous |
| Hyundai Inster cité dans la FAQ günstig mais hors résultats à 22 000 € | 2 | **non retenu** : la FAQ explique justement pourquoi la version Select est rare ; le prix de l'Inster (24 650 €) dépasse le budget tapé |
| « Ihrem Lademix » alors que c'est encore l'exemple | 2 | **corrigé** : libellé « zu Hause und unterwegs gemischt » |
| Jargon de recharge (Lademix, AC/DC, Aral pulse, Wallbox) | 3 | **corrigé en partie** : « Lademix » retiré ; AC/DC et Wallbox restent dans les détails repliés, expliqués sur les pages Laden et Wallbox |
| Mention « Kostenlos und unabhängig » répétée | 2 | **non retenu** : une fois sous l'outil, une fois dans le pied de page ; elle rassure le testeur 3 |

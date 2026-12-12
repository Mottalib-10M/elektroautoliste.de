# Rapport du testeur 1 : elektroautoliste.de, tour 5

**Persona :** Sabine, 45 ans, Hanovre. Budget 32 000 € au plus, au moins 400 km d'autonomie, n'y connaît rien en électrique, lit en diagonale.

J'ai ouvert les 40 images du lot dans l'ordre, sans aucune image de référence. Je n'ai lu aucun code.

## 1. Concept

**Après 5 secondes (accueil `01-accueil-1`)**
- Le titre « Elektroauto Liste 2026: Preis, Reichweite und Akku » reprend presque mot pour mot le résultat Google. Elle est au bon endroit.
- Le sous-titre « Welches Elektroauto passt zu Budget und Strecke? Geben Sie beides ein… » lui dit quoi faire : taper son budget et sa distance.
- Elle comprend : « une liste des voitures électriques, et on me dit lesquelles me vont ».

**Après 2 minutes**
- C'est un outil de tri parmi les « 27 meistzugelassenen Elektroautos ».
- Chaque modèle a sa fiche, avec l'autonomie réelle et le coût de la recharge.
- Le site ne vend rien : « Kostenlos und unabhängig: Wir verkaufen kein Auto… ».

**Clair ? Pour qui ? Quel bénéfice ?**
- Clair : oui.
- Pour qui : quelqu'un qui achète une voiture électrique neuve.
- Bénéfice concret : en dix secondes, elle sait que rien ne rentre à 32 000 € prix catalogue, mais que deux ou trois modèles y rentrent avec la prime.

## 2. Tout le monde peut-il comprendre ?

**Verdict :** oui pour l'outil de l'accueil. Le reste décroche à trois endroits.

- **WLTP :** l'explication est là, sous le champ, en petit gris : « WLTP = Prospektwert des Herstellers. Im Winter bleiben rund drei Viertel… ».
  - Elle a tapé 400 en pensant « 400 km réels pour aller chez mes parents ».
  - Le résultat ne lui rappelle jamais qu'en hiver le Leapmotor B10 (450 km WLTP) ferait environ 340 km.
  - Une lectrice en diagonale rate ce point, et c'est pourtant le point qui compte pour elle.
- **La prime :** « Mit voller E-Auto-Prämie (6.000 €, falls Ihr Haushalt sie bekommt) ».
  - Elle ne sait pas si son foyer y a droit, ni si elle toucherait 3 000 € ou 6 000 €.
  - Les conditions (« zu versteuerndes Einkommen bis 80.000 €, mit Kindern mehr ») n'apparaissent que dans la fiche du Dacia Spring.
  - Le menu n'a aucune rubrique sur la prime.
- **Les fiches modèles :** le jargon y domine : « 27,5 kWh netto (nutzbar) », « Schnellladen (DC) bis », « AC 0,59 € / DC 0,79 € », « Ad-hoc-Preise von Aral pulse », « BDEW-Strompreisanalyse ».

## 3. Parcours écran par écran

- **`08-de-32000-400-1` : compris.**
  - Les deux champs sont clairs, avec « € » et « km » dans la case.
  - « Ihr Budget (Listenpreis) » : « Listenpreis » la fait hésiter un peu (remise ? prime ?), mais ça passe.
- **`08-…-suite1` : compris, avec un premier choc.**
  - Le titre en très gros, « Knapp daneben: Leapmotor B10 ab 33.400 € », se lit d'abord comme un échec.
  - Ensuite, « Keines der 27 Modelle » et l'encadré orange : « Erhöhen Sie das Budget oder lockern Sie eine Bedingung ».
  - Les trois lignes du dessous sont très bien faites :
    - le moins cher avec 400 km ;
    - la plus grande autonomie dans le budget (Opel Corsa Electric, 357 km) ;
    - avec la prime : « Leapmotor B10 27.400 € · Volkswagen ID.3 Neo 27.995 € · Kia EV3 30.190 € ».
  - Ce qui coince :
    - « 5 Modelle von 27 » : seuls trois sont nommés, elle ne saura pas quels sont les deux autres.
    - Elle ne sait pas si ces cinq modèles respectent aussi ses 400 km. L'autonomie du Kia EV3 n'apparaît nulle part sur les écrans que j'ai vus.
    - « Leapmotor » : marque inconnue pour elle, et rien ne la rassure.
- **`08-…-suite2` : partiellement compris.**
  - Elle saute le paragraphe « Preis: Listenpreis (UVP inkl. MwSt.)… ».
  - « Nächster Schritt: Öffnen Sie das Modell… » est clair, mais le seul lien est « Zum Leapmotor B10 ». Il n'y a aucun lien vers l'ID.3 Neo, le modèle qu'elle connaît (VW, comme sa Golf).
  - « Wir merken uns Ihre Angaben… nirgendwohin gesendet » la rassure.
- **`08-…-suite3` à `suite6` : compris.**
  - L'encart « Unsere Elektroauto-Liste 2026 umfasst… » est dense mais lisible.
  - Le titre « Die 27 meistzugelassenen Elektroautos, mit Foto » précise bien « unabhängig von Ihren Angaben oben ». Elle comprend que cette liste n'est pas filtrée pour elle.
  - Elle retrouve l'ID.3 Neo en 3e position (« ab 33.995 € · 418 km WLTP »). C'est cohérent avec le résultat.
  - Les photos plaisent.
- **`08-…-replis-1` / `replis-suite1` : légère gêne.**
  - La liste « Bauform » ouverte affiche « Alle » deux fois, avec les options collées dans la case. C'est peut-être le rendu de la capture.
  - Les choix « Kleinwagen / Kompakt und Limousine / SUV » sont compris. Elle pourrait choisir « Kompakt » pour remplacer sa Golf.
- **`08-…-replis-suite3` : coince.**
  - Le pavé de sources est illisible pour elle : « bei Tesla Model Y und Mercedes-Benz CLA und Tesla Model 3 und Mercedes-Benz GLC und Renault Twingo E-Tech aus dem ADAC-Autokatalog ».
  - Incohérence : la carte de résultat dit « (Tesla und Mercedes GLC: ADAC-Autokatalog) », sans le CLA ni le Twingo.
  - Elle y apprend en revanche « Die E-Auto-Prämie… 3.000 € bis 6.000 €, je nach Haushaltseinkommen und Kinderzahl » et « beim BAFA ». C'est utile, mais caché.
- **`02-menu-1` / `suite1` : compris.**
  - Les rubriques sont rédigées en questions : « Welches Elektroauto passt zu mir? », « Wie weit komme ich im Winter? », « Was kostet ein E-Auto im Jahr? ». Elle se retrouve dans chacune.
  - « Ihr Modell – Modell wählen » se comprend.
  - Il manque une rubrique « Prämie / Förderung ».
- **`01-accueil-1`, `replis`, `suite1` et `suite2` : compris.**
  - L'exemple par défaut (35 000 € / 350 km) porte l'étiquette jaune « Beispiel… — nicht Ihr Ergebnis ». C'est clair, elle ne le prendra pas pour son résultat.
- **`01-accueil-suite3` à `suite12` : compris.**
  - Ce sont les cartes photo, avec prix et autonomie.
  - Le tri se fait par immatriculations, pas par prix. Le lien « Lieber nach Preis sortiert? » est bien visible.
- **`03-de-dacia-spring-1` : compris.**
  - Elle voit « Wie weit komme ich, und was kostet der Strom? » avec 13 000 km déjà remplis (son kilométrage, par hasard).
  - « Ergebnis für Dacia Spring auf dieser Seite. Ändern » reste un peu obscur : changer quoi, le modèle ?
- **`03-…-suite1` / `replis-suite1` : compris.**
  - L'aide « Nur zu Hause? 100 eingeben. Keine eigene Steckdose oder Wallbox? 0 eingeben. » est excellente.
  - « Steht auf Ihrer Stromrechnung als Arbeitspreis » est très bien.
- **`03-…-suite2` / `replis-suite2` : compris, puis décroché.**
  - Elle comprend « eine volle Ladung für 6 Tage », « Strom je 100 km 6,04 € » et « 785 € – 1.019 € ».
  - Le paragraphe ADAC/BDEW/Aral pulse/AC/DC la perd.
- **`03-…-replis-suite3` : coince.**
  - Dans « Details », elle comprend « Eine Ladung von 10 auf 80 % zu Hause 7 € ». Pour « Mittlerer Strompreis bei Ihrem Lademix », « Lademix » ne lui dit rien.
- **`03-…-suite3` à `suite5` : partiellement compris.**
  - Phrase claire : « auf jeden Kilometer Reichweite… rund 73 € Listenpreis », mais sans intérêt pour elle.
  - Le tableau « Steckbrief » est serré sur mobile : « (UVP inkl. MwSt.)17.900 € » et « (KBA)10.810 » sont collés.
  - DC, AC, kWh, KBA ne sont pas expliqués.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence |
|---|---|---|---|---|
| Sélecteur budget + autonomie (accueil) | oui, immédiatement | oui | oui, c'est sa question | 5/5 |
| Résultat « Knapp daneben » + alternatives | oui | en grande partie (prime et hiver flous) | oui | 4/5 |
| Filtre « Bauform » | oui | oui | moyen | 4/5 |
| Liste des 27 modèles avec photo | oui | oui | moyen (non filtrée) | 4/5 |
| Tri par prix | oui (lien) | oui | oui | 4/5 |
| Menu en questions | oui | oui | oui (hiver, coûts) | 4/5 |
| Calculateur par modèle (autonomie, coût du courant) | oui | oui pour les résultats principaux, non pour les détails | oui | 4/5 |
| Fiche technique (Steckbrief) | oui | partiellement (jargon) | faible | 2/5 |
| « Meine Angaben vergessen » / mémorisation | oui | oui | rassurant | 4/5 |

## 5. Enchaînement et navigation

- **Ce qui marche :**
  - accueil, puis outil, puis résultat immédiat ;
  - « Nächster Schritt » oriente bien ;
  - fil d'Ariane « Start / Dacia Spring » ;
  - le menu se parcourt facilement.
- **Ce qui casse :**
  - Le résultat ne propose qu'un seul lien (« Zum Leapmotor B10 »). Les autres modèles cités ne sont pas cliquables.
  - La liste du dessous n'est pas filtrée selon ses critères. Elle doit faire défiler 27 cartes ou passer par le tri par prix.
  - Rien ne relie le résultat à la question « Wie weit komme ich im Winter? », pourtant décisive pour ses 400 km.

## 6. Difficultés classées

1. **`08-…-suite1` : elle risque de croire que 400 km WLTP font 400 km réels.**
   - Ce qu'elle vit : le B10 « 450 km WLTP » lui paraît suffisant pour aller chez ses parents. En hiver, c'est environ 340 km.
   - Recommandation : ajouter une ligne sous chaque modèle proposé, par exemple « Leapmotor B10: 450 km laut Prospekt, im Winter etwa 345 km. »
   - Ou bien renommer le champ « Mindestreichweite (WLTP) » en « Wie weit müssen Sie am Stück fahren? (km im Alltag) » et convertir.
2. **`08-…-suite1` : la prime est conditionnelle et elle ne peut pas savoir si elle y a droit.**
   - Recommandation : ajouter sous la ligne « Mit voller E-Auto-Prämie » le texte « Bis 80.000 € zu versteuerndes Haushaltseinkommen, mit Kindern mehr. 3.000–6.000 €, Antrag beim BAFA. Prüfen Sie Ihren Anspruch → », avec un lien.
   - Ajouter une rubrique « Förderung / E-Auto-Prämie » au menu.
3. **`08-…-suite1` : « 5 Modelle von 27 », mais trois seulement sont nommés et rien ne dit qu'ils respectent les 400 km.**
   - Elle ne connaît pas l'autonomie du Kia EV3.
   - Recommandation : lister les cinq modèles, chacun avec son autonomie et un lien, par exemple « Kia EV3 30.190 € · xxx km ».
4. **`08-…-suite1` : le titre « Knapp daneben » s'affiche en très gros et sonne comme un échec.**
   - Recommandation : un titre orienté solution, par exemple « Mit Prämie passen 5 Modelle, ohne Prämie knapp keins ».
5. **`08-…-suite2` : un seul lien, « Zum Leapmotor B10 ».**
   - Recommandation : un lien par modèle cité, y compris l'ID.3 Neo.
   - Ajouter un mot sur Leapmotor, par exemple « chinesische Marke, Vertrieb über Stellantis-Händler ». Je ne l'ai pas vu sur le site : à vérifier avant de l'écrire.
6. **`08-…-replis-suite3`, `03-…-suite2` : pavés de sources et de jargon.**
   - Exemples : « Ad-hoc-Preise von Aral pulse, AC 0,59 €, DC über 50 kW ».
   - La liste des modèles tirés du catalogue ADAC est incohérente entre la carte et le texte.
   - Recommandation : replier les sources sous « Quellen », et donner une seule liste cohérente.
7. **`03-…-suite4` et `suite5` : tableau Steckbrief serré et jargon.**
   - Recommandation : mettre de l'espace entre le libellé et la valeur, et des libellés simples : « Schnellladen (DC) » devient « Schnellladen an der Autobahn » ; « Akku 27,5 kWh netto » devient « Akku (nutzbar): 27,5 kWh ».
8. **`03-de-dacia-spring-1` : « Ergebnis für Dacia Spring auf dieser Seite. Ändern » est obscur.**
   - Recommandation : « Sie rechnen mit dem Dacia Spring. Anderes Modell wählen ».

## 7. À garder

- Le titre de l'accueil, fidèle à ce que Google promettait, et la question « Welche Elektroautos passen zu Ihnen? » placée tout de suite.
- L'étiquette jaune « Beispiel… — nicht Ihr Ergebnis ».
- Les trois lignes du résultat : le moins cher avec X km, la plus grande autonomie dans le budget, le chiffre avec la prime.
- « Kostenlos und unabhängig… fragen nicht nach Name, E-Mail oder Telefonnummer » et « nirgendwohin gesendet ».
- Le menu rédigé en questions de la vie courante.
- Les aides de saisie du calculateur (« 100 eingeben / 0 eingeben », « Arbeitspreis »).
- « Eine volle Ladung für 6 Tage » et « Strom je 100 km ».
- Les photos avec prix et autonomie sur chaque carte.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

Elle sait dès le premier écran ce que fait le site. Elle obtient une réponse seule en moins d'une minute, puis hésite sur la prime et sur ce que donnent 400 km en hiver. La réponse à sa question est là, mais il manque la vérification de l'autonomie l'hiver, qui décide pour elle.

Je n'ai ouvert aucune image de référence facultative, comme le prévoit la consigne. L'autonomie du Kia EV3 et les deux modèles non nommés n'apparaissent pas sur les écrans que j'ai vus. Le double « Alle » dans la liste « Bauform » ouverte vient peut-être de la capture, pas du site.
# Test naïf de elektroautoliste.de, testeur 1 : Sabine (Hanovre, 32 000 € au plus, 400 km minimum)

## 1. Concept

**Après 5 s** (`08-de-32000-400-1.png`), elle comprend tout de suite. Le titre « Elektroauto Liste 2026: Preis, Reichweite und Akku » reprend le résultat Google qu'elle a vu, avec la même icône rouge. La phrase d'accroche dit exactement ce qu'elle cherche : « Welches Elektroauto passt zu Budget und Strecke? Geben Sie beides ein und sehen Sie die passenden Modelle ». Elle se dit : « je tape mon budget et mes kilomètres, et on me donne les voitures ».

**Après 2 min**, elle a tapé 32 000 et 400. En gros caractères, elle lit « Keines der 26 Modelle », avec en dessous « Kein Modell der Liste erfüllt alle Bedingungen. Erhöhen Sie das Budget oder lockern Sie eine Bedingung. » Elle conclut qu'une électrique avec 400 km pour 32 000 €, ça n'existe pas, et qu'elle va peut-être garder sa Golf.

C'est faux pour elle. La page Dacia Spring montre que la « E-Auto-Prämie » enlève 3 000 à 6 000 € (17 900 € y deviennent « 11.900 € – 14.900 € »), avec la mention « mit Kindern mehr ». Or la capture du réglage d'exemple de l'accueil (`01-accueil-suite1.png`) montre deux modèles qui dépassent à peine son budget :
- Leapmotor B10 : 33 400 €, 450 km ;
- VW ID.3 Neo : 33 995 €, 418 km.

Avec la prime, les deux passent sous 32 000 €. L'outil ne le lui dit pas.

- **Pour qui :** quelqu'un qui cherche une électrique neuve en Allemagne. C'est clair.
- **Bénéfice concret :** il est réel, mais son cas tombe dans le trou.

## 2. « Tout le monde peut-il comprendre ? »

Verdict : **oui pour l'entrée, non pour le résultat**. Ça décroche à trois endroits :
- **« Mindestreichweite (WLTP) » :** « WLTP » n'est expliqué nulle part près du champ. Elle tape 400 en pensant à la vraie distance jusqu'à chez ses parents, sans savoir que l'hiver en laisse environ 77 % (c'est écrit plus bas, dans le texte replié).
- **« Ihr Budget (Listenpreis) » :** elle ne comprend pas que « Listenpreis » veut dire sans la prime. C'est précisé seulement dans le petit texte de l'exemple (« ohne Rabatte und ohne E-Auto-Prämie »), et ce texte disparaît quand le résultat est vide.
- **« Keines der 26 Modelle » :** c'est un cul-de-sac. On ne lui propose ni le modèle le plus proche ni l'écart en euros.

## 3. Parcours écran par écran

- **`08-de-32000-400-1.png`** : compris. Les champs sont remplis, le chiffre au format allemand « 32.000 € » rassure. Elle hésite devant « Bauform : Alle » et le laisse tel quel.
- **`08-de-32000-400-suite1.png`** : coince. Après « Keines der 26 Modelle », l'encadré « Nächster Schritt: Öffnen Sie das Modell, das Sie interessiert » n'a aucun sens : il n'y a aucun modèle à ouvrir. La phrase « Wir merken uns Ihre Angaben… » rassure, comme « Kostenlos und unabhängig ».
- **`08-de-32000-400-suite2.png`** : semi-compris. Le texte donne « mittlere Einstiegspreis 34.493 € », ce qui lui confirme qu'elle est trop juste. Le lien « Den Rest dieser Antwort lesen » est replié, alors que c'est là qu'on parle de la prime (vu dans `-replis-suite2`). Elle lit en diagonale et ne l'ouvre pas.
- **`08-de-32000-400-suite3` à `-suite6`** : coince.
  - La liste « Die 26 meistzugelassenen Elektroautos » ne tient pas compte de ses critères. Elle voit en premier le Tesla Model Y à 39 990 €, puis l'Elroq à 37 890 € et l'ID.3 Neo à 33 995 €. Elle croit que c'est son résultat et se demande pourquoi on lui montre des voitures au-dessus de son budget.
  - À partir du Tesla Model 3, la zone photo des cartes est blanche (Cupra Tavascan, Born, ë-C3…). C'est peut-être un effet de capture, mais tel quel ça fait chantier.
- **`08-de-32000-400-replis-1` / `-replis-suite1`** : la liste « Kleinwagen / Kompakt und Limousine / SUV » est claire. Le résultat reste « Keines ».
- **`08-de-32000-400-replis-suite2`** : le texte déplié dit « Die E-Auto-Prämie des Bundes beträgt 3.000 € bis 6.000 €, je nach Haushaltseinkommen und Kinderzahl ». C'est l'information clé pour elle (deux enfants), mais rien ne la relie à son résultat vide.
- **`02-menu-1` / `-suite1`** : compris. Les rubriques sont rédigées sous forme de questions : « Welches E-Auto ist am billigsten? », « Wie weit komme ich im Winter? », « Was kostet ein E-Auto im Jahr? ». Elle cliquerait sur « Wie weit komme ich im Winter? ». Aucune entrée ne parle de la prime ni de « Was kann ich mir leisten? ».
- **`01-accueil-1` / `-suite1`** (réglage d'exemple) : très clair. L'encadré jaune « Beispiel … — nicht Ihr Ergebnis » est bien fait, et le résultat « Günstigstes passendes Modell: Opel Corsa Electric » avec ses 3 lignes est exactement ce qu'elle aurait voulu voir.
- **`01-accueil-suite2` à `-suite12`** : même liste de 26 modèles. Les photos des 6 premières cartes sont présentes, puis les cartes sont blanches jusqu'au bout (Volvo EX30, Opel Corsa…).
- **`03-de-dacia-spring-1`** : compris. « Wie weit komme ich, und was kostet der Strom? » Les boutons « Mild, gemischt / Winter, um 0 °C / Kurzstrecke bei −7 °C » sont parlants. Les 13 000 km préremplis tombent juste. En revanche, « Ergebnis für Dacia Spring auf dieser Seite. Ändern » est obscur : changer quoi, le modèle ?
- **`03-…-replis-suite1/2`** : compris. Le pourcentage chargé à la maison et le prix du courant (« Steht auf Ihrer Stromrechnung als Arbeitspreis ») sont expliqués. « Strom im Jahr bei 13.000 km 785 € » est concret. Il y a une petite incohérence : « Reichweite im Alltag 245 km » alors que « WLTP 246 km » et « Abschlag 0 % ».
- **`03-…-suite3/4`** : la fiche est lisible. La ligne « Mit E-Auto-Prämie … 11.900 € – 14.900 € » est précieuse, mais elle n'apparaît qu'ici.
- **`03-…-suite5`** : la FAQ est claire (« Was kostet der Dacia Spring nach Abzug der Prämie? »).

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence /5 |
|---|---|---|---|---|
| Outil budget + autonomie (accueil) | oui | oui à l'entrée, non au résultat vide | faible : réponse « aucun » trompeuse | 4 |
| Filtre « Bauform » | oui | oui | moyen | 4 |
| Liste des 26 modèles avec photo | oui | à moitié : elle la prend pour son résultat filtré | moyenne | 3 |
| « Den Rest dieser Antwort lesen » (repli) | à peine | oui une fois ouvert | élevée (prime) | 2 |
| Menu par questions | oui | oui | bonne | 4 |
| Calculateur par modèle (autonomie réelle, coût du courant) | oui | oui | bonne (hiver, 13 000 km) | 4 |
| Fiche technique avec prix après prime | oui (page modèle) | oui | très élevée, mais trop tard | 3 |
| Lien « Kosten E-Auto gegen Benziner » | oui | oui | élevée (elle quitte une Golf) | 4 |
| FAQ | oui | oui | moyenne | 4 |

## 5. Enchaînement et navigation

- Le menu est propre et rédigé en questions, et le fil d'Ariane « Start / Dacia Spring » est clair.
- La rupture est sur l'accueil : quand le résultat est vide, il n'y a ni lien vers le modèle le plus proche, ni vers la prime, ni vers « Welches E-Auto ist am billigsten? ».
- L'encadré « Nächster Schritt » reste le même, que l'outil trouve 3 modèles ou aucun.
- La liste qui suit l'outil ne réagit pas aux critères, et elle croit que c'est son tri.

## 6. Difficultés classées

1. **Résultat vide sans issue** (`08-…-suite1`).
   - **Vécu :** « ça n'existe pas, j'abandonne ».
   - **Recommandation :** quand il n'y a aucun modèle, afficher les 2 ou 3 plus proches avec l'écart en euros.
   - **Texte :** « Kein Modell erfüllt alle Bedingungen. Am nächsten dran: Leapmotor B10, 33.400 € (1.400 € über Budget), 450 km. »
2. **La prime n'est pas prise en compte dans l'outil** (`08-…-1`).
   - **Vécu :** elle ignore que la prime de 3 000 à 6 000 € ferait entrer deux modèles dans son budget.
   - **Recommandation :** une case « Mit E-Auto-Prämie rechnen » ou une ligne systématique sous le résultat.
   - **Texte :** « Mit E-Auto-Prämie (3.000–6.000 €, mehr mit Kindern) passen ggf. 2 weitere Modelle. »
3. **« Nächster Schritt » absurde quand le résultat est vide** (`08-…-suite1`).
   - **Recommandation :** remplacer par un texte adapté au cas vide.
   - **Texte :** « Nächster Schritt: Budget um 2.000 € erhöhen oder Mindestreichweite auf 350 km senken. »
4. **« WLTP » n'est pas expliqué près du champ** (`08-…-1`).
   - **Vécu :** elle tape la distance réelle.
   - **Texte d'aide sous le champ :** « Herstellerangabe. Im Winter bleiben rund 77 %: für 400 km echte Strecke etwa 520 km WLTP wählen. »
5. **La liste de 26 modèles est prise pour son résultat** (`08-…-suite2/3`).
   - **Recommandation :** soit filtrer et trier selon les critères saisis, soit annoncer clairement que ce n'est pas le cas.
   - **Texte :** « Alle 26 Modelle, unabhängig von Ihren Angaben, nach Neuzulassungen sortiert. »
6. **Photos absentes à partir de la 7e carte** (`08-…-suite5/6`, `01-accueil-suite6` à `-suite12`).
   - **Vécu :** impression de site inachevé.
   - **Recommandation :** vérifier le chargement des images sur téléphone. C'est peut-être un effet de capture.
7. **L'information sur la prime est cachée derrière « Den Rest dieser Antwort lesen »** (`08-…-suite2`).
   - **Recommandation :** sortir la phrase sur la prime au-dessus du repli.
8. **« Ergebnis für Dacia Spring auf dieser Seite. Ändern »** (`03-…-1`), libellé obscur. Petite incohérence en plus : 245 km contre 246 km pour un abattement de 0 %.
   - **Texte :** « Berechnet für: Dacia Spring. Anderes Modell wählen ».

## 7. À garder

- Le titre et l'accroche, alignés sur le résultat Google.
- L'outil en tête de page, avec le format allemand « 32.000 € ».
- L'encadré « Beispiel … — nicht Ihr Ergebnis ».
- La phrase « Kostenlos und unabhängig: Wir verkaufen kein Auto… ».
- Le menu rédigé en questions.
- Les boutons « Mild / Winter / Kurzstrecke », qui parlent à quelqu'un qui ne connaît rien à l'électrique.
- Le coût annuel au kilométrage réel et la ligne « Mit E-Auto-Prämie » dans la fiche.
- Le lien « Kosten E-Auto gegen Benziner » pour quelqu'un qui quitte une Golf.

## 8. Notes

Clarté : 8/10
Facilité : 6/10
Utilité : 5/10

Je n'ai pas ouvert les images de référence facultatives (pages coûts, wallbox, SUV, comparatif). Les cartes sans photo peuvent venir du dispositif de capture plutôt que du site.
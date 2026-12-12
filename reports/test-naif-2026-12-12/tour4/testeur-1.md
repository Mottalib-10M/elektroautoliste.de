# Test naïf elektroautoliste.de, tour 4, testeur 1 : Sabine (Hanovre, budget 32 000 €, au moins 400 km)

## 1. Concept

**Après 5 secondes** (`08-de-32000-400-1.png`) : « Une liste des voitures électriques 2026 avec prix et autonomie, et un outil où je tape mon budget et mes kilomètres. » Le titre « Elektroauto Liste 2026: Preis, Reichweite und Akku » reprend le résultat Google, l'icône rouge à éclair est la même. Le chapeau « Welches Elektroauto passt zu Budget und Strecke? Geben Sie beides ein… » dit exactement ce qu'elle cherche. Elle se sent au bon endroit tout de suite.

**Après 2 minutes** : c'est un comparateur indépendant de 26 modèles (« Kostenlos und unabhängig: Wir verkaufen kein Auto… »). Il filtre par prix catalogue et autonomie WLTP, tient compte de la prime, et chaque modèle a une fiche avec un calcul du coût de l'électricité.

- **Clair ?** Oui.
- **Pour qui ?** Un particulier qui veut acheter une électrique neuve.
- **Bénéfice concret :** savoir en 30 secondes quels modèles entrent dans son budget et lesquels sont « presque » dedans.

## 2. Tout le monde peut-il comprendre ?

Oui pour l'entrée. Ça décroche au moment du résultat, à trois endroits :

1. **Le gros titre décourage.** Le titre « Knapp daneben: Leapmotor B10 ab 33.400 € » et « Keines der 26 Modelle » se lisent comme « rien pour vous ».
2. **La vraie réponse est en petit gris.** Elle est en troisième position et soumise à une condition qu'elle ne sait pas vérifier : « Mit voller E-Auto-Prämie (6.000 €, falls Ihr Haushalt sie bekommt) im Budget: 7 Modelle von 26 ».
3. **Le piège de l'hiver.** Ses 400 km sont un besoin réel (aller chez ses parents). L'outil filtre sur le WLTP, et la note dit elle-même que l'hiver en enlève un quart. Le site ne fait pas le lien pour elle.

## 3. Parcours écran par écran

**`08-de-32000-400-1.png`** : compris. Les champs « Ihr Budget (Listenpreis) » et « Mindestreichweite (WLTP) » sont nets. La note « WLTP = Prospektwert… Im Winter bleiben rund drei Viertel » est utile, mais elle la lit en diagonale et garde « 400 ». « Bauform: Alle » est sans problème.

**`08-de-32000-400-suite1.png`** : ça coince.
- « Knapp daneben » sonne comme un jeu raté. « Keines der 26 Modelle » plus le bandeau orange « Kein Modell der Liste erfüllt alle Bedingungen » lui donnent l'impression d'un échec.
- « Günstigstes mit 400 km: Leapmotor B10 » : elle ne connaît pas la marque et rien ne la présente.
- La ligne sur la prime, avec Leapmotor B10 27.400 €, ID.3 Neo 27.995 € et Kia EV3 30.190 €, est exactement sa réponse. Mais :
  - le texte est gris et petit ;
  - « 7 Modelle » n'en nomme que 3 ;
  - rien ne dit si les 7 font aussi 400 km ;
  - « falls Ihr Haushalt sie bekommt » ne lui dit pas si elle y a droit (deux enfants, un salaire de fonctionnaire).

**`08-de-32000-400-suite2.png`** : le paragraphe « Preis: Listenpreis (UVP inkl. MwSt.)… » est trop long, elle saute. « Nächster Schritt: Öffnen Sie das Modell » est clair, mais il n'y a qu'un lien, « Zum Leapmotor B10 ». Pas de lien vers l'ID.3 Neo, la marque qu'elle connaît. « Wir merken uns Ihre Angaben… nirgendwohin gesendet » la rassure.

**`08-de-32000-400-suite3.png`** :
- « Den Rest dieser Antwort lesen » : de quelle « réponse » s'agit-il ? Elle n'a posé aucune question.
- « Die 26 meistzugelassenen Elektroautos » s'ouvre sur un Tesla Model Y à 39.990 €, hors budget. Le texte « unabhängig von Ihren Angaben oben » est là, mais elle le lira en diagonale et pourra croire que la liste est filtrée.
- « Lieber nach Preis sortiert? » est utile.

**`08-de-32000-400-suite4.png` à `suite6.png`** : les fiches photo sont belles et lisibles (« ab 33.995 € · 418 km WLTP »). Mais l'ordre par immatriculations mélange les modèles à 49 900 € avec les siens. Elle cherche l'ID.3 Neo et le Kia EV3 en faisant défiler.

**`08-de-32000-400-replis-1.png` à `replis-suite3.png`** : la liste « Bauform » s'ouvre bien. Le paragraphe déplié donne les règles de la prime : « 3.000 € bis 6.000 €, je nach Haushaltseinkommen und Kinderzahl… beim BAFA ». C'est l'information qui lui manque dans le résultat, mais elle est cachée sous un repli qu'elle n'ouvrira pas.

**`02-menu-1.png` et `02-menu-suite1.png`** : le menu est clair, les rubriques sont posées en questions (« Welches E-Auto ist am billigsten? », « Wie weit komme ich im Winter? », « Elroq, ID.3 oder Born? »). « Wie weit komme ich im Winter? » répond à son vrai souci. Il manque une entrée « E-Auto-Prämie: bekomme ich sie? ».

**`01-accueil-1.png` et ses suites** : l'exemple est bien signalé : « Beispiel: Budget 35.000 €… — nicht Ihr Ergebnis ». Le résultat de l'exemple est lisible (« Günstigstes passendes Modell: Opel Corsa Electric », 3 modèles). Le contraste avec son propre cas est frappant : quand il y a des résultats, la présentation est bien plus claire que « Knapp daneben ».

**`03-de-dacia-spring-1.png` et ses suites** : la fiche est bien construite.
- « Wie fahren Sie? Mild / Winter / Kurzstrecke » est très parlant pour elle.
- « 13.000 km » tombe pile sur son kilométrage.
- « Anteil, den Sie zu Hause laden 70 % » lui demande une hypothèse qu'elle n'a pas, mais l'aide (« Nur zu Hause? 100 eingeben ») suffit.
- « Bei 13.000 km im Jahr reicht eine volle Ladung für 6 Tage » est concret.
- « Strom im Jahr: 785 € – 1.019 € » est utile.
- Le paragraphe source (ADAC, BDEW, Aral pulse) est trop dense, elle le saute.
- Le tableau « Steckbrief » est lisible. La ligne sur la prime (« zu versteuerndes Einkommen bis 80.000 €, mit Kindern mehr ») est enfin la condition qu'elle cherchait, mais seulement ici.
- Le modèle ne la concerne pas (246 km).

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Sélecteur budget + autonomie | oui, premier écran | oui | oui | 5/5 |
| Résultat « Knapp daneben » | oui | à moitié (titre négatif, prime floue) | oui une fois décodé | 3/5 |
| Ligne « Mit voller E-Auto-Prämie » | à peine (grise) | partiellement | c'est sa réponse | 2/5 |
| Filtre Bauform | oui | oui | moyen | 4/5 |
| Liste des 26 modèles avec photos | oui | oui | moyen, non filtrée | 3/5 |
| Tri par prix | oui (lien) | oui | oui | 4/5 |
| Menu par questions | oui | oui | oui | 4/5 |
| Calculateur de la fiche modèle (hiver, coût électricité) | oui | oui | oui | 4/5 |
| « Meine Angaben vergessen » / mémorisation | oui | oui | rassurant | 4/5 |
| « Den Rest dieser Antwort lesen » | oui | non (quelle réponse ?) | moyen | 2/5 |

## 5. Enchaînement et navigation

- Le passage de l'outil au résultat est immédiat et fluide.
- Après le résultat, il n'y a qu'un chemin, « Zum Leapmotor B10 ». Rien vers l'ID.3 Neo ni le Kia EV3, alors qu'ils sont dans sa liste prime.
- La liste photo qui suit ignore ses critères, ce qui casse le fil.
- Sur les fiches, le « Nächster Schritt » vers « Kosten E-Auto gegen Benziner » est pertinent : elle remplace une Golf essence.
- Le menu est cohérent d'une page à l'autre.

## 6. Difficultés classées

**1. `08-…-suite1` : titre « Knapp daneben » et « Keines der 26 Modelle »**
- Vécu : « Rien pour moi », elle risque de partir.
- Recommandation : quand la prime fait entrer des modèles, mettre ceux-ci en titre.
- Texte proposé : « Mit E-Auto-Prämie in Ihrem Budget: Leapmotor B10, VW ID.3 Neo, Kia EV3 » ; en dessous : « Ohne Prämie knapp darüber: Leapmotor B10 ab 33.400 € ».

**2. `08-…-suite1` : ligne prime grise, 7 annoncés pour 3 nommés, autonomie non précisée**
- Vécu : elle ne sait pas si les 7 font 400 km.
- Recommandation : la mettre en gras, lister les modèles qui remplissent aussi la condition d'autonomie, un lien par modèle.
- Texte proposé : « Mit Prämie im Budget und mindestens 400 km: 3 Modelle ».

**3. `08-…-suite1` : « falls Ihr Haushalt sie bekommt »**
- Vécu : elle ne sait pas si elle y a droit.
- Recommandation : donner la condition sur place, en reprenant celle de la fiche modèle.
- Texte proposé : « Prämie 3.000–6.000 € für Haushalte bis 80.000 € zu versteuerndes Einkommen, mit Kindern mehr; Antrag beim BAFA ».

**4. `08-…-1` : 400 km WLTP contre 400 km réels l'hiver**
- Vécu : elle croit que le Leapmotor B10 (450 km) suffit en janvier pour aller chez ses parents.
- Recommandation : quand elle tape 400, afficher la valeur hiver.
- Texte proposé : « 400 km WLTP sind im Winter rund 300 km. Für 400 km im Winter: etwa 520 km WLTP eingeben. »

**5. `08-…-suite2` : un seul lien de sortie**
- Vécu : elle veut voir l'ID.3 Neo et ne trouve pas comment.
- Recommandation : rendre chaque nom de modèle du résultat cliquable.

**6. `08-…-suite3` : liste des 26 non filtrée, ouverte par un Tesla à 39 990 €**
- Vécu : « Je croyais que c'était filtré. »
- Recommandation : mettre d'abord ses modèles en avant, ou trier par défaut selon ses critères.
- Texte proposé pour l'intertitre : « Alle 26 Modelle (nicht nach Ihren Angaben gefiltert) ».

**7. `08-…-suite1` : « Leapmotor B10 » sans contexte**
- Vécu : « Jamais entendu parler, est-ce sérieux ? »
- Recommandation : une demi-ligne d'identité.
- Texte proposé : « Leapmotor (China, Vertrieb über Stellantis) ». À faire seulement si c'est vérifié.

**8. `08-…-suite3` et `03-…-suite3` : « Den Rest dieser Antwort lesen »**
- Vécu : quelle réponse ?
- Texte proposé : « Mehr zur Liste lesen » (accueil) / « Mehr zum Dacia Spring lesen » (fiche).

## 7. À garder

- Le premier écran : la promesse, deux champs, un résultat immédiat.
- Le bandeau « Beispiel… — nicht Ihr Ergebnis ».
- La note WLTP et hiver sous le champ.
- La phrase « Kostenlos und unabhängig… fragen nicht nach Name, E-Mail ».
- « Wir merken uns Ihre Angaben… nirgendwohin gesendet » et « Meine Angaben vergessen ».
- Le menu rédigé en questions.
- Sur les fiches : les boutons Mild / Winter / Kurzstrecke, « reicht eine volle Ladung für 6 Tage », la fourchette « Strom im Jahr », et le prix avec prime dans le Steckbrief.
- Les photos avec « ab … € · … km WLTP ».

## 8. Notes

Clarté : 8/10
Facilité : 6/10
Utilité : 7/10

Je n'ai pas ouvert les captures de « Référence facultative » (coûts, Wallbox, SUV, comparatif, pages 09 et 10). Je ne sais donc pas si une page explique ailleurs l'hiver ou la prime à partir de son résultat, ni si les fiches photo sont cliquables.
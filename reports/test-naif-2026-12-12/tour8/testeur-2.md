# Rapport du testeur 2 sur elektroautoliste.de

Persona : Jonas, 24 ans, développeur junior à Berlin, sans place de parking, budget 22 000 € (30 000 € grand maximum). J'ai ouvert les 40 images du lot, dans l'ordre. Je n'ai ouvert aucune image de référence.

## 1. Concept

**Après 5 secondes, sur son cas (08-…-wltp-1)** : le titre « Elektroauto unter 30.000 Euro: Reichweite, Platz und Laden » reprend presque mot pour mot le résultat Google, et la petite icône rouge voiture-éclair est bien celle du logo. Il est au bon endroit. Juste dessous, il voit « 10 Modelle », des boutons de tri, puis des voitures avec photo, prix et nombre de km. Il comprend tout de suite : c'est la liste des électriques neuves sous 30 000 €, et il peut la trier.

**Après 2 minutes** : c'est un comparatif indépendant des électriques les plus vendues en Allemagne. On y trouve le prix catalogue, l'autonomie officielle et en hiver, le coffre, la recharge rapide, et des outils autour (prime, duels, coût contre une thermique). La phrase « Wir verkaufen kein Auto, kein Leasing und keine Wallbox und fragen nicht nach Name, E-Mail oder Telefonnummer » le rassure.

**Clair ?** Oui. **Pour qui ?** Pour un acheteur d'électrique neuve en Allemagne. **Bénéfice concret** : en un écran, il sait quelles voitures entrent dans son budget et combien de km elles font réellement en hiver.

## 2. Tout le monde peut-il comprendre ?

**Verdict : oui pour l'essentiel.** La page répond vite à « quoi pour moins de 30 000 € ». Ça décroche à quatre endroits :
- **Le jargon des fiches** : « WLTP », « Schnellladen 73 kW », « nur gegen Aufpreis ». Le sigle WLTP n'est expliqué qu'en petit, sous la liste.
- **Les « nicht veröffentlicht »** : on les lit sur des modèles très connus (« Opel Corsa Electric … Sitzzahl nicht veröffentlicht · Schnellladen nicht veröffentlicht »). Ça fait base de données incomplète.
- **Les replis aux titres flous** : « Ausführlich: Regeln, Ausnahmen, Beispiele » et « Den Rest dieser Antwort lesen ». La « réponse » à quelle question ?
- **Rien pour son vrai problème** : il n'a pas de place de parking, donc pas de recharge à la maison. La page 30 000 € n'en parle pas.

## 3. Parcours écran par écran

- **08-…-wltp-1** : compris. Le tri « Reichweite » est bien marqué actif (bouton plein bordeaux). L'Opel Corsa arrive en tête avec 357 km et l'hiver à 275 km. Ce qui coince :
  - le Corsa, la plus grosse autonomie, affiche deux « nicht veröffentlicht » ;
  - son prix, « ab 29.990 € », est collé au plafond, très loin des 22 000 € de Jonas.
- **08-…-suite1** : compris. Le tri est cohérent (357 → 327 → 317 → 317 → 293 → 275). Il remarque le Hyundai Inster à 24.650 € et 327 km. Ça coince sur le Kia EV2 : « Schnellladen nicht veröffentlicht ».
- **08-…-suite2** : c'est ici qu'est sa réponse à 22 000 €, en bas de liste :
  - Leapmotor T03 : 18.900 €, 275 km ;
  - Renault Twingo E-Tech : 19.990 €, 251 km ;
  - Dacia Spring : 17.900 €, 246 km ;
  - Citroën ë-C3 : 20.140 €, 215 km.

  Ce qui coince : trois de ces quatre voitures ont « Schnellladen nur gegen Aufpreis ». Pour lui, sans recharge à la maison, la recharge rapide est vitale. Il ne sait ni combien coûte l'option ni si le prix « ab » la comprend. Il doit aussi faire défiler et repérer lui-même les prix sous 22 000 €.
- **08-…-suite3** : compris :
  - la prime (« 3.000 € bis 6.000 €, je nach Einkommen und Kindern ») et le lien « Ihren Betrag ausrechnen », qui l'intéresse, il a peut-être droit à la prime ;
  - la légende « WLTP = Normwert des Herstellers; Winter um 0 °C gerechnet mit dem ADAC-Abschlag », utile mais placée après la liste ;
  - le résumé chiffré, clair.

  Ce qui coince : le lien « Den Rest dieser Antwort lesen », alors qu'aucune question n'a été posée.
- **08-…-suite4** : les « Häufige Fragen » collent bien à sa recherche (« größte Reichweite », « fünf Sitzplätze », « mit der E-Auto-Prämie unter 30.000 »). Ce qui coince : « Ausführlich: Regeln, Ausnahmen, Beispiele » ne dit pas ce qu'il y a dedans.
- **08-…-suite5 et suite6** : les « Passende Seiten » sont pertinents (Prämie-Rechner, Günstige Elektroautos, Spring/T03/ë-C3). En revanche, aucune page ne traite la recharge sans domicile ou sur borne publique. La date « Aktualisiert am 12. Dezember 2026 » rassure.
- **08-…-replis-1 à suite3** : identiques au parcours normal jusqu'au texte, qui se déplie. La suite ajoute un point utile : « Fünf Sitzplätze sind laut Hersteller nur bei 2 Modellen bestätigt, 5 sind Viersitzer », et « Schnellladen ab Werk bieten 5 Modelle, bei 3 kostet es Aufpreis ». C'est bien, mais c'est caché derrière un repli.
- **02-menu-1** : compris. Les rubriques ont chacune une question en sous-titre (« Welches Elektroauto passt zu mir? »), et « Unter 30.000 € » y figure.
- **02-menu-suite1** : il trouve « Was kostet Laden je 100 km? », mais rien sur « recharger sans place de parking ». Défaut visuel en bas : du texte du pied de page (« Unternehmen hinter dieser Seite ») déborde derrière le liseré jaune.
- **01-accueil-1** : très clair. Le titre et la phrase « Suchen Sie ein Modell, wählen Sie ein Budget oder vergleichen Sie zwei Autos » disent tout, et le bouton « Unter 30.000 € » est visible dès le premier écran. Ce qui coince : le bouton « Öffnen », isolé sous la liste déroulante, ne dit pas ce qu'il ouvre.
- **01-accueil-replis-1 à suite3** : la liste déroulante des modèles est lisible. Le texte est dense mais factuel (prix moyen 36.190 €, 77 % d'autonomie restante en hiver, BAFA).
- **01-accueil-suite1 à suite4** : les listes « meistgesuchten » et « günstigsten » sont claires. Les « Beliebte Vergleiche » forment un mur de 20 liens soulignés, peu lisible sur téléphone. Les marques en pastilles sont bien.
- **01-accueil-suite5 à suite12** : « Alle 27 … mit Foto », une carte par modèle avec une très grande photo. Il faut défiler très longtemps et chaque carte n'apporte que prix et km. Il décroche avant la fin.
- **03-…-1 et suite1** : le duel Model Y contre Elroq est bien fait (« Was die Zahlen sagen » : « Günstiger », « Weiter », « Schneller am Schnelllader »). C'est hors budget pour lui (37–40 k€), mais ça lui montre ce que le site sait faire.
- **03-…-suite2 et suite3** : le tableau côte à côte est excellent. Ce qui coince : la ligne de prix d'électricité repose sur « Strom mit 70 % Laden zu Hause », ce qui n'est pas son cas. Et « Nach Prämie (Beispielhaushalt, 4.000 €) » apparaît ici, mais pas dans la liste 30 000 €.
- **03-…-suite4 et suite5** : la question « Was kosten Model Y und Elroq an Strom, wenn man nur öffentlich lädt? » est exactement sa question. Elle n'existe que sur ce duel, pas sur sa page.

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence /5 |
|---|---|---|---|---|
| Tri Preis / Reichweite / Winter / Kofferraum (08) | oui | oui, bouton actif visible | oui | 5 |
| Liste filtrée « Unter 30.000 € » | oui (titre, menu, accueil) | oui | oui, mais sans seuil à 22 000 € | 4 |
| Lien prime « Ihren Betrag ausrechnen » | oui | oui | oui, il est peut-être éligible | 4 |
| Liste « Modell wählen » + « Öffnen » (accueil, menu) | oui | à moitié (« Öffnen » vague) | moyen | 3 |
| Duel / « Vergleichen » (03) | oui | oui | moyen, hors budget | 4 |
| Häufige Fragen | oui | oui | oui | 4 |
| « Ausführlich: Regeln, Ausnahmen, Beispiele » | oui | non, on ne sait pas ce qu'il contient | inconnu | 2 |
| « Den Rest dieser Antwort lesen » | oui | à moitié | moyen | 3 |
| Pastilles par marque | oui | oui | faible | 4 |
| Recharge sans place / borne publique | non visible sur son parcours | – | c'était sa question | 1 |

## 5. Enchaînement et navigation

- **Ce qui marche** :
  - Google → page 30 000 € : la promesse est tenue, pas besoin de passer par l'accueil.
  - Fil d'Ariane « Start / Unter 30.000 € » clair ; menu par questions, bien pensé ; « Passende Seiten » cohérents.
- **Les ruptures** :
  1. La prime est déduite dans le duel (03) mais pas dans la liste 30 000 € : il doit changer de page pour connaître son prix réel.
  2. Le coût d'électricité suppose 70 % de recharge à domicile, sans réglage visible.
  3. L'accueil est très long (12 écrans et plus de grandes photos) pour peu d'information par écran.
  4. Le débordement de texte sous le menu (02-menu-suite1) fait négligé.

## 6. Difficultés classées

1. **Recharge sans domicile absente (08-suite2, suite5).**
   - *Vécu* : « Je n'ai pas de place, est-ce que je peux vivre avec un Spring à 30 kW de recharge en option ? » Aucune réponse sur la page.
   - *Recommandation* : ajouter une question fréquente et un lien dans « Passende Seiten ».
   - *Texte* : « Welches Elektroauto unter 30.000 Euro, wenn ich nur öffentlich laden kann? »
2. **« Schnellladen nur gegen Aufpreis » sans montant (08-suite2).**
   - *Vécu* : il ne sait pas si le prix affiché « ab » inclut l'option, ni combien elle coûte.
   - *Recommandation* : chiffrer l'option.
   - *Texte* : « Schnellladen 30 kW gegen Aufpreis (+ X €, nicht im Preis enthalten) ».
3. **« nicht veröffentlicht » sur le Corsa, l'EV2, le T03 et la Fiat 500 (08-1, suite1).**
   - *Vécu* : « Un Corsa sans nombre de places connu ? Leurs données sont-elles fiables ? »
   - *Recommandation et texte* : remplacer par « keine Herstellerangabe » et donner la valeur courante à titre indicatif, ou au minimum ajouter « (Herstellerdaten fehlen) ».
4. **Pas de seuil de budget libre (08-1).**
   - *Vécu* : avec 22 000 € en tête, il doit trier par « Preis » puis relire ; dans l'ordre par autonomie, ses voitures sont en bas.
   - *Recommandation* : ajouter un repère dans la liste.
   - *Texte* : « Unter 22.000 €: Dacia Spring, Leapmotor T03, Renault Twingo, Citroën ë-C3 ».
5. **Prime non déduite dans la liste (08-suite3) alors qu'elle l'est dans le duel (03-replis-suite3).**
   - *Recommandation* : ajouter une ligne discrète par modèle.
   - *Texte* : « mit Prämie ab … € (Beispielhaushalt) ».
6. **Libellés de replis flous (08-suite3, suite4).**
   - *Textes de remplacement* : remplacer « Ausführlich: Regeln, Ausnahmen, Beispiele » par « Prämie, Schnellladen, Sitzplätze: die Details ». Remplacer « Den Rest dieser Antwort lesen » par « Weiterlesen ».
7. **Légende placée après la liste (08-suite3).** « WLTP » et « Winter » sont expliqués trop tard.
   - *Recommandation* : une ligne sous « Sortieren nach ».
   - *Texte* : « WLTP = Herstellerangabe, Winter = bei 0 °C ».
8. **Accueil trop long, débordement sous le menu (01-suite5 à 12, 02-menu-suite1).**
   - *Recommandation* : réduire les cartes photo à des vignettes, comme dans « Die günstigsten », et corriger le chevauchement du pied de page.

## 7. À garder

- Le titre qui reprend la recherche Google, et les 10 modèles visibles avant tout texte.
- Le tri en quatre boutons, avec le bouton actif bien visible.
- L'autonomie « Winter » affichée à côté du WLTP sur chaque ligne : c'est ce qui le convainc.
- « Kostenlos und unabhängig… fragen nicht nach Name, E-Mail oder Telefonnummer ».
- La date « Aktualisiert am 12. Dezember 2026 ».
- Le menu rédigé en questions (« Welches E-Auto ist am billigsten? »).
- Le bloc « Was die Zahlen sagen » et le tableau côte à côte du duel.
- La question « … wenn man nur öffentlich lädt? », à généraliser.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

Les prix et autonomies sous 30 000 € sont là, et même ceux sous 22 000 € en cherchant un peu. En revanche, sa contrainte décisive, recharger sans place de parking, n'a aucune réponse sur sa page.

Je n'ai pas ouvert les captures de référence (comparateur libre, calculateur de prime, Dacia Spring, famille). Le dépliage des questions fréquentes de la page 30 000 € n'apparaît pas dans les écrans fournis.
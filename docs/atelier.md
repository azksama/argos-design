# Prendre en main Argos Design

[Retour à l’accueil](../README.md) · [Formats](formats.md) · [CLI et MCP](cli-mcp.md)

## Essayer les sept écrans de Nuances

Ouvrez `Nuances.ads` depuis le dossier décompressé ou, sur Debian, depuis `/usr/share/argos-design/examples/`. Utilisez **Ctrl + Maj + S** pour travailler sur une copie. Les affiches Flux, Onde et Écho sont trois canevas distincts. La liste en bas à gauche passe de la collection au programme web puis aux billets mobiles. Le bouton **+** voisin ajoute une page. **F** crée un nouveau canevas sur la page courante.

Appuyez sur **Ctrl + Maj + Entrée**. Cliquez sur l’image au centre de l’affiche, puis sur **Mon billet** dans le programme. Cliquez ensuite sur la flèche de retour du billet. Sur une affiche, la flèche en bas à droite passe à l’affiche suivante. Le bouton **Liens** révèle les zones cliquables.

![Programme interactif de Nuances avec trois liens vers les billets](../media/programme.png)

Pour créer votre propre parcours, sélectionnez un calque, appuyez sur **Ctrl + K**, cherchez **Interaction au clic** et choisissez une destination et une transition. Dans le lecteur, **Ajuster** conserve les proportions. **Adapter le contenu** recalcule la disposition selon les contraintes du document. Les profils Web, Windows, iOS et Android simulent un format d’écran dans l’éditeur. Pour vérifier le comportement natif, testez votre application sur les appareils visés.

## Travailler dans l’éditeur

- **Sélection.** Cliquez sur le nom d’un canevas pour le sélectionner. Utilisez **Maj + clic** pour compléter la sélection. Faites glisser depuis le fond pour tracer un rectangle de sélection. **Ctrl + clic** atteint un calque imbriqué. Pour le déplacer directement, gardez **Ctrl** enfoncé au début du glissement. L’objet suit le pointeur. **Échap** annule le geste et **Ctrl + Z** annule un déplacement terminé. Dans une disposition automatique, un déplacement manuel peut rendre la position absolue. Le panneau de droite apparaît à la sélection. Le bouton d’ancrage le garde ouvert.
- **Géométrie.** Tirez sur une poignée pour redimensionner. Pendant la rotation, **Maj** utilise des pas de 15°. Les flèches du clavier déplacent la sélection de 1 px, ou de 10 px avec **Maj**. Les lignes magnétiques servent à aligner les bords et les centres. **Alt** suspend le magnétisme et permet de consulter les distances.
- **Navigation.** Utilisez la molette pour zoomer, **Espace + glisser** pour déplacer la vue, **0** pour cadrer la page et **1** pour cadrer la sélection. **M** affiche la mini-carte. **Tab** masque les commandes. **Échap** quitte ce mode.
- **Contenu.** **R**, **O** et **T** ajoutent un rectangle, une ellipse et du texte. Double-cliquez sur un texte pour le modifier sur place. **Entrée** valide et **Maj + Entrée** ajoute une ligne. **I** insère une icône ou remplace l’icône sélectionnée. Essayez « horloge », « accueil » ou « réglages ».
- **Organisation.** Le clic droit ouvre les commandes contextuelles. **Ctrl + G** groupe, **Ctrl + Maj + G** dégroupe, **Ctrl + L** verrouille et **Ctrl + H** masque. Utilisez **Ctrl + D** pour dupliquer et **Ctrl + C** puis **Ctrl + V** pour transférer des calques entre deux onglets. **Ctrl + Tab** change d’onglet.
- **Réutilisation.** **Ctrl + Maj + D** ouvre le système de design. Créez des composants et des variantes, définissez des variables et réutilisez une bibliothèque locale dans un autre document. Vérifiez le résultat après insertion. Pour recevoir les évolutions d’une bibliothèque publiée localement, liez ses composants puis choisissez les versions à synchroniser.

![Sélecteur d’icônes intégré disponible hors ligne](../media/icones.png)

## Outils avancés

Ouvrez **Maj + A** pour retrouver ces outils. Les raccourcis ci-dessous correspondent aux réglages par défaut sur Windows.

| Objectif | Geste |
| --- | --- |
| Tracer une courbe | Appuyez sur **P**, puis cliquez et tirez pour régler les tangentes. Sélectionnez deux formes compatibles pour les combiner ou appliquer un masque. |
| Aligner plusieurs écrans | Activez les règles avec **Maj + R**, configurez la grille avec **Ctrl + Alt + G** et utilisez **Sélectionner les calques équivalents**. |
| Remplacer une couleur | Avec **Ctrl + F**, vérifiez le périmètre et les correspondances avant de valider. La recherche couvre aussi les polices et composants. |
| Comparer des variantes | Avec **Ctrl + J**, ouvrez **Modèles et mémoire graphique** et choisissez un fournisseur. Lancez des propositions sur les canevas de votre choix. Comparez les résultats avant de les accepter. |
| Contrôler la lisibilité | **Ctrl + Alt + I** affiche les problèmes potentiels. Vérifiez visuellement les contrastes indéterminés. |
| Animer un calque | Ouvrez **Maj + T**. Placez les éléments à animer directement dans le canevas. Chaque enfant direct donne une piste. Les enfants d’un groupe se déplacent ensemble. |

Pour créer une transition, donnez les mêmes noms aux calques correspondants dans les deux canevas. Posez les images clés, ajustez la courbe puis réglez la durée des clips et le volume. Consultez les [formats d’animation](formats.md) pour les prérequis.

## Tester un prototype

Choisissez **Interactions, champs et données** sur un calque. Définissez une action au survol, au clic ou au glissement. Ajoutez une condition, puis essayez les différents chemins avec des valeurs fictives. Pour revoir le test, **Lancer et enregistrer le parcours** produit une vidéo muette.

Dans le lecteur, le QR code donne accès aux écrans reliés pendant 15 minutes au plus. Utilisez un réseau de confiance et arrêtez le partage dès la fin du test. Consultez le [guide des données](donnees.md) avant de partager un prototype.

## Enregistrer et retrouver le travail

**Ctrl + S** enregistre en `.ads`. **Ctrl + Maj + S** choisit une nouvelle destination. Après l’ouverture d’un `.pen`, conservez le fichier original et les images voisines jusqu’à ce que le nouveau `.ads` ait été vérifié. **Ctrl + Maj + O** ouvre les projets récents.

**Ctrl + Z** et **Ctrl + Y** annulent et rétablissent une action. **Ctrl + Maj + H** ouvre le journal avec les interventions des agents. Utilisez **Fichier → Versions** pour nommer un état, le prévisualiser et le restaurer. Les versions sont locales. Faites aussi vos propres sauvegardes des projets importants.

Dans **Paramètres → Éditeur**, choisissez la reprise des onglets et du zoom. Si vous activez l’enregistrement automatique, il s’applique après huit secondes d’inactivité aux `.ads` déjà enregistrés, sans conflit ni proposition en attente. Un brouillon ou un import Pen bénéficie de copies de récupération locales. Après un arrêt brutal, vérifiez l’état récupéré et enregistrez-le dans un nouveau fichier si l’original a changé. Les dernières secondes d’édition peuvent manquer.

## Adapter son espace de travail

**Ctrl + ,** ouvre les paramètres. **Apparence** regroupe les modes clair, sombre et système, les palettes, les couleurs personnalisées, la grille et les animations réduites. Un thème peut être importé et exporté. **Raccourcis** permet de réattribuer les commandes ou de rétablir les valeurs par défaut. **Plugins** et **Skills** gèrent les compléments installés. Utilisez **Ctrl + K** pour retrouver une commande par son nom. **Performances du moteur** affiche la cadence et la mémoire. L’estimation des textures de la maquette est distincte de la mémoire vidéo totale mesurée sur les cartes prises en charge. La composition WebGL peut revenir au rendu SVG.

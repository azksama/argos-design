# Prendre en main Argos Design

[Retour à l’accueil](../README.md) · [Formats](formats.md) · [CLI et MCP](cli-mcp.md)

## Essayer les sept écrans de Nuances

Ouvrez `Nuances.ads` depuis le dossier décompressé. Les affiches Flux, Onde et Écho sont trois canevas distincts. La liste en bas à gauche passe de la collection au programme web puis aux billets mobiles. Le bouton **+** voisin ajoute une page. **F** crée un nouveau canevas sur la page courante.

Appuyez sur **Ctrl + Maj + Entrée**. Cliquez sur l’image au centre de l’affiche, puis sur **Mon billet** dans le programme. Cliquez ensuite sur la flèche de retour du billet. Sur une affiche, la flèche en bas à droite passe à l’affiche suivante. Le bouton **Liens** révèle les zones cliquables.

![Programme interactif de Nuances avec trois liens vers les billets](../media/programme.png)

Pour créer votre propre parcours, sélectionnez un calque, appuyez sur **Ctrl + K**, cherchez **Interaction au clic** et choisissez une destination et une transition. Dans le lecteur, **Ajuster** conserve les proportions. **Adapter le contenu** recalcule la disposition selon les contraintes du document. Les profils Web, Windows, iOS et Android simulent un format d’écran dans l’éditeur. Pour vérifier le comportement natif, testez votre application sur les appareils visés.

## Travailler dans l’éditeur

- **Sélection.** Cliquez sur le nom d’un canevas pour le sélectionner. Utilisez **Maj + clic** pour compléter la sélection. Faites glisser depuis le fond pour tracer un rectangle de sélection. **Ctrl + clic** atteint un calque imbriqué. Le panneau de droite apparaît à la sélection. Le bouton d’ancrage le garde ouvert.
- **Géométrie.** Tirez sur une poignée pour redimensionner. Pendant la rotation, **Maj** utilise des pas de 15°. Les flèches du clavier déplacent la sélection de 1 px, ou de 10 px avec **Maj**. Les lignes magnétiques servent à aligner les bords et les centres. **Alt** suspend le magnétisme et permet de consulter les distances.
- **Navigation.** Utilisez la molette pour zoomer, **Espace + glisser** pour déplacer la vue, **0** pour cadrer la page et **1** pour cadrer la sélection. **M** affiche la mini-carte. **Tab** masque les commandes. **Échap** quitte ce mode.
- **Contenu.** **R**, **O** et **T** ajoutent un rectangle, une ellipse et du texte. Double-cliquez sur un texte pour le modifier sur place. **Entrée** valide et **Maj + Entrée** ajoute une ligne. **I** insère une icône ou remplace l’icône sélectionnée. Essayez « horloge », « accueil » ou « réglages ».
- **Organisation.** Le clic droit ouvre les commandes contextuelles. **Ctrl + G** groupe, **Ctrl + Maj + G** dégroupe, **Ctrl + L** verrouille et **Ctrl + H** masque. Utilisez **Ctrl + D** pour dupliquer et **Ctrl + C** puis **Ctrl + V** pour transférer des calques entre deux onglets. **Ctrl + Tab** change d’onglet.
- **Réutilisation.** **Ctrl + Maj + D** ouvre le système de design. Créez des composants et des variantes, définissez des variables et réutilisez une bibliothèque locale dans un autre document. Vérifiez le résultat après insertion. Une copie de bibliothèque partagée conserve son état à l’import.

![Sélecteur d’icônes intégré disponible hors ligne](../media/icones.png)

## Enregistrer et retrouver le travail

**Ctrl + S** enregistre en `.ads`. **Ctrl + Maj + S** choisit une nouvelle destination. Après l’ouverture d’un `.pen`, conservez le fichier original et les images voisines jusqu’à ce que le nouveau `.ads` ait été vérifié. **Ctrl + Maj + O** ouvre les projets récents.

**Ctrl + Z** et **Ctrl + Y** annulent et rétablissent une action. **Ctrl + Maj + H** ouvre le journal avec les interventions des agents. Utilisez **Fichier → Versions** pour nommer un état, le prévisualiser et le restaurer. Les versions sont locales. Faites aussi vos propres sauvegardes des projets importants.

Dans **Paramètres → Éditeur**, choisissez la reprise des onglets et du zoom. Si vous activez l’enregistrement automatique, il s’applique après huit secondes d’inactivité aux `.ads` déjà enregistrés, sans conflit ni proposition en attente. Un brouillon ou un import Pen bénéficie de copies de récupération locales. Après un arrêt brutal, vérifiez l’état récupéré et enregistrez-le dans un nouveau fichier si l’original a changé. Les dernières secondes d’édition peuvent manquer.

## Adapter son espace de travail

**Ctrl + ,** ouvre les paramètres. **Apparence** regroupe les modes clair, sombre et système, les palettes, les couleurs personnalisées, la grille et les animations réduites. Un thème peut être importé et exporté. **Raccourcis** permet de réattribuer les commandes ou de rétablir les valeurs par défaut. **Plugins** et **Skills** gèrent les compléments installés. Utilisez **Ctrl + K** pour retrouver une commande par son nom.

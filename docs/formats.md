# Formats, import et export

[Accueil](../README.md) · [Commandes PowerShell](cli-mcp.md) · [Données](donnees.md)

## Conserver une maquette

Le format natif `.ads` accepte le JSON classique et, à partir de la version 0.5.0, une variante compressée. Celle-ci contient un en-tête versionné suivi d’un flux gzip. La compression ne chiffre pas le contenu. Gardez une copie classique pour les versions antérieures. Chaque page contient des canevas indépendants. Une ressource incorporée est identifiée par son empreinte SHA-256 et peut être réutilisée par plusieurs calques. Les références courtes dans le document évitent d’envoyer toutes les images à chaque intervention d’un agent.

Ouvrez un `.pen` compatible dans Argos, contrôlez ses pages et les messages de rendu, puis enregistrez un `.ads` distinct. Les documents anciens dont les calques sont à la racine peuvent être regroupés dans une page. L’import conserve les dimensions et les positions définies. Les polices, les effets GPU, les générateurs, les variantes et certaines propriétés propres à un autre éditeur peuvent produire des écarts. Aucun service Pen n’est requis pour ouvrir un fichier local compatible.

Pour vérifier les dépendances lors d’un transfert, préférez la commande `pack` du [guide du terminal](cli-mcp.md). Elle exige une destination libre et s’arrête si les ressources locales attendues ne sont pas disponibles. Enregistrez les ressources à côté de la maquette avec des chemins relatifs. Si l’éditeur signale un fichier absent, rétablissez-le avant le transfert. Les polices système restent à installer sur le poste destinataire.

| Limite dans la version 0.5.0 | Taille |
| --- | --- |
| Document `.ads`, y compris le JSON après décompression | 192 Mio |
| Entrée `.pen` | 32 Mio |
| Média ou ressource individuelle | 32 Mio |
| Ressources incorporées décodées par document | 112 Mio |

Ces plafonds ne garantissent pas la lecture d’un média d’une taille donnée. Le format, les dimensions, le codec et la mémoire disponible interviennent également.

## Importer

- **Médias.** Déposez un fichier dans l’éditeur ou utilisez **Ctrl + Maj + M**. Images PNG, JPEG, WebP et SVG. Textes TXT, MD, JSON, CSV, SRT et VTT. Audio WAV, MP3, OGG, FLAC et M4A. Vidéo MP4, WebM, OGV et MOV. La lecture audio et vidéo dépend des codecs du système et de la vue web. Les exports statiques utilisent une représentation fixe. L’extension [Atelier multimédia](../sdk/examples.md#atelier-multimédia) propose aussi l’extraction d’une ressource.
- **Page web.** Utilisez **Ctrl + Maj + I** pour fournir une adresse publique, un fichier HTML ou du HTML collé. Vérifiez le résultat et les ressources manquantes. Les textes et les boîtes de la mise en page statique deviennent des calques modifiables. Les scripts de la page ne sont pas exécutés. Une application qui construit son interface en JavaScript peut fournir un document presque vide. Préférez alors une copie du HTML déjà rendu que vous êtes autorisé à utiliser.
- **Images générées.** Dans **Paramètres → Images**, configurez un service compatible Images ou WebUI. Renseignez une URL de point de terminaison et, si nécessaire, le nom d’une variable d’environnement telle que `ARGOS_IMAGE_STUDIO`. Définissez sa valeur hors de la maquette avant de lancer Argos. Le service peut être local ou distant. Vérifiez la destination et le tarif avant d’envoyer une demande.
- **3D.** Chargez un fichier autonome OBJ, GLB ou glTF, réglez l’orientation puis enregistrez la vue. La maquette et les exports 2D affichent cette image.
- **Composants.** Ouvrez **Importer un projet ou un composant** pour analyser un dossier React, Vue, Flutter ou Kotlin Compose. Le moteur lit les sources sans exécuter le projet. **Comparer et synchroniser le composant** permet de choisir le sens pour les valeurs littérales reconnues. Les calculs et la logique métier restent dans le code. Réimportez les changements de structure et vérifiez les modifications dans votre gestionnaire de versions.

## Exporter

Choisissez les éléments, puis **Ctrl + Maj + E**. Utilisez un dossier de sortie distinct par format pour éviter les collisions.

| Format CLI | Résultat et usage |
| --- | --- |
| `png`, `jpeg`, `webp` | Image à l’échelle demandée. Utilisez PNG pour conserver la transparence. |
| `svg`, `pdf` | Dessin ou document de présentation. Certaines peintures complexes restent matricielles. |
| `html-css`, `html-tailwind` | Aperçu HTML destiné à présenter la composition. |
| `react`, `tailwind` | Composant JSX et ressources pour React, avec Tailwind CSS pour la seconde cible. |
| `vue` | Composant Vue et ressources. |
| `compose` | Kotlin pour Jetpack Compose et images Android. Utilisez `--package` pour choisir l’espace de noms. |
| `flutter` | Widgets Dart et ressources à déclarer dans l’application Flutter. |

Pour générer un projet complet, choisissez un dossier vide et activez l’option correspondante ou ajoutez `--project` à la commande `export`. Les cibles sont React, React avec Tailwind CSS, Vue, Flutter et Jetpack Compose. Les exports de code fournissent une base d’intégration. Ils conservent notamment les textes et la géométrie des calques. Certaines formes ou peintures sont fournies sous forme d’images. Lisez les indications du dossier généré, branchez les données, la navigation et l’accessibilité, puis vérifiez les écrans aux dimensions cibles.

## Animation et montage

La commande `animate` choisit le format selon le nom du fichier de sortie. Remplacez `accueil` par l’identifiant du canevas animé.

```powershell
.\argos.exe animate --in .\Projet.ads --id accueil --out .\Demo.mp4
```

Installez FFmpeg et FFprobe dans le PATH pour MP4, WebM, GIF et le traitement audiovisuel. Les GIF sont muets. L’export Lottie JSON incorpore des images par piste avec leurs transformations animées. Il exclut l’audio et la lecture des clips vidéo. Les visuels, les boucles et les effets sonores procéduraux sont générés localement.

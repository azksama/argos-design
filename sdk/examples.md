# Essayer les extensions intégrées

[SDK en français](README.md) · [SDK in English](README.en.md) · [Accueil](../README.md)

Ouvrez **Paramètres → Plugins**. Choisissez un exemple, examinez les permissions et installez-le. Utilisez ensuite **Ctrl + K** et tapez son nom. Les commandes ci-dessous supposent que le plugin correspondant est installé, que PowerShell est ouvert dans le dossier décompressé et que les chemins de sortie sont libres. La commande `.\argos.exe plugin list` affiche les extensions disponibles.

## Nuancier

**Palette** · `argos.couleurs` · QuickJS

Sélectionnez un canevas pour extraire les teintes de ses calques. Vous pouvez ajuster le nombre de couleurs, créer des variables réutilisables et exporter les couleurs au format CSS. La commande peut lire et modifier le document, mémoriser des préférences et proposer un fichier de sortie.

```powershell
.\argos.exe plugin run argos.couleurs palette --in .\Alpes.ads --select poster
.\argos.exe plugin run argos.couleurs variables --in .\Alpes.ads --select poster --out .\Palette.ads
.\argos.exe plugin run argos.couleurs css --in .\Alpes.ads --select poster --export .\Teintes.css
```

## Sous-titres

**Captions** · `argos.legendes` · QuickJS

Choisissez un fichier SRT ou WebVTT. L’extension crée des planches dont le texte peut être corrigé dans Argos. Elle reçoit le fichier choisi et le droit d’ajouter des calques. Le champ `limit` règle le nombre de passages retenus.

```powershell
.\argos.exe plugin run argos.legendes srt --field captions=extrait.srt --out .\Sous-titres.ads
```

## Atelier multimédia

**Media** · `argos.atelier-media` · QuickJS

Déposez un fichier audio sur la page et sélectionnez son calque. Lancez **Tracer la forme d’onde WAV** avec un extrait PCM. Comparez le résultat, acceptez la proposition puis modifiez les barres. Les autres commandes inspectent les propriétés du média et permettent d’enregistrer une copie du fichier sélectionné. Ce plugin peut lire et écrire des calques et des médias, recevoir un fichier et en proposer un en sortie.

```powershell
.\argos.exe plugin run argos.atelier-media place --field source=extrait.wav --out .\Audio.ads
```

La limite des champs fichier d’un plugin est de 12 Mio. Utilisez un extrait court. La commande de dessin attend un WAV PCM, même si d’autres formats peuvent être importés et écoutés.

## Mesures

**Measurements** · `argos.mesures` · Node.js

Sélectionnez des calques et lancez **Calculer les surfaces avec Node.js**. Le résultat apparaît dans le panneau du plugin. Vous pouvez aussi enregistrer les mesures au format JSON. Ce test nécessite Node.js dans le `PATH` et l’autorisation d’exécuter le programme externe.

```powershell
.\argos.exe plugin run argos.mesures measure --in .\Alpes.ads --select poster --export .\Mesures.json --allow-native
```

Un processus externe dispose des droits de votre compte. Vérifiez le programme avant l’installation et avant chaque exécution. Pour votre première extension, le modèle `plugin new` utilise QuickJS et ne dépend d’aucun interpréteur installé.

## English quick start

In **Paramètres → Plugins**, install the example you want to try. Check its permissions and press **Ctrl + K** to run a command. The first example extracts a palette from `Alpes.ads`. The next two turn a local caption file or a short PCM WAV sample into editable content. The last example runs Node.js with your account permissions and needs explicit approval. The [English SDK guide](README.en.md) covers packaging and the full runtime contract.

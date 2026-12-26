# Argos Design

**Éditeur de maquettes et de prototypes pour Windows x64** · [English](README.en.md) · [Télécharger la dernière version stable](https://github.com/azksama/argos-design/releases/latest) · [Notes de version](versions/0.4.0.md)

[![Argos Design montrant les trois affiches originales Flux, Onde et Écho dans un même espace de travail](media/nuances.png)](docs/atelier.md)

Argos Design réunit un éditeur multipage, un moteur Rust, une interface en ligne de commande et un serveur MCP local. Créez des écrans sur plusieurs canevas, reliez-les pour tester un parcours et exportez les calques vers React, Tailwind CSS, Jetpack Compose ou Flutter. Les agents peuvent proposer des changements visibles dans l’éditeur, y compris sur un brouillon.

## Ouvrir son premier projet

1. Téléchargez [l’archive Windows x64](https://github.com/azksama/argos-design/releases/download/v0.4.0/Argos-Design-0.4.0-Windows-x64.zip) et décompressez-la dans un dossier accessible en écriture. Gardez `argos-design.exe` et `argos.exe` ensemble.
2. Ouvrez `argos-design.exe`. Glissez `Nuances.ads` dans la fenêtre. Vous pouvez aussi utiliser **Ctrl + O**.
3. Lancez le prototype avec **Ctrl + Maj + Entrée**. Cliquez sur l’image d’une affiche pour ouvrir le programme, puis sur **Mon billet**. Le document contient trois pages et sept canevas modifiables.

Le bureau utilise Microsoft Edge WebView2. Les effets GPU utilisent Vulkan ou DirectX 12 selon le matériel. L’éditeur, les fichiers et les exports locaux fonctionnent sans compte Argos. Le téléchargement des versions, l’import d’une page distante et les fournisseurs en ligne utilisent le réseau.

## Guides

| Je souhaite… | Guide |
| --- | --- |
| Modifier une maquette, changer de page ou retrouver un brouillon | [Prendre en main l’éditeur](docs/atelier.md) |
| Importer un fichier Pen, produire des images ou du code | [Formats et exports](docs/formats.md) |
| Piloter le canevas avec un agent ou un terminal | [CLI et MCP](docs/cli-mcp.md) |
| Relier des médias, des outils, des modèles ou des guides | [Créer un plugin communautaire](sdk/README.md) |
| Choisir Stable ou Bêta et vérifier les téléchargements | [Mises à jour et intégrité](docs/versions.md) |
| Comprendre où vont les données | [Données et signalement](docs/donnees.md) |

## Questions fréquentes

**Peut-on ouvrir une maquette Pen ?** Oui. Le bureau importe les fichiers `.pen` compatibles et propose un enregistrement séparé en `.ads`. Gardez les ressources voisines à leur emplacement jusqu’à la conversion. Certains effets, générateurs ou polices peuvent avoir un rendu différent.

**Un fichier Argos est-il transportable ?** Un `.ads` peut incorporer les images, médias, bibliothèques et scripts pris en charge. La commande `pack` vérifie que les ressources locales attendues sont disponibles. Les polices système doivent être installées sur la machine de destination.

**Peut-on utiliser ses propres outils ?** Oui. Une extension `.argosplugin` peut ajouter des commandes, des panneaux de résultats, des imports, des exports ou des guides. Le [SDK public](sdk/README.md) documente le manifeste, l’API et les permissions.

**Que contient ce dépôt ?** La documentation, les interfaces du SDK et les [versions compilées](https://github.com/azksama/argos-design/releases) de l’application. Les sources du logiciel sont privées. Pour signaler un problème, [ouvrez un ticket](https://github.com/azksama/argos-design/issues/new) avec un exemple minimal sans données sensibles.

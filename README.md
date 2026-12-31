# Argos Design

**Maquettes et prototypes pour Windows et Linux · macOS expérimental** · [English](README.en.md) · [Stable 0.5.0](https://github.com/azksama/argos-design/releases/tag/v0.5.0) · [Bêta 0.12.0-beta.1](https://github.com/azksama/argos-design/releases/tag/v0.12.0-beta.1)

[![Argos Design montrant les trois affiches originales Flux, Onde et Écho dans un même espace de travail](media/nuances.png)](docs/atelier.md)

Argos Design réunit un éditeur multipage, un moteur Rust, une interface en ligne de commande et un serveur MCP local. Créez des écrans sur plusieurs canevas, reliez-les pour tester un parcours et exportez les calques vers React, React avec Tailwind CSS, Vue, Jetpack Compose ou Flutter. Les agents peuvent proposer des changements visibles dans l’éditeur, y compris sur un brouillon.

## Essayer la bêta 0.12.0-beta.1

[Installer sous Windows x64](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Windows-x64-Setup.exe) · [Debian](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Linux-amd64.deb) · [Linux portable](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Linux-x64.tar.gz) · [macOS expérimental](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-macOS-universal.zip)

Le serveur MCP intégré à l’éditeur permet à un agent de lire ou de modifier plusieurs calques en un seul appel. Ouvrez la maquette, puis copiez la configuration dans **Paramètres → CLI et MCP**. Le serveur propose 35 guides intégrés. L’agent est aussi invité à consulter les skills de design installés dans son propre environnement.

Consultez les [notes et empreintes de la bêta](versions/0.12.0-beta.1.md) et le [guide de connexion](docs/cli-mcp.md). Sous Windows, enregistrez vos documents et fermez les fenêtres Argos avant de lancer l’installateur. Seul le canal Bêta propose cette préversion en mise à jour automatique.

## Installer la version stable 0.5.0

| Plateforme | Téléchargement | Démarrage |
| --- | --- | --- |
| Windows x64 | [ZIP](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Windows-x64.zip) | Extrayez tout dans un dossier accessible en écriture. Conservez `argos.exe` à côté de `argos-design.exe`. WebView2 est requis. |
| Debian 12 amd64 | [DEB](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Linux-amd64.deb) | Installez le paquet avec le gestionnaire de logiciels. Cherchez **Argos Design** dans le menu Graphisme. |
| Linux x64 | [Archive portable](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Linux-x64.tar.gz) | Lancez `./argos-design` dans le dossier extrait. GTK 3 et WebKitGTK 4.1 sont requis. |
| macOS 12+ · expérimental | [Intel et Apple Silicon](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-macOS-universal.zip) | Compilation croisée sans essai sur Mac. Signature ad hoc, sans Developer ID ni notarisation. Le système peut bloquer l’ouverture. |

Les [notes de version](versions/0.5.0.md) indiquent les empreintes des fichiers. Les mises à jour automatiques concernent Windows x64. Le mode d’emploi pour chaque plateforme se trouve dans le [guide des versions](docs/versions.md).

## Essayer les exemples

1. Ouvrez `Nuances.ads` avec **Ctrl + O**. Les exemples sont à côté de l’application dans les archives et dans `/usr/share/argos-design/examples/` pour le paquet Debian. Enregistrez une copie avant d’éditer.
2. Appuyez sur **Ctrl + Maj + Entrée**. Cliquez sur l’image d’une affiche pour ouvrir le programme, puis sur **Mon billet**. **Échap** revient aux trois pages et sept canevas de la maquette.
3. Ouvrez `Alpes.ads` et faites glisser le soleil en maintenant **Ctrl**. La forme reste visible pendant le mouvement. **Échap** annule le geste. Après le relâchement, un seul **Ctrl + Z** restaure la position précédente.

**Maj + A** ouvre les outils avancés. Essayez la plume de Bézier, les masques, la timeline, les variantes proposées par des agents et la synchronisation avec les valeurs statiques d’un composant. L’édition locale fonctionne sans compte Argos. Le partage d’un prototype, les imports en ligne et les fournisseurs externes peuvent utiliser le réseau.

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

**Un fichier Argos est-il transportable ?** Un `.ads` peut incorporer les images, médias, bibliothèques et scripts pris en charge. La commande `pack` vérifie que les ressources locales attendues sont disponibles. Les polices système doivent être installées sur la machine de destination. La compression optionnelle exige la version 0.5 ou ultérieure. Utilisez une copie classique pour une version antérieure.

**Peut-on utiliser ses propres outils ?** Oui. Une extension `.argosplugin` peut ajouter des commandes, des panneaux de résultats, des imports, des exports ou des guides. Le [SDK public](sdk/README.md) documente le manifeste, l’API et les permissions.

**Que contient ce dépôt ?** La documentation, les interfaces du SDK et les [versions compilées](https://github.com/azksama/argos-design/releases) de l’application. Les sources du logiciel sont privées. Pour signaler un problème, [ouvrez un ticket](https://github.com/azksama/argos-design/issues/new) avec un exemple minimal sans données sensibles.

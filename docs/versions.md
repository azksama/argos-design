# Canaux et vérification des versions

[Accueil](../README.md) · [Dernière stable](https://github.com/azksama/argos-design/releases/latest) · [Toutes les versions](https://github.com/azksama/argos-design/releases) · [Notes de 0.5.0](../versions/0.5.0.md)

## Essayer la bêta 0.12.0-beta.1

Sous Windows x64, enregistrez vos documents, fermez Argos et lancez [l’installateur](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Windows-x64-Setup.exe). Il installe l’application pour votre compte et ajoute un raccourci au menu Démarrer. Le ZIP technique contient les deux exécutables de mise à jour. La commande `argos.exe licenses` affiche les notices intégrées.

Les [notes de la bêta](../versions/0.12.0-beta.1.md) donnent les empreintes des paquets et les limites de validation par système. Consultez aussi le [fichier de contrôle de la bêta](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/SHA256SUMS.txt). La signature Ed25519 du manifeste couvre le ZIP de mise à jour Windows. L’installateur ne porte pas de signature Authenticode.

## Installer sur Linux ou macOS

Les mises à jour automatiques concernent Windows x64. Pour les autres systèmes, téléchargez le paquet de la version voulue depuis [GitHub Releases](https://github.com/azksama/argos-design/releases). Vérifiez son empreinte avant installation.

- **Debian 12 amd64.** Ouvrez le fichier DEB dans votre gestionnaire de logiciels ou utilisez `sudo apt install ./Argos-Design-0.12.0-beta.1-Linux-amd64.deb` depuis le dossier de téléchargement pour la bêta. Remplacez le numéro par `0.5.0` pour la stable. Les exemples se trouvent dans `/usr/share/argos-design/examples/`. Copiez-les dans vos documents avant de les modifier.
- **Linux x64 portable.** Extrayez le fichier tar.gz dans un nouveau dossier. Lancez `./argos-design` dans ce dossier. Le paquet cible les bibliothèques de Debian 12, dont GTK 3 et WebKitGTK 4.1.
- **macOS 12+ expérimental.** L’archive universelle contient une application Intel et Apple Silicon. Sa compilation croisée et sa signature locale ad hoc ont été contrôlées sans essai sur un Mac. Elle ne dispose ni de signature Developer ID ni de notarisation. Le système peut bloquer son lancement.

## Choisir un canal sous Windows

Dans l’application installée ou extraite dans un dossier accessible en écriture, ouvrez **Paramètres → Mises à jour**. Gardez les exécutables `argos-design.exe` et `argos.exe` ensemble avec leurs noms d’origine.

| Canal | Versions acceptées |
| --- | --- |
| Stable | Versions finales plus récentes. |
| Bêta | Versions finales et préversions `beta.N` plus récentes. La version admissible la plus élevée est retenue. |

Le changement de canal annule une installation préparée pour le canal précédent. Revenir à Stable ne réinstalle pas automatiquement une version plus ancienne. Une installation Bêta attendra la prochaine stable supérieure. Si aucune préversion n’est publiée, le canal Bêta peut indiquer la même version que Stable.

Les mises à jour automatiques sont activées par défaut. L’application consulte GitHub Releases au démarrage si le dernier contrôle remonte à au moins six heures, puis vérifie périodiquement si ce délai est écoulé. Elle télécharge la prochaine version en arrière-plan. Vous pouvez aussi appuyer sur **Vérifier**, puis sur **Télécharger**, ou annuler une installation préparée.

Lorsque la version est prête, enregistrez vos modifications puis fermez Argos et les autres instances utilisant ses exécutables. Un assistant local contrôle le téléchargement et remplace les deux exécutables. Les documents, les exemples, les plugins utilisateur et les paramètres restent en place. Rouvrez l’application et contrôlez le numéro de version.

## Vérifier le premier téléchargement de la version stable 0.5.0

Téléchargez uniquement les archives de [ce dépôt](https://github.com/azksama/argos-design/releases). La version 0.5.0 utilise un manifeste signé Ed25519. Les exécutables ne portent pas de signature Authenticode Windows. Vérifiez le ZIP avant d’en exécuter le contenu.

Dans le dossier de téléchargement, comparez l’empreinte à celle des [notes de version](../versions/0.5.0.md) avec PowerShell.

```powershell
Get-FileHash -Algorithm SHA256 .\Argos-Design-0.5.0-Windows-x64.zip
```

Le fichier [SHA256SUMS.txt](https://github.com/azksama/argos-design/releases/download/v0.5.0/SHA256SUMS.txt) recense les quatre paquets et les deux fichiers de vérification Windows. Sous Linux, utilisez `sha256sum` sur le fichier téléchargé. Sur macOS, utilisez `shasum -a 256`. Comparez le résultat à la ligne du même nom dans les [notes de version](../versions/0.5.0.md). Une empreinte publiée à côté d’un fichier permet de détecter une copie altérée. La signature Ed25519 couvre uniquement le manifeste du ZIP Windows.

### Manifeste Windows

Enregistrer le ZIP dans un nouveau dossier permet de le vérifier avant toute extraction. Pour une vérification indépendante avec Node.js, placez le ZIP, `argos-update-windows-x64.json` et `argos-update-windows-x64.json.sig` dans le même dossier. L’exemple ci-dessous utilise la [clé publique de distribution](update-ed25519.pub) au format brut de 32 octets encodé en base64. Vérifiez cette clé par un canal de confiance avant le premier usage. Conservez les octets du manifeste sans les reformater.

```powershell
@'
const fs = require("node:fs")
const { createHash, createPublicKey, verify } = require("node:crypto")
const b64 = "Fu3w0Xhe9b0wWHJM8CTGsFn5PysVDtzHOgJVvrRwFfo="
const publicKey = createPublicKey({
  format: "der", type: "spki",
  key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(b64, "base64")])
})
const name = "argos-update-windows-x64.json"
const raw = fs.readFileSync(name)
const sig = Buffer.from(fs.readFileSync(name + ".sig", "utf8").trim(), "base64")
if (!verify(null, raw, publicKey, sig)) throw Error("Signature invalide")
const m = JSON.parse(raw)
if (m.repository !== "azksama/argos-design" || m.target !== "windows-x86_64" ||
    m.version !== "0.5.0" || m.channel !== "stable" ||
    m.name !== "Argos-Design-0.5.0-Windows-x64.zip") throw Error("Version inattendue")
const zip = fs.readFileSync(m.name)
if (zip.length !== m.bytes || createHash("sha256").update(zip).digest("hex") !== m.sha256)
  throw Error("Archive incomplete ou modifiee")
console.log("OK", m.version, m.sha256)
'@ | node -
```

## Vérifier les mises à jour avec le CLI Windows

```powershell
.\argos.exe update status
.\argos.exe update check --channel stable
.\argos.exe update check --channel beta
.\argos.exe update verify --channel stable
.\argos.exe update verify --channel beta
```

`check` interroge GitHub. `verify` télécharge et vérifie la dernière archive du canal, même si elle correspond à la version installée. Ces deux opérations ne lancent aucune installation. `stage --channel beta` sélectionne ce canal et prépare sa mise à jour si une version plus récente existe. `cancel` annule une mise à jour préparée. `apply` démarre un assistant et rend la main. Après sa fermeture, relancez `update status` et `version` pour contrôler le résultat.

## En cas de problème

- **Pas de réseau ou limite de requêtes.** Les fonctions locales restent utilisables. Réessayez plus tard, sans multiplier les vérifications.
- **Signature ou empreinte incorrecte.** N’exécutez pas le téléchargement. Annulez-le et récupérez les fichiers de la version officielle.
- **Fichier occupé.** Enregistrez le travail, fermez les autres fenêtres et les clients MCP qui utilisent les mêmes exécutables. Relancez la vérification.
- **Dossier non modifiable.** Extrayez une archive vérifiée vers un nouveau dossier de votre compte. Ouvrez vos projets depuis leur emplacement existant. Les préférences du canal sont associées au dossier de l’installation.

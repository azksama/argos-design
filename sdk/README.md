# Créer une extension pour Argos Design

**API 1 · à partir de la version 0.4.0** · [English](README.en.md) · [Types de l’API](argos.d.ts) · [Schéma du manifeste](plugin.schema.json)

Un plugin peut produire des calques, lire une sélection, construire un nuancier, afficher un panneau, importer des données, manipuler du son ou de la vidéo, exporter des fichiers et fournir des guides aux agents. Le cœur accepte un script QuickJS synchrone, un paquet de guides Markdown ou un processus externe. Les processus externes permettent d’utiliser d’autres langages, modèles locaux, outils multimédias ou services.

## Premier essai

Décompressez l’archive Windows. Dans le dossier qui contient `argos.exe`, ouvrez PowerShell. Utilisez des noms de sortie libres.

```powershell
.\argos.exe plugin new .\mon-plugin
.\argos.exe plugin check .\mon-plugin
.\argos.exe plugin pack .\mon-plugin --out .\note.argosplugin
.\argos.exe plugin install .\note.argosplugin
.\argos.exe plugin run studio.mon-plugin note --out .\essai.ads
.\argos-design.exe .\essai.ads
```

Le premier fichier est un modèle. Changez l’identifiant, le nom et la version de `plugin.json` avant de distribuer votre travail. Pendant le développement, `plugin install .\mon-plugin --replace` recharge le dossier. Pour retirer l’exemple, utilisez `plugin remove studio.mon-plugin`.

Dans l’éditeur, ouvrez **Paramètres → Plugins** ou déposez un fichier `.argosplugin` sur la fenêtre. Lisez le manifeste, vérifiez l’empreinte auprès de l’auteur et validez les permissions. Lancez une commande avec **Ctrl + K**. Les modifications du document apparaissent en proposition avec comparaison avant/après, validation, refus et annulation. Une sortie de fichier passe par un dialogue dédié. Le stockage privé d’un plugin peut être écrit dès la fin de la commande.

### Manifeste minimal

```json
{
  "schema": "argos.plugin/1",
  "id": "atelier.cartouche",
  "name": "Cartouche",
  "author": "Atelier",
  "version": "1.0.0",
  "minArgos": "0.4.0",
  "runtime": "quickjs",
  "main": "index.js",
  "permissions": ["document.write"],
  "commands": [{
    "id": "inserer",
    "type": "tool",
    "title": "Insérer un cartouche",
    "fields": [
      {"id":"titre","type":"text","label":"Texte","default":"Entrée libre","required":true},
      {"id":"teinte","type":"color","label":"Fond","default":"#B4EBD1"}
    ]
  }]
}
```

Dans `index.js`, `argos` est fourni par Argos Design. Le moteur lit la réponse à la fin de l’exécution. Les opérations sont ordonnées et lues comme un seul lot. Les requêtes sur le document pendant cette exécution utilisent l’état initial.

```js
argos.insert({
  type: "frame", name: "Cartouche", ...argos.origin,
  width: 320, height: 96, layout: "none", fill: argos.values.teinte,
  children: [{
    type: "text", name: "Libellé", x: 24, y: 30,
    content: argos.values.titre, fontSize: 24, fill: "#142A24"
  }]
})
argos.report("Cartouche prêt à relire.")
```

## Choisir les permissions

| Permission | Portée dans QuickJS |
| --- | --- |
| `document.read` | Document normalisé, sélection et dimensions calculées sur la page active. |
| `document.write` | Proposition de modification. Sans lecture, seules des insertions sur la page courante sont possibles. |
| `media.read` | Données des médias sélectionnés, avec `document.read`. |
| `media.write` | Insertion de fichiers validés via `mediaLayer`, avec `document.write`. |
| `file.open` | Champ `file` pour un fichier choisi par l’utilisateur, ou `--field nom=chemin` en CLI. |
| `file.save` | Une proposition de sortie par commande. En CLI, écrire avec `--export`. |
| `storage` | État JSON local du plugin, effacé à sa suppression. |
| `native` | Exécution hors de QuickJS avec les droits du compte. Réservée aux moteurs externes. |

Les fichiers d’un projet ne déclenchent pas une extension. Le code QuickJS travaille en mémoire, sans API Node.js, DOM, réseau ni système de fichiers. N’inscrivez aucun secret dans le paquet, les guides ou l’état du plugin. Les processus externes peuvent accéder aux fichiers et à Internet au-delà des données transmises par l’éditeur. Leur installation et chaque exécution exigent un accord explicite. Installez uniquement des programmes que vous avez vérifiés.

## Contrat API

- `runtime` accepte `quickjs`, `node`, `python`, `executable` ou `skill`. Les noms de fichiers du paquet utilisent des chemins relatifs avec `/`, sans segment masqué ni lien. Déclarez le point d’entrée dans `main`, les autres fichiers dans `resources` et les guides Markdown dans `skills`. Chaque fichier apparaît une seule fois.
- Identifiants en minuscules ASCII de 1 à 94 caractères, commençant par une lettre. Chiffres, `-`, `_` et `.` sont autorisés. Versions au format SemVer. Le schéma JSON complète l’autocomplétion et `plugin check` vérifie aussi les fichiers et les valeurs.
- Chaque commande expose un `id`, un `title` et un `type` parmi `command`, `tool`, `analysis`, `generator`, `panel`, `import` et `export`. Ajoutez `selection: true` pour exiger une sélection, `description` et `submit` pour préciser l’action. Les champs sont de type `text`, `textarea`, `number`, `select`, `boolean`, `color` ou `file`. Les couleurs ont six chiffres hexadécimaux. Les nombres admettent `min` et `max`. Pour `select`, fournissez `options`.
- `argos.page` contient l’identifiant de la page, `origin` le point d’insertion conseillé, `values` les réponses et `command` l’action choisie. `selected()`, `layers()` et `get(id)` lisent les calques. `bounds[id]` fournit `x`, `y`, `width`, `height` et `rotation`. La position d’un enfant est relative à son parent.
- Écriture avec `insert`, `update`, `copy`, `move`, `replace`, `remove` et `variables`. Utilisez `mediaLayer(fichier, position, parent)` pour importer un média. `media[id]` fournit les fichiers sélectionnés. `bytes` et `encode` convertissent entre base64 et octets. `save({name,text})` ou `save({name,base64})` propose un export. `remember(objet)` remplace `storage`.
- `report(texte)` et `panel(blocs)` exposent un résultat dans le thème de l’application. Les blocs `heading`, `text`, `code`, `stat`, `colors` et `action` sont décrits dans [argos.d.ts](argos.d.ts). Une action ouvre une autre commande du plugin. Aucun script HTML n’est interprété.
- Pour fournir uniquement des guides, déclarez `runtime` égal à `skill` et une liste `skills` sans commande, permission ni point d’entrée. Un simple `.md` peut également être installé. Les guides sont référencés sous `plugins/<id>/<fichier>` et peuvent être désactivés.

### Programmes externes

Choisissez `node` (Node.js), `python` (Python 3 en mode isolé) ou `executable` (binaire Windows). L’interpréteur doit être disponible sur le PC. Le processus démarre dans un dossier temporaire avec les fichiers déclarés. Il reçoit sur stdin un objet JSON UTF-8 conforme à `Argos.Request`. Il écrit un seul objet `Argos.Response` sur stdout et quitte avec le code 0. Réservez stderr aux diagnostics. Aucun shell n’est nécessaire.

```json
{"operations":[{"op":"insert","node":{"type":"rectangle","width":120,"height":60,"fill":"#FD8639"}}],"panel":[{"type":"stat","label":"Éléments","value":1}]}
```

Depuis le terminal, l’installation et la commande d’un programme externe nécessitent chacune `--allow-native`. Un test reproductible se fait sur une copie avec `--in` et un nouveau `--out`. Utilisez `--select identifiant` plusieurs fois pour les sélections et `--values -` pour fournir le JSON par stdin.

### Limites de l’API 1

Le paquet contient au maximum 256 fichiers déclarés et 48 Mio décodés. Les scripts QuickJS et les guides font au plus 1 Mio chacun. Une commande accepte 32 champs et un lot de 2 000 opérations. Le moteur QuickJS dispose de 192 Mio et de 8 s. La durée du processus externe est limitée à 60 s. Une entrée de formulaire fichier fait au plus 12 Mio. Les médias sélectionnés sont limités à 50 calques et 12 Mio cumulés. La réponse complète et la requête sont limitées chacune à 48 Mio. Un export fait au plus 32 Mio. Le rapport et le stockage font chacun au plus 1 Mio.

## Exemples réutilisables

Les exemples se trouvent dans [ce guide](examples.md) et dans le gestionnaire de plugins de l’application.

- [Nuancier](examples.md#nuancier) analyse des teintes, crée des variables et exporte du CSS.
- [Sous-titres](examples.md#sous-titres) crée des planches éditables depuis un SRT ou WebVTT.
- [Atelier multimédia](examples.md#atelier-multimédia) importe un média, extrait les octets et trace une forme d’onde WAV PCM.
- [Mesures](examples.md#mesures) calcule des surfaces et propose un JSON avec Node.js. Le programme s’exécute hors de QuickJS.

Le format `.argosplugin` regroupe le manifeste et les fichiers déclarés dans une enveloppe JSON `argos.package/1` avec des valeurs base64. Distribuez le fichier créé par `plugin pack` avec son empreinte SHA-256, ses prérequis, sa licence et une explication des permissions. L’empreinte seule ne prouve pas l’identité de l’auteur.

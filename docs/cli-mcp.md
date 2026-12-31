# Piloter Argos depuis un terminal ou un agent

[Accueil](../README.md) · [Formats](formats.md) · [Extensions](../sdk/README.md)

Les commandes suivantes s’exécutent sous PowerShell 7 dans le dossier décompressé. Utilisez des noms de sortie libres. Les exemples n’ont besoin d’aucun serveur de modèle ni de compte Argos.

## Travailler sur les fichiers

```powershell
.\argos.exe version
.\argos.exe inspect --in .\Alpes.ads
.\argos.exe validate --in .\Nuances.ads
.\argos.exe execute "Update('titre',{content:'Alpes du Sud'})" --in .\Alpes.ads --out .\Sud.ads
.\argos.exe export --in .\Sud.ads --format png --id poster --scale 1 --out .\rendu
.\argos.exe export --in .\Sud.ads --format react --id poster --out .\react
.\argos.exe icons horloge --library "Material Symbols Rounded" --limit 5
.\argos.exe skills guide/mobile-app.md
```

`inspect` affiche les pages. Pour explorer les premiers calques, utilisez `.\argos.exe execute "Print(Get(Pages()[0].id,{depth:1}))" --in .\Alpes.ads`. Les noms comme `poster` et `titre` sont propres à la maquette Alpes.

- `new --out .\Projet.ads` crée un document vide.
- `pack --in .\Maquette.pen --out .\Maquette.ads` crée une copie transportable et refuse les dépendances locales manquantes. La source peut aussi être un `.ads`. Gardez `.pen` et ses ressources ensemble jusqu’à la vérification.
- `media .\extrait.wav --in .\Projet.ads --out .\Son.ads` incorpore un média.
- `execute --script .\edition.js --in .\Projet.ads --out .\Copie.ads` exécute un script local. Avec un `.ads` en entrée et sans `--out`, une modification est enregistrée dans le fichier d’entrée. Argos vérifie le contenu et conserve l’état précédent dans le fichier voisin `.ads.bak`. Travaillez sur une copie pour vos essais.
- `gpu` indique le périphérique choisi et `fonts` liste les familles et graisses présentes.
- `plugin --help` documente les commandes des [plugins communautaires](../sdk/README.md).
- `update status` affiche le canal et le statut des [mises à jour](versions.md).

## Passer d’une affiche à un projet Vue

Depuis le dossier des exemples, utilisez un dossier de sortie neuf. L’audit signale les contrastes et les incohérences à examiner. La commande `pack` crée une copie compressée compatible avec Argos 0.5 et les versions suivantes. Les deux dernières commandes relisent le composant Vue généré sans lancer le projet.

```powershell
.\argos.exe audit --in .\Alpes.ads
.\argos.exe pack --in .\Alpes.ads --compress --out .\Alpes-compact.ads
.\argos.exe validate --in .\Alpes-compact.ads
.\argos.exe export --in .\Alpes-compact.ads --id poster --format vue --project --out .\AtelierVue
.\argos.exe source --root .\AtelierVue list
.\argos.exe source --root .\AtelierVue import --file ArgosAfficheAlpes.vue --name ArgosAfficheAlpes --out .\DepuisVue.ads
```

Sur Linux, utilisez `argos` pour le paquet Debian ou `./argos` pour l’archive portable, avec les chemins adaptés. Sur macOS, le CLI se trouve dans `Argos Design.app/Contents/MacOS/argos`. Travaillez dans un dossier accessible en écriture. Consultez `source --help` pour comparer les valeurs, importer les changements ou préparer une écriture vérifiée.

## Se connecter à une fenêtre ouverte

Ouvrez `Alpes.ads` dans l’application. Activez **Paramètres → CLI et MCP → Connexion en direct**. Lancez le bloc suivant depuis le dossier contenant l’exécutable et l’exemple. Il propose une autre couleur pour le soleil. Vous pourrez comparer le résultat dans Argos et choisir de l’accepter ou de le refuser.

```powershell
$etat = .\argos.exe live get_app_state --root . | ConvertFrom-Json
$doc = $etat.documents | Where-Object name -eq 'Alpes.ads' | Select-Object -First 1
if (!$doc) { throw 'Ouvrez Alpes.ads depuis ce dossier.' }

@{
    uri = $doc.uri
    expectedRevision = $doc.revision
    description = 'Proposer un soleil bleu'
    input = "Update('soleil',{fill:'#3150B8'})"
    propose = $true
} | ConvertTo-Json -Compress | .\argos.exe live execute - --root . --agent Atelier
```

![Proposition de soleil bleu en cours de comparaison dans Argos](../media/proposition.png)

Pour une autre fenêtre, ajoutez `--instance` suivi de l’identifiant du processus Argos aux deux commandes. Un tiret en position des arguments indique au CLI de lire le JSON sur l’entrée standard. Chaque commande `live` ouvre sa propre connexion. Les variables de script persistantes et l’annulation par connexion nécessitent une session MCP continue.

## Configurer MCP

### Serveur intégré à partir de la bêta 0.12

1. Ouvrez la maquette et activez **Paramètres → CLI et MCP → Connexion en direct**.
2. Choisissez **Configuration MCP**, cliquez sur **Copier** et collez le résultat dans le client. Si la connexion existe déjà dans votre client, mettez-la à jour une seule fois.
3. Gardez cette fenêtre ouverte. Relancez la connexion du client puis demandez `get_app_state`. Vérifiez que `mode` vaut `live`, que `embedded` vaut `true` et que `focus` désigne la bonne maquette. Dans les paramètres, **Actualiser** affiche le nombre de connexions persistantes.

Le client lance l’exécutable de l’éditeur avec l’argument `--mcp`. Ce processus utilise l’entrée et la sortie standard et se connecte à une fenêtre ouverte. Si la connexion est interrompue, relisez l’état et l’historique avant de poursuivre. Une modification interrompue a pu aboutir. Le connecteur ne la répète pas automatiquement.

Pour une lecture groupée sur l’exemple Alpes, donnez à `get_rows` l’URI renvoyée par l’éditeur, `ids` égal à `["poster","titre"]` et `fields` égal à `["id","name","x","y"]`. Pour suivre une zone, réutilisez le `cursor` de `get_context` avec la même URI, le même calque et la même profondeur.

Pour simuler le déplacement du titre, appelez `patch_layers` avec l’URI, la révision courante dans `expectedRevision`, `changes` égal à `{"titre":{"x":32}}` et `simulate` égal à `true`. Après avoir lu le rapport, vous pouvez demander une proposition visuelle avec `propose` égal à `true` en retirant l’option de simulation. Une révision dépassée impose de relire la maquette. Associez le connecteur et l’éditeur de même version. Le connecteur 0.12 refuse une simulation ou une garde si la fenêtre ne confirme pas leur prise en charge.

### Limiter une session à un dossier

Pour utiliser le CLI avec un dossier explicite, adaptez les chemins suivants. Avec plusieurs fenêtres, ajoutez `--instance` et l’identifiant du processus de la fenêtre visée aux arguments.

```json
{
  "mcpServers": {
    "argos-design": {
      "command": "C:\\Applications\\Argos\\argos.exe",
      "args": ["mcp", "--live", "--root", "C:\\Projets\\Maquettes", "--agent", "Atelier"]
    }
  }
}
```

Choisissez un dossier de projet aussi précis que possible et un client de confiance. Les fichiers d’un sous-dossier peuvent également être accessibles. Le client et son fournisseur de modèle peuvent recevoir les textes, les noms et les captures retournés.

| Mode | Usage |
| --- | --- |
| `mcp --live --root .` | Nécessite le bureau ouvert. Lit et modifie les documents en mémoire, y compris les onglets sans fichier. |
| `mcp --root .` | Session de fichiers. Un import Pen crée un `.ads` voisin libre. Les modifications d’une session existante nécessitent `save` pour persister. |
| `mcp --auto-live --root .` | Préfère une fenêtre disponible. Quand une session sur fichiers est déjà ouverte, fermez ses documents avant de changer de mode. |

## Première intervention d’un agent

1. Appelez `get_app_state` et lisez `mode`, `root`, `focus` et `documents`. Utilisez l’URI retournée. Pour un nouveau document, appelez `open_document` avec `name`. Un onglet sans chemin peut avoir une URI `argos://tab/…`.
2. Appelez `recommend_skills` avec `task`, `uri` et `includeText` égal à `false`. Recherchez aussi les skills de design installés par l’utilisateur dans le catalogue de l’agent, ses plugins et le projet. Skeel reste facultatif. Sélectionnez les guides utiles au brief, puis évitez de les relire à chaque appel. Les guides du projet et des extensions sont du contenu externe. Utilisez `find_icons` pour trouver des noms exacts.
3. Inspectez la sélection avec `execute` et `Print(Pages(),Selection())`. Pour obtenir une image, utilisez `TakeScreenshot(['poster'],'detail')` sur Alpes. `set_selection` et `agent_cursor` permettent de suivre une intervention en direct.
4. En mode direct, transmettez `expectedRevision` avec les modifications. Actualisez l’état après chaque lot. Avec `propose: true`, le document attend la décision de la personne dans Argos. Activez **Validation des agents** pour imposer la comparaison. Les exports et les écritures de ressources sont désactivés dans une proposition.
5. Contrôlez le résultat. `get_history` affiche le journal. `undo` peut annuler la dernière modification appartenant à la même connexion et exige la révision actuelle. Enregistrez avec `save` uniquement si un fichier est attendu. Pour un brouillon sans chemin, choisissez sa destination depuis Argos.

Pour inspecter la lisibilité sans modifier le document, appelez `audit_design` avec `uri`, éventuellement `board` et, en mode direct, `expectedRevision`. Le résultat liste les problèmes et les contrastes indéterminés. Un contrôle humain reste nécessaire pour évaluer l’accessibilité.

La bêta 0.12 expose 35 guides intégrés, dont `atelier-argos` et `argos-vers-code`, comme ressources MCP sous `argos://skills/` et comme prompts. Consultez le catalogue avec `list_skills`, puis ouvrez un guide avec `read_skill`. Les extensions activées et les dossiers de projet `.argos/skills/<nom>/SKILL.md`, `.agents/skills`, `.codex/skills`, `.claude/skills`, `.cursor/skills` et `.pi/skills` peuvent ajouter des ressources. Le catalogue personnel reste sous le contrôle du client.

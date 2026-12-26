# Données locales et services facultatifs

[Accueil](../README.md) · [Connexion aux agents](cli-mcp.md) · [Permissions des plugins](../sdk/README.md)

## Où sont mes données ?

Le fichier `.ads` se trouve à l’emplacement que vous choisissez. Il peut contenir des médias, des calques masqués, des textes, des ressources incorporées et des scripts. Relisez une copie avant de la partager. L’état précédent d’un document enregistré peut se trouver dans un fichier voisin `.ads.bak`.

Sous Windows, le dossier de données du moteur est par défaut `%LOCALAPPDATA%\fr.pulsar.argosdesign\studio`. Il peut contenir les chemins des fichiers récents, des miniatures, des copies de récupération, des versions, des ressources, des bibliothèques, les profils d’images, les extensions installées et les archives préparées pour les mises à jour. La vue WebView2 conserve aussi des préférences locales telles que le thème et les raccourcis.

Sur Linux, les données du moteur se trouvent par défaut sous `$XDG_DATA_HOME/fr.pulsar.argosdesign/studio` ou `~/.local/share/fr.pulsar.argosdesign/studio`. Sur macOS, le chemin par défaut est `~/Library/Application Support/fr.pulsar.argosdesign/studio`. La variable `ARGOS_DATA_DIR` permet d’isoler les données du moteur pour un essai.

Les 24 derniers points de sauvegarde automatiques sont conservés par document. Les versions nommées sont distinctes de cette limite. Une sauvegarde de projet doit inclure son `.ads` vérifié et les dépendances qui ne sont pas incorporées. Fermez l’application et sauvegardez les données nécessaires avant tout nettoyage manuel de son profil.

## Quand des données quittent-elles mon appareil ?

| Fonction | Destination et contenu |
| --- | --- |
| Édition et rendu local | Le moteur traite les documents et ressources sur le poste. Aucun compte Argos n’est nécessaire. |
| Vérification des versions sur Windows x64 | GitHub reçoit les requêtes de contrôle et de téléchargement, avec la version de l’application dans l’agent utilisateur. Cette fonction est désactivable dans **Mises à jour**. |
| Import d’un site | L’adresse publique et les ressources prises en charge sont demandées aux serveurs concernés. |
| Génération d’images | Une demande explicite est envoyée au fournisseur que vous configurez. Les profils enregistrent un nom de variable d’environnement pour la clé. Le fournisseur peut facturer la demande. |
| Agents MCP | Le lien local utilise le compte utilisateur et l’adresse de bouclage. Un client autorisé peut demander du contenu du projet et le transmettre à son propre modèle. Fermez les documents sensibles et limitez `--root` au travail nécessaire. |
| Assistant | Les règles intégrées fonctionnent sur le poste. Une demande adressée à Codex, Claude Code, OpenCode ou à un serveur configuré peut transmettre les instructions, les préférences et le contexte de la maquette à ce fournisseur. Vérifiez le modèle, ses réglages et son tarif. |
| Prototype partagé | Le QR code contient une adresse HTTP temporaire accessible sur le réseau local. Les personnes disposant du lien peuvent consulter les écrans reliés. Utilisez un réseau de confiance et des données fictives. Arrêtez le partage après le test. Il expire au bout de 15 minutes. |
| Données de prototype | Une requête GET vers une API communique l’adresse et ses paramètres au service choisi. Évitez les clés dans les URL. |
| Plugins | QuickJS expose les données accordées par les permissions. Un processus natif explicitement approuvé peut également accéder aux fichiers et au réseau avec les droits de votre compte. |

Le mode **Validation des agents** permet d’examiner les modifications proposées. Il ne rend pas les données lues invisibles au client. Pour arrêter le partage du bureau, désactivez **Connexion en direct** dans **Paramètres → CLI et MCP** et fermez les clients externes concernés.

## Signaler un problème

Pour un problème ordinaire, [ouvrez un ticket](https://github.com/azksama/argos-design/issues/new). Indiquez la version, le canal, le système d’exploitation et sa version, la suite d’actions, le résultat attendu et le résultat observé. Si le rendu est concerné, précisez le format d’entrée, les polices et la carte graphique. Utilisez un document de démonstration ou un exemple minimal que vous pouvez partager.

Gardez confidentiels les projets clients, les clés, les identifiants de session et le contenu du dossier de profil. Pour un problème de sécurité, privilégiez un canal privé et évitez les détails sensibles dans un ticket public.

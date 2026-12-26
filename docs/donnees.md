# Données locales et services facultatifs

[Accueil](../README.md) · [Connexion aux agents](cli-mcp.md) · [Permissions des plugins](../sdk/README.md)

## Où sont mes données ?

Le fichier `.ads` se trouve à l’emplacement que vous choisissez. Il peut contenir des médias, des calques masqués, des textes, des ressources incorporées et des scripts. Relisez une copie avant de la partager. L’état précédent d’un document enregistré peut se trouver dans un fichier voisin `.ads.bak`.

Sous Windows, le dossier de données du moteur est par défaut `%LOCALAPPDATA%\fr.pulsar.argosdesign\studio`. Il peut contenir les chemins des fichiers récents, des miniatures, des copies de récupération, des versions, des ressources, des bibliothèques, les profils d’images, les extensions installées et les archives préparées pour les mises à jour. La vue WebView2 conserve aussi des préférences locales telles que le thème et les raccourcis.

Les 24 derniers points de sauvegarde automatiques sont conservés par document. Les versions nommées sont distinctes de cette limite. Une sauvegarde de projet doit inclure son `.ads` vérifié et les dépendances qui ne sont pas incorporées. Fermez l’application et sauvegardez les données nécessaires avant tout nettoyage manuel de son profil.

## Quand des données quittent-elles le PC ?

| Fonction | Destination et contenu |
| --- | --- |
| Édition et rendu local | Le moteur traite les documents et ressources sur le poste. Aucun compte Argos n’est nécessaire. |
| Vérification des versions | GitHub reçoit les requêtes de contrôle et de téléchargement, avec la version de l’application dans l’agent utilisateur. Cette fonction est désactivable dans **Mises à jour**. |
| Import d’un site | L’adresse publique et les ressources prises en charge sont demandées aux serveurs concernés. |
| Génération d’images | Une demande explicite est envoyée au fournisseur que vous configurez. Les profils enregistrent un nom de variable d’environnement pour la clé. Le fournisseur peut facturer la demande. |
| Agents MCP | Le lien local utilise le compte Windows et l’adresse de bouclage. Un client autorisé peut demander du contenu du projet et le transmettre à son propre modèle. Fermez les documents sensibles et limitez `--root` au travail nécessaire. |
| Plugins | QuickJS expose les données accordées par les permissions. Un processus natif explicitement approuvé peut également accéder aux fichiers et au réseau avec les droits de votre compte. |

Le mode **Validation des agents** permet d’examiner les modifications proposées. Il ne rend pas les données lues invisibles au client. Pour arrêter le partage du bureau, désactivez **Connexion en direct** dans **Paramètres → CLI et MCP** et fermez les clients externes concernés.

## Signaler un problème

Pour un problème ordinaire, [ouvrez un ticket](https://github.com/azksama/argos-design/issues/new). Indiquez la version, le canal, la version de Windows, la suite d’actions, le résultat attendu et le résultat observé. Si le rendu est concerné, précisez le format d’entrée, les polices et la carte graphique. Utilisez un document de démonstration ou un exemple minimal que vous pouvez partager.

Gardez confidentiels les projets clients, les clés, les identifiants de session et le contenu du dossier de profil. Pour un problème de sécurité, privilégiez un canal privé et évitez les détails sensibles dans un ticket public.

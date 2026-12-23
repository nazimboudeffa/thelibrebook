# Déployer The Libre Book sur Dokploy (Docker Compose)

Montage : l'application Next.js et MongoDB dans un seul service
**Docker Compose** Dokploy (choisir « Docker Compose », pas « Stack » :
Stack ne gère pas `build`). Même principe que cloudiste-static.
Le bot (ménage de minuit UTC) viendra plus tard comme troisième service.

| Fichier | Rôle |
| --- | --- |
| `Dockerfile` | image de l'application Next.js (port 3000) |
| `docker-compose.yml` | services `app` + `mongo`, volume `mongo-data` |
| `.dockerignore` | évite d'envoyer `node_modules`, `.next` et `.env` dans le build |

La base démarre **vide** : aucun compte, aucun message. Les données de
l'ancien déploiement ne sont pas migrées. Le volume `mongo-data` garde
les données entre les redéploiements.

## 1. Créer le service dans Dokploy

1. Nouveau projet Dokploy, puis **Nouveau service** → **Docker Compose**.
2. Connecter le dépôt `nazimboudeffa/thelibrebook`, branche `main`.
3. Laisser le chemin du compose à `docker-compose.yml`.
4. Onglet **Environment** : ajouter les variables (jamais dans le dépôt) :
   ```text
   AUTH_SECRET=<openssl rand -base64 32>
   AUTH_URL=https://thelibrebook.com
   EMAIL_SERVER=<smtp://utilisateur:motdepasse@serveur:587>
   EMAIL_FROM=Thelibrebook <no-reply@thelibrebook.com>
   EMAIL_MAX_AGE=600
   DOMAIN=thelibrebook.com
   APP_NAME=thelibrebook
   DB_NAME=thelibrebook
   PLAUSIBLE_LINK=https://plausible.io/js/script.js
   ```
   `DOMAIN`, `APP_NAME` et `DB_NAME` rendent le compose générique :
   pour un autre site, changer ces trois variables suffit, le routage,
   le certificat et la redirection www suivent. Sans elles, les valeurs
   par défaut sont celles de The Libre Book.
   `PLAUSIBLE_LINK` est optionnel : URL du script Plausible (cloud ou instance
   auto-hébergée, par exemple `https://stats.mondomaine.fr` ; les options comme
   `?outbound-links` sont conservées). Sans elle, aucun script n'est injecté.
   Le `data-domain` reprend `DOMAIN` ci-dessus (le même que celui des labels
   Traefik), donc changer `DOMAIN` suffit aussi pour le suivi. La variable est
   lue à l'exécution par Next.js : la changer dans Dokploy ne nécessite pas de
   reconstruire l'image.
   `MONGODB_URI` et `MONGODB_DB` sont déjà dans le compose : l'application
   parle au service `mongo` du même compose, MongoDB n'est pas exposé dehors.
5. **Deploy**. Le bouton **Preview Compose** montre le fichier final
   généré par Dokploy (labels Traefik, réseau, volumes).
6. Tester sur l'URL générée par Dokploy : page d'accueil, connexion par
   lien magique, création du premier compte.
7. Domaines : ils sont déclarés dans le compose par les labels Traefik
   (`thelibrebook.com` et `www.thelibrebook.com`, avec redirection
   permanente de www vers le domaine de base). Ne pas ajouter ces
   domaines dans l'onglet **Domains** de Dokploy, sinon les routeurs
   se contredisent. Le DNS des deux noms doit pointer vers le serveur.
   Basculer le DNS seulement quand le test est bon, puis supprimer
   l'ancien déploiement.

## 2. Vérifier

```bash
docker compose ps
curl -I https://thelibrebook.com
```

Les deux services doivent être `Up`, et le site répondre en 200.

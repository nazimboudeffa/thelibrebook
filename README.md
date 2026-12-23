# Thelibrebook

Je sais que beaucoup sont nostalgique des anciens fonctionnement des réseaux sociaux

Migration progressive du clone pédagogique **thefaceebook-2005** (PHP) disponible sur mon GitHub vers **Next.js 15 + MongoDB**.
L'interface conserve volontairement les tableaux, le CSS et les images d'origine pour les nostalgiques.

> Le clone d'origine n'était pas le vrai code de 2005 : c'était du HTML statique avec des
> `include()`, trois profils codés en dur et un login `demo/demo`. La migration est donc une
> réécriture fidèle au rendu, pas un portage de logique métier. Les sources PHP ont été retirées
> après extraction de leurs textes et de leurs images.

## Étapes

1. ✅ **Réplique visuelle** : layout, en-têtes, panneaux, pied de page et pages textuelles convertis
   en composants React. Les textes longs (about, faq, terms, policy…) sont conservés tels quels dans
   `lib/legacy-content.ts`.
2. ✅ **Application fonctionnelle** : MongoDB, connexion par lien magique, profils, recherche et
   mur public reprenant la logique de **Social140**.

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigner AUTH_SECRET, EMAIL_SERVER, etc.
npm run dev
```

Ouvrir <http://localhost:3000>.

### MongoDB

Un MongoDB local est attendu par défaut sur `mongodb://127.0.0.1:27017/thelibrebook`.
Pour importer les trois profils de 2005 et deux messages de démonstration :

```bash
npm run seed
```

Si MongoDB n'est pas démarré, les pages affichent un message explicite et retombent sur les
données figées de 2005 : le site reste visitable.

### Connexion

Auth.js v5 (next-auth beta) + `@auth/mongodb-adapter`, session en base, provider **Nodemailer** :
l'utilisateur reçoit un lien magique valable 10 minutes (`EMAIL_MAX_AGE`). Configurer `EMAIL_SERVER`
et `EMAIL_FROM` dans `.env.local`. La connexion se fait sur `/login`, sans page d'inscription :
Auth.js crée automatiquement le compte lors de la première connexion avec une adresse vérifiée.
Les comptes seedés sont `dupont@example.com`,
`durand@example.com` et `mark.zuckerberg@facebook.com` — **aucun mot de passe** n'est stocké.

### Statistiques (Plausible, optionnel)

Définir `PLAUSIBLE_LINK` dans l'environnement (en local dans `.env.local`, ou dans
Dokploy via l'onglet **Environment**) avec l'URL du script Plausible, par exemple
`https://plausible.io/js/script.js`. Le script est injecté au rendu serveur,
avec `data-domain` issu de `DOMAIN` (ou de `AUTH_URL` en local), sans rien
coder en dur. Sans `PLAUSIBLE_LINK`, aucun script de suivi n'est chargé.

## Logique des messages (identique à Social140)

Le mur `/messages` applique exactement les règles de Social140 :

| Règle | Valeur |
|---|---|
| Longueur max | 140 **graphèmes** (`Intl.Segmenter`), espaces normalisés, texte seul |
| Quota | 1 message (post **ou** commentaire) par jour, heure UTC |
| Quota total | 140 messages par utilisateur, posts + commentaires confondus |
| Rétention | fenêtre de 28 jours, 140 messages par utilisateur actif, plus anciens supprimés en cascade |
| Écritures | Server Actions + `useTransition` + `revalidatePath` (pas d'API REST) |
| Likes | collection `likes`, index unique `{postId, userId}` |
| Modération | un compte présent dans `blockedUsers` ne peut plus publier |

Collections : `users`, `posts`, `comments`, `likes`, `dailyMessages`, `blockedUsers`, plus les
collections Auth.js (`accounts`, `sessions`, `verification_tokens`).

## Structure

```
app/                     routes Next.js (App Router)
components/              layout 2005, panneaux, profil, mur, composer
actions/                 Server Actions (auth + social)
lib/                     MongoDB, règles Social140, feed, recherche, données 2005
scripts/                 seed MongoDB et génération des routes statiques
images/, style.css       assets d'origine (copiés dans public/)
```

## Limites connues

- La messagerie **privée** (DM) n'existe ni dans le clone d'origine ni dans Social140 : le mur public
  est la fonctionnalité « messages » retenue.
- Les pages `account`, `edit_profile`, `edit_picture`, `friends`, `groups` et `invite` sont encore
  les écrans « Sorry ! » de 2005.
- Le compteur « My Messages 2 » reste figé comme dans l'original.
- Aucun temps réel : rafraîchissement via `revalidatePath`, comme dans Social140.

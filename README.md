# Junior Leaders Academy

Site de l'école privée **Junior Leaders Academy**, à la Deroua (province de Nouaceur). Préscolaire, primaire et lycée, en arabe, français et anglais.

Le but du site est simple : un parent écrit, appelle, ou envoie un WhatsApp. Le slogan de l'école est *Where Leaders Begin Their Journey* — en arabe, **حيث يبدأ القادة مسيرتهم**.

Site en ligne : [https://junior-leaders-academy.vercel.app/fr](https://junior-leaders-academy.vercel.app/fr)

| Langue | Adresse |
| --- | --- |
| Français | [/fr](https://junior-leaders-academy.vercel.app/fr) |
| English | [/en](https://junior-leaders-academy.vercel.app/en) |
| العربية | [/ar](https://junior-leaders-academy.vercel.app/ar) |

## Ce que le site contient

- Page d'accueil : présentation, cycles, photos des activités, étapes d'inscription, questions fréquentes, formulaire et carte.
- Page [Recrutement](https://junior-leaders-academy.vercel.app/fr/recrutement) pour les enseignants (3 ans d'expérience minimum).
- Page [Mentions légales](https://junior-leaders-academy.vercel.app/fr/mentions-legales).
- Bouton d'appel et WhatsApp, y compris sur téléphone.
- Mode clair à la première visite. Le bouton lune dans l'en-tête passe en mode sombre et garde ce choix.
- Textes en français, anglais et arabe. L'arabe s'affiche de droite à gauche.

Les frais, le transport et les fournitures ne sont pas publiés. Le site invite à les demander à l'administration.

**Adresse.** Lotissement Al Tayssir, n° 01, derrière la mosquée Al Madina, Deroua.  
**Horaires.** Lundi–samedi, 9h00–18h30.  
**Téléphone / WhatsApp.** 06 61 10 75 11.

## Lancer le site en local

Il faut [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). La page d'accueil redirige vers `/fr`.

```bash
npm run build
npm start
```

## Formulaires

Deux boutons sur chaque formulaire : **e-mail** et **WhatsApp**.

WhatsApp ouvre une conversation déjà remplie. Il fonctionne sans aucune clé.

L'e-mail part vers une boîte **Gmail** de l'école. Copier `.env.example` vers `.env.local`, puis remplir ces deux lignes quand l'adresse est prête :

```bash
SCHOOL_EMAIL=
GMAIL_APP_PASSWORD=
```

`SCHOOL_EMAIL` est l'adresse Gmail qui reçoit les inscriptions et les candidatures. La laisser vide en attendant. Exemple, le jour où elle existe : `juniorleadersacademy@gmail.com`.

`GMAIL_APP_PASSWORD` n'est pas le mot de passe du compte. Sur le compte Google : Sécurité, validation en deux étapes, puis « Mots de passe des applications ». Créer un mot de passe nommé « Site JLA » et le coller ici. Le même couple se met dans Vercel.

Le site envoie depuis cette boîte, et y dépose le message. Si le parent a laissé son e-mail, il reçoit aussi un accusé. Répondre au message ouvre sa boîte.

Sans ces deux valeurs, le formulaire ne perd pas la demande : il propose le même message sur WhatsApp.

## Photos

Les six photos d'activités sont dans `public/activities`. Elles s'affichent dans le cadre au-dessus d'Instagram et Facebook.

Pour en ajouter d'autres, déposer des fichiers JPG, PNG ou WEBP dans `public/gallery`. Les plus récentes apparaissent en premier, jusqu'à 12. Le détail est dans `public/gallery/LISEZMOI.txt`.

Les dernières publications Instagram peuvent s'afficher toutes seules avec un jeton de la Graph API :

```bash
INSTAGRAM_ACCESS_TOKEN=
INSTAGRAM_USER_ID=
```

Sans jeton, le site garde les photos locales et les liens vers [Instagram](https://www.instagram.com/juniorleadersacademy/) et [Facebook](https://www.facebook.com/people/Junior-Leaders-Academy/61590663478248/).

## Mettre à jour le site en ligne

Le code est sur GitHub : [kadiriayman131105/junior-leaders-academy](https://github.com/kadiriayman131105/junior-leaders-academy).

Vercel publie le site à chaque envoi sur `master`. Après un changement, commit, push, puis attendre la fin du déploiement. Les nouvelles photos de `public/gallery` apparaissent après ce déploiement.

Dans Vercel, renseigner les mêmes variables que dans `.env.local` :

```bash
SCHOOL_EMAIL=
GMAIL_APP_PASSWORD=
NEXT_PUBLIC_SITE_URL=https://junior-leaders-academy.vercel.app
```

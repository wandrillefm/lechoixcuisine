# LeChoixCuisine — site statique

Site français d'affiliation sur les gros appareils de cuisine de plan de travail.
Promesse : « les gros appareils qui valent leur place sur le plan de travail ».

HTML/CSS/JS vanilla, aucune dépendance externe, aucun tracker, aucune image externe.
Prêt à être déposé tel quel dans un dépôt GitHub Pages.

## Contenu

- `index.html` — page d'accueil
- `espresso-broyeur/`, `robots-patissiers/`, `robots-cuiseurs/`, `air-fryers-xl/`, `fours-pizza/`, `guides/` — rubriques
- `guides/hauteur-libre-sous-meubles-hauts/` — guide signature
- `methode/`, `a-propos/`, `affiliation/`, `mentions-legales/`, `confidentialite/` — pages de confiance
- `404.html`, `sitemap.xml`, `robots.txt`, `assets/` (CSS, JS, favicon SVG)
- Pas de fichier `CNAME` dans cette première version, volontairement : sans lui,
  le site se prévisualise sur l'adresse `*.github.io`. GitHub créera le fichier
  `CNAME` tout seul quand le domaine personnalisé sera saisi à l'étape 3.

## Avant tout : confirmer le domaine

L'achat de `lechoixcuisine.fr` chez OVH n'était pas confirmé au moment de la
construction du site. Vérifiez d'abord dans OVH (**Web Cloud → Noms de domaine**,
ou **Mes commandes** si le domaine n'apparaît pas) que le domaine est bien
enregistré à votre nom. Sans domaine confirmé, le site fonctionne sur
l'adresse `*.github.io`, mais ne branchez pas le DNS et ne communiquez pas
l'adresse `lechoixcuisine.fr`.

## 1. Créer le compte et le dépôt GitHub

1. Créez un compte sur github.com (si ce n'est pas déjà fait) et notez votre
   **pseudo GitHub exact** : il servira pour le DNS.
2. Créez un nouveau dépôt **public**, par exemple nommé `lechoixcuisine`.
   Ne cochez pas « Add a README » si vous déposez ces fichiers tels quels
   (ce README-ci fait partie du site).
3. Déposez **le contenu de ce dossier** à la racine du dépôt :
   `index.html` doit se trouver à la racine, pas dans un sous-dossier.
   - Si vous avez reçu un ZIP : **dézippez-le d'abord**. GitHub ne dézippe pas
     les archives envoyées telles quelles. L'envoi de dossiers entiers est
     beaucoup plus simple depuis un ordinateur que depuis un téléphone.
   - En ligne : bouton **Add file → Upload files**, glissez tous les fichiers
     et dossiers, puis **Commit changes**.
   - Ou en ligne de commande, depuis ce dossier :

     ```bash
     git init
     git add .
     git commit -m "Site LeChoixCuisine"
     git branch -M main
     git remote add origin https://github.com/VOTRE-PSEUDO/lechoixcuisine.git
     git push -u origin main
     ```

## 2. Activer GitHub Pages

1. Dans le dépôt : **Settings → Pages**.
2. **Build and deployment → Source** : « Deploy from a branch ».
3. Branche : `main`, dossier : `/ (root)`. Enregistrez.
4. Au bout de quelques minutes, le site est visible sur
   `https://VOTRE-PSEUDO.github.io/lechoixcuisine/`.

## 3. Brancher le domaine OVH

À faire seulement une fois l'achat du domaine confirmé (voir plus haut).

### Côté OVH (DNS)

Dans OVH : **Web Cloud → Noms de domaine → lechoixcuisine.fr → Zone DNS**.

1. Supprimez ou modifiez les enregistrements par défaut qui pointent le domaine
   principal et `www` vers OVH. Ne touchez pas aux enregistrements mail
   (MX, SPF/TXT) si vous utilisez une messagerie du domaine.
2. Créez exactement :

   | Type | Sous-domaine | Cible | TTL |
   |---|---|---|---|
   | A | *(vide)* | `185.199.108.153` | par défaut |
   | A | *(vide)* | `185.199.109.153` | par défaut |
   | A | *(vide)* | `185.199.110.153` | par défaut |
   | A | *(vide)* | `185.199.111.153` | par défaut |
   | CNAME | `www` | `VOTRE-PSEUDO.github.io.` | par défaut |

   - Les 4 enregistrements A sont les adresses officielles GitHub Pages pour
     un domaine principal. Mettez les 4, pas une seule.
   - Le CNAME `www` pointe vers votre pseudo GitHub suivi de `.github.io` —
     pas vers le nom du dépôt, pas vers une URL complète. Le point final est
     normal chez OVH.
   - Pas d'enregistrement wildcard `*`. Les AAAA (IPv6) sont optionnels.
   - Gardez DNSSEC activé chez OVH : il ne gêne pas GitHub Pages.

### Côté GitHub

1. Dans le dépôt : **Settings → Pages → Custom domain**.
2. Saisissez `lechoixcuisine.fr` (sans `www`, sans `https://`), puis **Save**.
   GitHub crée alors un fichier `CNAME` à la racine du dépôt contenant ce
   domaine : ne le supprimez pas lors des prochains dépôts, sinon le domaine
   personnalisé sautera.
3. Attendez la vérification DNS et l'émission du certificat HTTPS
   (de quelques minutes à 24 h selon la propagation).
4. Quand la vérification passe, cochez **Enforce HTTPS**.
5. Vérifiez `https://lechoixcuisine.fr` et la redirection depuis
   `https://www.lechoixcuisine.fr`.

Pièges fréquents : erreur « domain does not resolve » = propagation en cours ou
ancien enregistrement A OVH encore présent ; HTTPS bloqué plus de 24 h =
retirez le domaine personnalisé dans GitHub, enregistrez, puis remettez-le.

## 4. Google Search Console

1. Ajoutez une propriété **Domaine** pour `lechoixcuisine.fr`.
2. Validez par l'enregistrement TXT fourni par Google, à créer dans la zone
   DNS OVH (sans toucher aux autres enregistrements).
3. Soumettez le sitemap : `https://lechoixcuisine.fr/sitemap.xml`.

## 5. À personnaliser avant la mise en ligne définitive

- **Mentions légales** : identité de l'éditeur, adresse, SIRET si applicable,
  e-mail de contact, directeur de la publication, adresse de l'hébergeur.
- **À propos** : quelques lignes personnelles signées Wandrille, e-mail de contact.
- **Affiliation** : liste des programmes effectivement utilisés, une fois les
  comptes ouverts (inscription Amazon Partenaires à différer jusqu'à avoir
  10 contenus originaux récents et un début de trafic).
- **Confidentialité** : mettre à jour si un outil de mesure d'audience est ajouté.

## Entretien

- Ajouter une page = créer un dossier avec un `index.html`, l'ajouter au
  `sitemap.xml`, et la lier depuis sa rubrique (aucune page orpheline).
- Vérifier les liens et les références de modèles chaque trimestre.
- Ne jamais prétendre avoir testé un appareil non testé (voir page Méthode).

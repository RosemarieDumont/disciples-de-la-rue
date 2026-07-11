# Disciples de la rue — site web

> « À ceci tous connaîtront que vous êtes mes disciples, si vous avez de
> l'amour les uns pour les autres. » — **Jean 13:35**

Site web de l'œuvre de charité chrétienne **Disciples de la rue** (Québec) :
chaque vendredi soir, au centre-ville près de Lauberivière, des disciples de
Jésus de l'église Assemblée chrétienne Espoir et Vie partagent nourriture,
café, vêtements, prière et louange avec les personnes en situation
d'itinérance.

Ce site est fait pour être **simple à modifier** — les textes, photos et
couleurs se changent sans connaissances techniques avancées. Ce guide explique
tout.

---

## 🚀 Démarrer en local

Prérequis : [Node.js](https://nodejs.org) (version 20 ou plus récente).

```bash
npm install       # première fois seulement
npm run dev       # ouvre le site sur http://localhost:5173
```

Pour vérifier la version finale :

```bash
npm run build     # construit le site dans dist/
npm run preview   # sert dist/ sur http://localhost:4173
```

---

## ✏️ Modifier les textes

Tous les textes modifiables sont marqués d'un commentaire dans les fichiers
HTML :

```html
<!-- ÉDITABLE : phrase d'accroche -->
<p class="hero__tagline">« Partager l'amour de Dieu… »</p>
```

👉 Chercher `ÉDITABLE` dans `index.html`, `mission.html`,
`qui-nous-sommes.html` ou `soutenir.html`, puis changer le texte entre les
balises. C'est tout.

**Ajouter un verset** : copier un bloc « carte verset » existant et changer le
texte + la référence :

```html
<blockquote class="verse-card reveal">
  <p>« Le texte du verset… »</p>
  <cite>Livre 0:0</cite>
</blockquote>
```

**Note** : le header et le footer sont répétés dans chacune des 4 pages.
Si vous modifiez le footer (ex. l'heure), faites-le dans les 4 fichiers
(recherche globale = plus rapide).

---

## 📝 Placeholders à remplir (recherche globale)

Ces valeurs attendent confirmation. **Chercher le texte exact** dans tout le
projet et remplacer partout :

| Placeholder | Quoi mettre | Où il apparaît |
|---|---|---|
| `[URL-GOFUNDME]` | L'adresse de la campagne GoFundMe | Boutons « Faire un don » (4 pages + footer) |
| `[COURRIEL-A-DETERMINER]` | Le courriel de contact de l'œuvre | Formulaire de `soutenir.html` (attribut `data-courriel` **et** texte affiché) |
| `[URL-EGLISE]` | Le site de l'Assemblée chrétienne Espoir et Vie | Footer (4 pages) + partenaires |
| `[HEURE]` | L'heure du rassemblement (ex. 19 h) | Footer (4 pages) + page Mission |
| `[URL-DU-SITE]` | L'adresse finale du site (ex. `https://disciplesdelarue.ca`) | Balises de partage `og:image` (4 pages), `robots.txt`, `sitemap.xml` |
| `[LIENS-SOCIAUX]` | Réseaux sociaux éventuels | Commentaire dans le footer (4 pages) |
| `[AUTRES PARTENAIRES]` | Partenaires supplémentaires | Commentaire dans `qui-nous-sommes.html` |

Tant qu'un lien placeholder n'est pas rempli, cliquer dessus ne mène nulle
part (un rappel s'affiche dans la console du navigateur).

---

## 🎨 Changer les couleurs et les polices

Tout est dans **`src/styles/tokens.css`** :

```css
--color-primary: #1F3A5F;  /* bleu nuit */
--color-accent:  #E8A13D;  /* doré */
--color-warm:    #F7F1E8;  /* crème */
```

Changer une valeur ici met à jour tout le site. Les polices (Fraunces pour
les titres, Inter pour le texte) se changent au même endroit
(`--font-display`, `--font-body`) et dans la balise Google Fonts des 4 pages
HTML.

---

## 📷 Changer les photos

Les photos vivent dans **`public/images/`**. Pour en remplacer une : déposer
la nouvelle image **avec le même nom de fichier**. Voir
[`public/images/README.md`](public/images/README.md) pour le détail
(et l'important rappel sur le **consentement et la dignité des personnes
photographiées**).

Le logo (cœur-flamme) est dans `public/favicon.svg` (icône du navigateur),
`public/logo.svg` (logo complet) et directement dans le header/footer des
pages HTML (SVG inline commenté).

---

## 🌍 Mettre le site en ligne

### Option A — GitHub Pages (gratuit)

1. Créer un dépôt sur GitHub et pousser le projet :
   ```bash
   git init
   git add .
   git commit -m "Site Disciples de la rue"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/disciples-de-la-rue.git
   git push -u origin main
   ```
2. Sur GitHub : **Settings → Pages → Source : « GitHub Actions »**.
3. C'est tout — le workflow fourni (`.github/workflows/deploy.yml`) construit
   et publie le site à chaque `git push`.

### Option B — Railway

1. Sur [railway.app](https://railway.app) : **New Project → Deploy from GitHub repo**.
2. Choisir le dépôt — la configuration fournie (`railway.json`) fait le reste
   (build puis service du dossier `dist/`).
3. Dans l'onglet **Settings → Networking**, cliquer « Generate Domain » pour
   obtenir l'adresse publique à partager.

### Option C — Netlify (gratuit)

1. Sur [netlify.com](https://netlify.com) : **Add new site → Import an existing project**.
2. Choisir le dépôt GitHub. Netlify détecte Vite automatiquement
   (build : `npm run build`, dossier : `dist`).
3. Bonus : les formulaires Netlify Forms deviennent disponibles (phase 2).

> Une fois l'adresse finale connue, remplacer `[URL-DU-SITE]` partout
> (voir tableau des placeholders).

---

## 📬 Le formulaire de contact (phase 1 → phase 2)

**Aujourd'hui (phase 1)** : le bouton « Envoyer » ouvre le logiciel de
courriel de la personne avec le message pré-rempli. Aucun serveur, aucune
donnée collectée. Il suffit de remplir `[COURRIEL-A-DETERMINER]`.

**Plus tard (phase 2)** : pour recevoir les messages sans logiciel de
courriel, créer un formulaire gratuit sur [Formspree](https://formspree.io)
ou activer Netlify Forms — les instructions précises sont en commentaire
juste au-dessus du `<form>` dans `soutenir.html`.

---

## 🗂 Structure du projet

```
disciples-de-la-rue/
├── index.html              ← Accueil
├── mission.html            ← Notre mission
├── qui-nous-sommes.html    ← Qui nous sommes
├── soutenir.html           ← Soutenir l'œuvre (don, bénévolat, contact)
├── public/
│   ├── images/             ← les 7 photos (+ README)
│   ├── favicon.svg         ← icône du site (cœur-flamme)
│   ├── favicon.png         ← version PNG (navigateurs plus anciens)
│   ├── apple-touch-icon.png← icône iPhone/iPad
│   ├── logo.svg            ← logo complet (icône + texte)
│   ├── robots.txt / sitemap.xml
├── src/
│   ├── styles/
│   │   ├── tokens.css      ← ✨ couleurs, polices, espacements
│   │   ├── base.css        ← typographie et fondations
│   │   ├── components.css  ← header, cartes, boutons, footer…
│   │   └── main.css        ← point d'entrée
│   └── main.ts             ← menu mobile, animations, vidéo, formulaire
├── .github/workflows/deploy.yml  ← déploiement GitHub Pages automatique
├── railway.json            ← déploiement Railway
└── package.json
```

---

## 🙏 Phase 2 — idées notées, hors périmètre actuel

- Formulaire réel (Formspree / Netlify Forms) — voir plus haut
- Page « Témoignages » (autres vidéos et histoires)
- Galerie photo dédiée
- Infolettre
- Version anglaise
- Calendrier / annonces spéciales (Noël, distributions spéciales)

---

## Droits & photos

Le contenu (textes, photos, logo) appartient à l'œuvre **Disciples de la
rue**. Les photos montrent des personnes réelles : merci d'en prendre soin —
consentement et dignité avant tout.

*Fait avec amour, pour la gloire de Dieu.*

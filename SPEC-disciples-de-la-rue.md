# SPEC — Site web « Disciples de la rue »

> Document de spécifications prêt pour Claude Code (Fable 5).
> Objectif : générer un site web complet, beau, responsive (mobile + PC), facilement modifiable, pour rendre publique l'œuvre de charité « Disciples de la rue » à Québec.

---

## 1. Contexte & mission du projet

**Disciples de la rue** est une œuvre de charité chrétienne portée par des hommes et des femmes de l'église **Assemblée chrétienne Espoir et Vie** (Québec).

- **Quand** : chaque **vendredi soir**
- **Où** : centre-ville de Québec, près de **Lauberivière**
- **Quoi** : partager l'amour de Dieu — distribution de **nourriture, café et vêtements** aux personnes en situation d'itinérance et dans le besoin ; **prière**, encouragement, **chants & louanges**
- **Histoire** : commencée avec 3-4 personnes, l'œuvre a grandi grâce à Dieu et à la contribution de plusieurs personnes et partenaires : l'église Assemblée chrétienne Espoir et Vie, l'Armée du Salut, La Bouchée gourmande
- **Pilier de l'œuvre** : **l'amour** (1 Corinthiens 13)
- **Besoin permanent** : bénévoles et volontaires
- **Soutien financier** : campagne **GoFundMe** (lien à fournir — voir §12)

**Verset central du site :**

> « À ceci tous connaîtront que vous êtes mes disciples, si vous avez de l'amour les uns pour les autres. »
> — **Jean 13:35**

⚠️ Note importante : le brief initial mentionnait Jean 14:6, mais ce verset (« Je suis le chemin, la vérité et la vie ») ne correspond pas au texte cité. Le verset « By this the world will know that you are my disciples… » est **Jean 13:35**. Utiliser Jean 13:35 dans le site. (Jean 14:6 peut être utilisé ailleurs si désiré, mais avec son vrai texte.)

**Ton général du site** : chaleureux, humble, plein d'espérance. On **invite** à contribuer sans jamais forcer, culpabiliser ni manipuler. Le langage doit refléter l'amour, la dignité des personnes servies, et la gloire rendue à Dieu — pas à l'organisation.

---

## 2. Stack technique

| Élément | Choix | Justification |
|---|---|---|
| Base | **HTML5 + CSS3 + TypeScript** (compilé en JS vanilla) | Simple, durable, aucun backend requis, hébergeable gratuitement (GitHub Pages / Netlify / Vercel) |
| Build | **Vite** (template `vanilla-ts`) | Dev rapide, build optimisé, TS natif |
| CSS | CSS custom avec **variables CSS** (design tokens) — pas de framework lourd | Facile à modifier selon les feedbacks de l'œuvre |
| Structure | Site **multi-pages statique** (4 pages HTML partageant header/footer) | SEO simple, pas de routing JS complexe |
| Contenu | Textes centralisés autant que possible (ou clairement balisés en HTML avec commentaires `<!-- ÉDITABLE -->`) | L'œuvre donnera des feedbacks ; les textes changeront |
| Formulaire | `mailto:` en phase 1 (adresse à confirmer) → Formspree/Netlify Forms en phase 2 | Zéro backend au départ |
| Vidéo | Embed YouTube (lite-youtube ou iframe lazy-load) | Témoignage de Denis & Richère |

**Principe directeur : ce site sera itéré.** Structurer le code pour que changer un texte, une photo ou une couleur soit trivial (tokens CSS, commentaires clairs, fichiers courts).

---

## 3. Architecture du site (navigation)

Navigation principale (header sticky, hamburger sur mobile) :

1. **Accueil** (`index.html`) — landing page
2. **Mission** (`mission.html`)
3. **Qui nous sommes** (`qui-nous-sommes.html`)
4. **Soutenir l'œuvre** (`soutenir.html`) — CTA mis en évidence dans la nav (bouton stylisé, ex. fond doré)

Footer commun sur toutes les pages :
- Logo + nom
- Verset Jean 13:35 (court)
- Rappel : « Vendredis soirs · Centre-ville de Québec, près de Lauberivière »
- Liens de navigation
- Lien église Assemblée chrétienne Espoir et Vie (URL à confirmer)
- Bouton « Soutenir » (GoFundMe)
- © Disciples de la rue, année courante

---

## 4. Design system

### 4.1 Direction visuelle
Chaleureuse et digne. Penser : lumière dans la nuit, café chaud un vendredi soir d'hiver à Québec. Éviter le look « corporate » froid et le look « pauvreté misérabiliste ». Les personnes servies sont montrées avec dignité.

### 4.2 Palette (tokens CSS — modifiables)
```css
:root {
  --color-primary: #1F3A5F;    /* bleu nuit profond — le soir, la fidélité */
  --color-accent:  #E8A13D;    /* ambre/doré chaud — lumière, café, espérance */
  --color-warm:    #F7F1E8;    /* fond crème chaleureux */
  --color-dark:    #1A1A1A;    /* texte */
  --color-light:   #FFFFFF;
  --color-accent-soft: #F3D9B0; /* survols, fonds de section */
}
```

### 4.3 Typographie (Google Fonts)
- **Titres** : `Fraunces` ou `Playfair Display` (serif chaleureux, humain)
- **Corps** : `Inter` ou `Source Sans 3` (lisible, sobre)
- Verset biblique : style distinctif (italique serif, grande taille, guillemets français)

### 4.4 Composants récurrents
- **Bouton primaire** (« Soutenir l'œuvre ») : fond `--color-accent`, texte foncé, coins arrondis, hover doux
- **Bouton secondaire** (« Devenir bénévole », « Nous écrire ») : contour
- **Carte verset** : bloc centré, fond `--color-primary`, texte crème, référence en petit
- **Section photo pleine largeur** avec overlay dégradé + texte
- Animations discrètes : fade-in au scroll (IntersectionObserver, respecter `prefers-reduced-motion`)

---

## 5. Contenu par page

> Les textes ci-dessous sont **rédigés et prêts à l'emploi** — l'œuvre les peaufinera ensuite. Marquer chaque bloc éditable d'un commentaire `<!-- ÉDITABLE -->`.

### 5.1 Accueil (`index.html`)

**Hero (plein écran)**
- Photo de fond : `hero-vendredi-soir-hiver.jpg` (overlay bleu nuit dégradé)
- Titre : **« Disciples de la rue »**
- Sous-titre : *« Partager l'amour de Dieu, un vendredi soir à la fois, au cœur de Québec. »*
- 2 boutons : **Soutenir l'œuvre** → `soutenir.html` · **Découvrir notre mission** → `mission.html`

**Section verset**
> « À ceci tous connaîtront que vous êtes mes disciples, si vous avez de l'amour les uns pour les autres. » — Jean 13:35

**Section « Chaque vendredi soir »** (3 cartes avec icônes simples)
1. 🍞 **Nourriture & café chaud** — un repas, un café, un moment de chaleur
2. 🧥 **Vêtements** — pour affronter les saisons de Québec
3. 🙏 **Prière, encouragement & louange** — parce que chaque personne est précieuse aux yeux de Dieu

**Section témoignage (vidéo)**
- Titre : « Le témoignage de Denis & Richère »
- Embed YouTube : `https://youtu.be/JbwDMvuT5d8` (lazy-load, miniature cliquable)

**Bande CTA finale**
- « Vous voulez marcher avec nous ? » → boutons **Devenir bénévole** (vers `soutenir.html#benevolat`) et **Faire un don** (GoFundMe)

### 5.2 Mission (`mission.html`)

- **Hero court** : photo `mission-accolade.jpg`, titre « Notre mission »
- **Texte principal (ÉDITABLE)** :
  > Chaque vendredi soir, nous nous retrouvons au centre-ville de Québec, près de Lauberivière, pour partager l'amour de Dieu avec ceux qui vivent dans la rue et ceux qui sont dans le besoin. Nous offrons de la nourriture, du café et des vêtements — mais surtout, nous offrons une présence, une écoute, une prière et un encouragement. Nous croyons que chaque personne porte une valeur infinie, parce qu'elle est aimée de Dieu.
- **Section « Le pilier de l'œuvre : l'amour »** — citation 1 Corinthiens 13:4-8a (« L'amour est patient, l'amour est plein de bonté… ») avec mise en page soignée
- **Section « Ce que nous faisons »** : liste détaillée (repas, café, vêtements, prière, chants & louanges, accompagnement)
- **Photos** : galerie 3 images — `action-repas-prepares.jpg`, `action-tri-denrees.jpg`, `action-fruits-preparation.jpg`
- CTA fin de page → Soutenir

### 5.3 Qui nous sommes (`qui-nous-sommes.html`)

- **Hero court** : photo `equipe-disciples.jpg`, titre « Qui nous sommes »
- **Notre histoire (ÉDITABLE)** :
  > L'œuvre a commencé humblement, avec trois ou quatre personnes et un désir simple : aimer comme Christ nous a aimés. Par la grâce de Dieu, elle n'a cessé de grandir, portée par des disciples de Jésus de l'église Assemblée chrétienne Espoir et Vie et par la générosité de plusieurs.
- **Section « Nos partenaires »** (logos ou noms stylisés) :
  - Assemblée chrétienne Espoir et Vie (lien à confirmer)
  - L'Armée du Salut
  - La Bouchée gourmande
  - `[AUTRES PARTENAIRES — à confirmer]`
- **Section « Notre fondement »** : verset Jean 13:35 + courte déclaration de foi centrée sur l'amour de Christ (ÉDITABLE)
- CTA fin de page → Soutenir / Devenir bénévole

### 5.4 Soutenir l'œuvre (`soutenir.html`)

Trois manières de soutenir, présentées en cartes égales — **ton invitant, jamais de pression** :

**A. Faire un don** (`#don`)
- Court texte : « Chaque don soutient concrètement l'œuvre de notre Seigneur dans les rues de Québec : nourriture, café, vêtements. »
- Bouton principal → **GoFundMe** : `[URL-GOFUNDME]` (ouvre dans un nouvel onglet, `rel="noopener"`)
- Phrase de liberté : *« Que chacun donne comme il l'a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. » — 2 Corinthiens 9:7*

**B. Devenir bénévole** (`#benevolat`)
- « L'œuvre est toujours à la recherche de bénévoles — les vendredis soirs, ou en préparation. Venez comme vous êtes. »
- Bouton → mène à la section contact

**C. Nous écrire** (`#contact`)
- Formulaire simple : Nom, Courriel, Message, choix « Je veux : [faire un don / être bénévole / poser une question / demander la prière] »
- Phase 1 : bouton construit un `mailto:[COURRIEL-A-DETERMINER]` avec sujet et corps pré-remplis (TypeScript)
- Commentaire dans le code indiquant comment brancher Formspree/Netlify Forms plus tard
- Afficher aussi le courriel en clair une fois confirmé

---

## 6. Logo

Créer un **logo SVG original** (inline, facilement remplaçable) :

- **Concept** : simplicité et symbole — par exemple un **cœur** dont une partie évoque une **flamme/lumière** ou une **tasse de café fumante**, ou une croix subtile intégrée dans un lampadaire de rue stylisé
- Couleurs : `--color-accent` (doré) sur `--color-primary` (bleu nuit), + version monochrome
- Texte : « Disciples de la rue » en typographie des titres
- Livrer : logo complet (icône + texte) pour le header/footer, icône seule pour le favicon (`favicon.svg` + fallback `.png`)
- Garder le SVG simple et commenté pour modifications futures

---

## 7. Photos — VRAIES photos fournies (dossier `public/images/`)

✅ **7 photos réelles de l'œuvre sont fournies dans le dossier `images/` accompagnant ce SPEC.** Les copier dans `public/images/` et les intégrer exactement comme suit :

| Fichier | Emplacement stratégique | Description / `alt` suggéré |
|---|---|---|
| `hero-vendredi-soir-hiver.jpg` | **Accueil — HERO plein écran** | Bénévoles souriants servant café et nourriture un soir d'hiver au centre-ville de Québec. Photo authentique, nocturne, chaleureuse — parfaite avec l'overlay bleu nuit. `alt="Bénévoles des Disciples de la rue servant café et nourriture un vendredi soir d'hiver au centre-ville de Québec"` |
| `mission-accolade.jpg` | **Mission — HERO** + réutilisable sur l'accueil (section CTA) | Une accolade sincère pendant une distribution extérieure — c'est LE cœur de l'œuvre : l'amour avant la nourriture. `alt="Accolade chaleureuse entre un bénévole et une personne accueillie lors d'une distribution"` |
| `equipe-disciples.jpg` | **Qui nous sommes — HERO** | L'équipe réunie derrière les tables de service, chandails « JESUS », en été. `alt="L'équipe des Disciples de la rue derrière les tables de distribution"` |
| `action-repas-prepares.jpg` | Mission — galerie « Ce que nous faisons » | Plats de soupe maison préparés pour la distribution. `alt="Soupe maison préparée pour la distribution du vendredi soir"` |
| `action-tri-denrees.jpg` | Mission — galerie | Bénévoles triant légumes frais et denrées (dons de partenaires). `alt="Bénévoles triant des légumes frais et des denrées données par les partenaires"` |
| `action-fruits-preparation.jpg` | Mission — galerie | Préparation de fruits frais dans le local de l'église. `alt="Préparation de fruits frais avant la distribution"` |
| `coulisses-chargement.jpg` | Qui nous sommes — section « Notre histoire » (ou Soutenir, bandeau) | Voiture remplie de breuvages : la logistique humble et concrète de chaque vendredi. `alt="Voiture chargée de breuvages en route vers la distribution"` |

Notes d'intégration :
- Les images sont **déjà optimisées pour le web** (≤1920px, JPEG progressif). Prévoir un léger overlay dégradé sur les heros pour la lisibilité du texte.
- `loading="lazy"` partout **sauf** le hero de l'accueil ; `alt` en français tel qu'indiqué ci-dessus.
- `coulisses-chargement.jpg` est en format **portrait** (1536×2048) — l'utiliser dans une mise en page adaptée (colonne, carte), pas en bandeau pleine largeur.
- Le hero « Soutenir » peut réutiliser `mission-accolade.jpg` ou `hero-vendredi-soir-hiver.jpg` avec un cadrage différent (`object-position`).
- ⚠️ Inclure dans le README : **veiller au consentement des personnes photographiées**, en particulier les personnes en situation de vulnérabilité — préserver leur dignité. Si l'œuvre le demande, flouter ou remplacer une photo doit être trivial (fichiers nommés clairement).

---

## 8. Responsive & accessibilité

- **Mobile-first** ; breakpoints : 480px, 768px, 1024px, 1440px
- Hamburger accessible (bouton `aria-expanded`, navigation clavier, focus visible)
- Contrastes AA minimum (vérifier le doré sur crème → foncer le texte si nécessaire)
- HTML sémantique : `header`, `nav`, `main`, `section`, `footer`, un seul `h1` par page
- `prefers-reduced-motion` respecté
- Cibles tactiles ≥ 44px

## 9. SEO & métadonnées

- `lang="fr"` ; titres et descriptions uniques par page
- Open Graph + Twitter cards (image OG = photo hero ou logo)
- Schema.org `Organization` (type approchant : NGO) en JSON-LD : nom, ville (Québec, QC), description
- Mots-clés naturels dans le contenu : *itinérance Québec, œuvre de charité chrétienne, bénévolat Québec, aide aux sans-abri, Lauberivière*
- `sitemap.xml` + `robots.txt`

## 10. Performance

- Score Lighthouse visé ≥ 90 (mobile) sur les 4 axes
- YouTube en façade cliquable (pas d'iframe au chargement)
- Fonts : `display=swap`, préconnexion Google Fonts
- Images futures : recommander WebP dans le README

## 11. Structure de fichiers proposée

```
disciples-de-la-rue/
├── index.html
├── mission.html
├── qui-nous-sommes.html
├── soutenir.html
├── public/
│   ├── images/           (+ README.md des photos attendues)
│   └── favicon.svg
├── src/
│   ├── styles/
│   │   ├── tokens.css    (couleurs, typo, espacements)
│   │   ├── base.css
│   │   └── components.css
│   └── main.ts           (nav mobile, fade-in, mailto builder, embed YouTube)
├── package.json          (Vite + TypeScript)
└── README.md             (comment modifier textes/photos/couleurs, comment déployer)
```

## 12. Informations à confirmer auprès de l'œuvre (placeholders)

| Élément | Placeholder dans le code | Statut |
|---|---|---|
| URL GoFundMe | `[URL-GOFUNDME]` | ⏳ à fournir |
| Courriel de contact | `[COURRIEL-A-DETERMINER]` | ⏳ à fournir |
| Photos réelles | dossier `images/` | ✅ fournies (7 photos optimisées) |
| Lien site/page de l'église | `[URL-EGLISE]` | ⏳ à confirmer |
| Liste complète des partenaires | `[AUTRES PARTENAIRES]` | ⏳ à confirmer |
| Heure exacte du rassemblement du vendredi | `[HEURE]` | ⏳ à confirmer |
| Réseaux sociaux éventuels | `[LIENS-SOCIAUX]` | ⏳ à confirmer |

Tous ces placeholders doivent être **faciles à trouver** (recherche globale) et documentés dans le README.

## 13. Critères d'acceptation

- [ ] 4 pages fonctionnelles, navigation cohérente, footer commun
- [ ] Verset **Jean 13:35** (référence corrigée) présent sur l'accueil et le footer
- [ ] Vidéo témoignage Denis & Richère intégrée (lazy)
- [ ] Bouton GoFundMe visible sans être insistant (aucun pop-up agressif, aucune culpabilisation)
- [ ] Logo SVG original + favicon
- [ ] 100 % responsive mobile/PC, accessible (AA), Lighthouse ≥ 90
- [ ] Textes français impeccables, ton chaleureux et humble
- [ ] Tout le contenu éditable est balisé `<!-- ÉDITABLE -->` et les placeholders `[...]` sont documentés
- [ ] README expliquant comment modifier et déployer

## 14. Phase 2 (hors scope immédiat — noter dans le README)

- Formulaire réel (Formspree / Netlify Forms)
- Page « Témoignages » (autres vidéos et histoires)
- Galerie photo dédiée
- Infolettre
- Version anglaise
- Calendrier / annonces spéciales (Noël, distributions spéciales)

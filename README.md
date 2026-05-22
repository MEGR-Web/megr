# megr.fr — Site Astro

Site vitrine de MEG Régulation, construit avec [Astro](https://astro.build), déployable gratuitement sur Vercel ou Cloudflare Pages.

**Stack** : Astro 5 · TypeScript · Content Collections · self-hosted fonts (RGPD) · 100 % statique.

---

## 🚀 TL;DR — Déployer sur Vercel en 4 commandes

```bash
# 1. Installer les dépendances
npm install

# 2. Vérifier en local (http://localhost:4321)
npm run dev

# 3. Build (génère le dossier `dist/`)
npm run build

# 4. Déployer sur Vercel
npx vercel --prod
```

À la 4e commande, Vercel CLI te demandera :
1. **Connexion** : par email ou GitHub (1 fois, jamais redemandé après).
2. **Set up and deploy** ? → `Y`
3. **Scope** ? → ton compte perso.
4. **Link to existing project** ? → `N`.
5. **Project name** ? → `megr-fr` (ou ce que tu veux).
6. **Directory** ? → `.`
7. **Settings** ? → `N` (Astro est auto-détecté).

Tu auras une URL temporaire genre `megr-fr-xxxx.vercel.app`. Pour brancher **megr.fr** dessus → voir [§ Domaine custom](#-domaine-custom-megrfr).

---

## 📁 Structure du projet

```
megr-astro/
├── astro.config.mjs        ← config Astro (site, intégrations)
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg         ← logo MEG en SVG
│   └── robots.txt
└── src/
    ├── content.config.ts   ← schémas Zod des collections (équivalent ACF)
    ├── styles/
    │   └── global.css      ← ton CSS tel quel, 35 KB
    ├── content/
    │   ├── services/       ← 8 JSON, un par service
    │   ├── clients/        ← 18 JSON, un par client
    │   └── brands/         ← 8 JSON, un par éditeur
    ├── components/
    │   ├── Logo.astro      ← symbole SVG MEG réutilisable
    │   ├── Header.astro    ← topbar / nav
    │   └── Footer.astro
    ├── layouts/
    │   └── BaseLayout.astro ← <head>, fonts, schema.org, scripts
    └── pages/
        └── index.astro     ← la home, toutes les sections
```

---

## ✏️ Modifier le contenu

### Ajouter / modifier un service
Crée ou édite un fichier dans `src/content/services/` :

```json
{
  "title": "Mon nouveau service",
  "description": "Description courte qui apparaît sur la carte.",
  "order": 9,
  "iconPath": "M3 13.125C3 12.504..."
}
```

Pour `iconPath` → va sur [heroicons.com](https://heroicons.com) (style **Outline**), clique sur l'icône, copie le `<path d="...">` et colle juste le `d`.

### Modifier la liste des clients
Pareil dans `src/content/clients/` :

```json
{ "name": "Nouveau Client", "order": 19 }
```

Les **12 premiers** (par `order`) apparaissent dans le bandeau défilant. Tous apparaissent dans la grille en-dessous.

### Modifier les textes du hero / qui sommes-nous / contacts
Tout est dans `src/pages/index.astro`. Cherche la section concernée (commentaires `<!-- HERO -->`, `<!-- QUI SOMMES-NOUS -->`, etc.) et édite directement le texte. C'est du HTML/JSX classique.

### Modifier la palette de couleurs
Variables CSS en haut de `src/styles/global.css` :

```css
:root {
  --meg-navy:     #06375A;
  --meg-green:    #4FAF34;
  /* ... */
}
```

---

## 💻 Développement local

```bash
npm install           # une seule fois
npm run dev           # serveur de dev avec hot-reload sur http://localhost:4321
npm run build         # produit dist/ (le dossier statique à déployer)
npm run preview       # sert dist/ comme le ferait Vercel
```

Toute modif d'un `.astro`, `.css` ou `.json` recharge la page automatiquement.

**Si tu mets une faute dans un JSON** (par ex. `order` est une string au lieu d'un nombre, ou un champ requis manque), le build te le signale précisément :

```
[InvalidContentEntryDataError] services → 03-iot.json:
  Expected number, received string at "order"
```

C'est la grosse différence vs WordPress : **les erreurs explosent au build, pas en prod**.

---

## 🌐 Déploiement sur Vercel — détails

### Méthode A — Vercel CLI (rapide, conseillé pour un one-shot)

Le déjà-vu de la section TL;DR :

```bash
npx vercel --prod
```

**Avantage** : ça déploie immédiatement depuis ton dossier local, pas besoin de Git ni GitHub.
**Inconvénient** : à chaque modif, faut refaire `npx vercel --prod` à la main.

### Méthode B — GitHub + Vercel (conseillé pour le long terme)

C'est la méthode "industrielle". Chaque `git push` redéploie automatiquement.

1. **Crée un repo GitHub** :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create megr-fr --private --source=. --push
   # ou via l'interface github.com/new si tu n'as pas gh
   ```

2. **Connecte Vercel à GitHub** :
   - va sur [vercel.com/new](https://vercel.com/new)
   - clique **Import Git Repository**
   - sélectionne `megr-fr`
   - Vercel détecte Astro automatiquement → clique **Deploy**

3. À partir de là, chaque `git push` → déploiement auto en < 1 min, avec une URL de preview pour chaque branche. C'est ce que font tous les sites modernes.

---

## 🔗 Domaine custom (megr.fr)

Une fois le projet déployé sur Vercel, tu auras une URL `megr-fr-xxx.vercel.app`. Pour brancher `megr.fr` dessus :

### Sur Vercel
1. **Dashboard du projet** → onglet **Settings** → **Domains**
2. Ajoute `megr.fr` ET `www.megr.fr`
3. Vercel te donne 2 enregistrements DNS à créer (un `A` ou `ALIAS` pour l'apex, un `CNAME` pour le `www`)

### Côté ton registrar (peu importe lequel : OVH, IONOS, Gandi…)
1. **Zone DNS** du domaine `megr.fr`
2. Ajoute les enregistrements donnés par Vercel :
   - `@` → `A 76.76.21.21` (l'IP exacte est donnée par Vercel)
   - `www` → `CNAME cname.vercel-dns.com`
3. Attends 5 à 30 min la propagation DNS

4. **SSL HTTPS** : automatique, Vercel génère et renouvelle un certificat Let's Encrypt sans rien faire.

---

## 💰 Coûts

| Poste | Avant (WP/IONOS) | Maintenant (Astro/Vercel) |
|---|---|---|
| Hébergement | ~10€/mois | **0€** (free tier Vercel largement suffisant) |
| Domaine | ~12€/an | identique (tu gardes ton registrar) |
| SSL | Inclus | Inclus, auto |
| BDD | MySQL inclus | Aucune (statique) |
| Maintenance | Updates WP + plugins toutes les semaines | **Aucune** |

Le free tier Vercel couvre : 100 GB bandwidth/mois, builds illimités, CDN edge mondial, SSL auto, previews par PR. Pour un site vitrine, c'est largement assez (il faudrait des dizaines de milliers de visiteurs/mois pour saturer).

---

## 📊 Performance & SEO inclus dès le départ

Ce qui est **déjà en place**, contrairement à ta version WP :

- ✅ **Schema.org LocalBusiness** dans le `<head>` (gros boost SEO local Toulouse)
- ✅ **Open Graph + Twitter Cards** pour les partages LinkedIn/Twitter
- ✅ **Sitemap auto-généré** à chaque build (`/sitemap-index.xml`)
- ✅ **robots.txt** présent
- ✅ **Fonts self-hosted** (zéro requête vers Google Fonts → conforme RGPD)
- ✅ **HTML compressé** au build (`compressHTML: true`)
- ✅ **Cache busting auto** via hash dans les noms de fichiers
- ✅ **Score Lighthouse attendu : 100/100 partout**

Ce qui manque encore et que tu devrais ajouter :

- ⚠️ **Mentions légales** + **politique de confidentialité** (obligatoires en France). À ajouter comme `src/pages/mentions-legales.astro` et `src/pages/confidentialite.astro` puis lier depuis le footer.
- ⚠️ **Vraie OG image** : crée une image `og-image.png` (1200×630 px) dans `public/` avec le logo MEG + tagline.
- ⚠️ **Form de contact** : Vercel propose des serverless functions, ou utilise un service externe genre [Formspree](https://formspree.io) (gratuit jusqu'à 50 submissions/mois).
- ⚠️ **Analytics** : ajoute [Plausible](https://plausible.io) (RGPD-friendly, pas de bandeau cookie nécessaire) ou Vercel Analytics (gratuit jusqu'à 2500 events/mois).

---

## 🛠️ Ajouts faciles plus tard

### Un blog / actualités
1. Crée `src/content/posts/` avec des fichiers `.md`
2. Déclare la collection dans `src/content.config.ts`
3. Crée `src/pages/blog/[...slug].astro` (route dynamique)
4. Crée `src/pages/blog/index.astro` (liste des articles)

Astro a tout ce qu'il faut (RSS, MDX, syntax highlighting) en intégrations officielles.

### Une page par service (au lieu de cartes)
1. Convertis les `.json` de `src/content/services/` en `.md` avec frontmatter
2. Crée `src/pages/services/[...slug].astro`
3. Tu auras des URLs propres genre `megr.fr/services/audit-ingenierie`

### Un CMS visuel pour l'édition (à la WP)
Si tu veux quand même un back-office WYSIWYG, branche [TinaCMS](https://tina.io) ou [Decap CMS](https://decapcms.org) — ils éditent les fichiers Markdown via une UI et committent dans Git. Tu gardes les avantages d'Astro sans toucher le code pour éditer.

---

## 📦 Crédits

Design original : MEG Régulation (palette navy/vert, typographies Geist + Instrument Serif).
Stack : Astro 5, Fontsource (fonts self-host), Heroicons (icônes outline).
Licence : propriétaire MEG Régulation.

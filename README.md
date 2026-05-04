# Vitruvio AO

Site one-page pour l'automatisation des réponses aux appels d'offres publics — PME du BTP et services techniques en Hauts-de-France.

Objectif unique du site : que le visiteur prenne un RDV de 15 minutes via Cal.com.

Projet sœur indépendant de [vitruvio.world](https://vitruvio.world). Repo, déploiement et infrastructure entièrement séparés.

---

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS 3** — palette + tokens custom (navy `#1B2A4E` · ochre `#B8721F` · ivory `#F5F1EA`)
- **Fonts** : Fraunces (serif éditorial), DM Sans (sans body), JetBrains Mono (eyebrows)
- **Cal.com** via `@calcom/embed-react` — popup au clic sur tous les CTA
- Animations : IntersectionObserver + CSS transitions natives (zéro dépendance JS)
- `prefers-reduced-motion` respecté

Bundle initial : ~91 kB First Load JS, ~3,6 kB pour la home.

---

## Lancer en local

```bash
pnpm install
cp .env.example .env.local
# éditer .env.local avec votre lien Cal
pnpm dev
```

→ http://localhost:3001

## Variables d'environnement

| Nom | Rôle | Obligatoire |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canonique pour SEO + sitemap | Oui en prod |
| `NEXT_PUBLIC_CAL_LINK` | `username/event-type` (ex. `saad/diag-15min`) | Oui pour activer le widget Cal — fallback mailto sinon |

---

## Structure

```
app/
  layout.tsx          — fonts, metadata SEO, body wrappers
  page.tsx            — assemble les 8 sections
  globals.css         — base + utilities + reveal
  sitemap.ts          — sitemap dynamique
  robots.ts           — robots.txt dynamique
  opengraph-image.tsx — OG image générée à l'edge

components/
  CalInit.tsx         — init SDK Cal.com côté client (1 seule instance)
  BookCalButton.tsx   — bouton qui ouvre le popup Cal au clic
  Reveal.tsx          — IntersectionObserver pour animations .reveal
  SectionShell.tsx    — wrapper standard (numéro + eyebrow + titre + intro)
  sections/
    Hero.tsx          — H1 + CTA principal
    Constat.tsx       — section I : douleurs + 3 KPI
    Solution.tsx      — section II : méthode 4 étapes
    PourQui.tsx       — section III : grille 6 secteurs
    Modele.tsx        — section IV : premier AO gratuit
    Securite.tsx      — section V : RGPD + Scaleway
    FAQ.tsx           — section VI : 6 questions accordéon
    Footer.tsx        — mot du dirigeant + CTA final + liens
```

Toutes les sections suivent le même pattern via `SectionShell` : numéro romain serif italique ocre + eyebrow JetBrains Mono uppercase + titre Fraunces medium + intro pretty.

---

## Déploiement Vercel

1. **Créer le projet** : Vercel Dashboard → Add New → Project → Import depuis GitHub → sélectionner `vitruvio-ao`.
2. **Framework preset** : auto-détecté Next.js, laisser tel quel.
3. **Variables d'environnement** (avant le premier build) :
   - `NEXT_PUBLIC_SITE_URL` = `https://votre-domaine.fr`
   - `NEXT_PUBLIC_CAL_LINK` = `username/event-type`
   Cocher Production · Preview · Development pour les deux.
4. **Deploy**. Build prend ~1 min.
5. **Domaine custom** : Settings → Domains → ajouter votre domaine, suivre les instructions DNS.

Tout push sur `main` redéploie en production. Push sur n'importe quelle autre branche → preview URL.

---

## Évolutions probables

- Ajout d'une page `/cas` avec 2-3 cas clients réels une fois disponibles
- Section "métriques" en bas du hero (nombre d'AO traités, taux de remportés) si chiffres disponibles
- Page `/blog` simple si décision de SEO content
- Lottie ou animation custom sur le H1 pour les versions ultérieures

---

© 2026 Vitruvio AO · Saad EL BABIDI · Lille

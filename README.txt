EXELVIBRA - site d'affiliation statique

1. Liens d'affiliation : ouvrez products.json et remplacez chaque "affiliate": "#" par votre lien.
2. Domaine : renseignez "siteUrl" dans products.json (ex. https://monsite.com) pour le sitemap et les balises canoniques.
3. Regenerer les pages : node build.js (Node.js requis). Les fichiers .html sont recrees a partir de products.json.
4. Deploiement : glissez le dossier dans Vercel (ou Cloudflare Pages, Netlify). Aucun build n'est requis, les .html sont deja generes.
5. Ajouter un produit : copiez un bloc dans products.json, changez le slug, puis relancez node build.js.
Derniere mise a jour : 2026-12-14 (declenchement de la mise en ligne Vercel)

6. Photos : remplissez photos.txt (une ligne par produit, code SiteStripe "Image"), puis relancez node build.js.
7. Autres boutiques : remplissez stores.txt (slug | Boutique | lien), puis relancez node build.js.

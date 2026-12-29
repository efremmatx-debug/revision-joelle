# Révision Joëlle

Un seul site pour réviser : tableau de bord, cours et soutenances, avec une identité commune (Poppins, pêche et lavande).

- `index.html` : tableau de bord (temps de révision, activité de la semaine, progression, recherche), « Mes cours », « Mes soutenances », « Soutenance n°1 ».
- `electrocinetique/` : cours d'électrocinétique (nodale et mailles), habillé avec le thème commun.
- `electrocinetique/lot-2/` : lot 2 « Haute tension » : théorèmes des circuits et régime sinusoïdal (leçons animées, laboratoires, gammes, 17 exercices, QCM). Progression séparée (préfixe `rj2:`).
- L'accueil n'affiche qu'une carte « Électrocinétique » ; elle ouvre `index.html#electrocinetique`, qui liste les deux lots (champ `grp` des cours, tableau `D.G`).
- `liaisons-mecaniques/` : « Liaisons mécaniques : lire un mécanisme » (11 liaisons en 3D, bride et étau, jeux, fiche mémo, QCM). Progression : préfixe `rjm:`. La 3D utilise `assets/three-rj.js` (sous-ensemble de Three.js r160).
- `soutenances/soutenance-1/` : `meo.html`, `mec.html`, `mat.html`, `ese.html`, `eee.html` et `mia.html` (16 questions essentielles chacun, avec une version `-complet.html`), chacun avec trois modes : Parcours (ordre du rapport), Oral blanc (minuteurs, ordre jury / inversé / du plus dur au plus simple), Pratique (exercices chronométrés).
- `assets/site.css` : design system ; `assets/track.js` : temps de révision et dernière activité (stockés sur l'appareil).

Chaque modification poussée sur `main` est mise en ligne automatiquement (GitHub Pages).

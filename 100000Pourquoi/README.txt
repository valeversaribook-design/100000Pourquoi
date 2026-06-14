SITE BONUS - Le Grand Livre des 100 000 Pourquoi (Docteur Pop)
================================================================

CONTENU
- index.html ............................ Page d'accueil (liste des 11 chapitres)
- pourquoi/chapitre-1..11/index.html .... Une page bonus par chapitre (quiz + "Le sais-tu ?")
- assets/style.css, assets/quiz.js ...... Style et moteur de quiz partages

CORRESPONDANCE AVEC LES QR CODES DU LIVRE
Les QR codes du livre pointent vers :
  https://bonus.petitgenie.fr/pourquoi/chapitre-1
  ...
  https://bonus.petitgenie.fr/pourquoi/chapitre-11
=> Heberge ce dossier a la RACINE du domaine (ex: bonus.petitgenie.fr) et les
   adresses correspondront automatiquement (chaque dossier sert son index.html).

MISE EN LIGNE (au choix)
- Vercel / Netlify : glisser-deposer le dossier, c'est tout.
- GitHub Pages : pousser le dossier dans un repo, activer Pages.
Aucune compilation, aucun serveur : ce sont des fichiers statiques.

SI TON DOMAINE EST DIFFERENT
Mets a jour les 11 QR codes du livre avec ta vraie adresse, en gardant la
structure /pourquoi/chapitre-N (je peux te les regenerer).

TEST EN LOCAL
Ouvre simplement index.html dans un navigateur, puis clique sur un chapitre.

PERSONNALISATION
- Couleurs et style : assets/style.css (variables en haut, :root).
- Questions des quiz : elles sont dans chaque page chapitre (objet window.CHAPTER).

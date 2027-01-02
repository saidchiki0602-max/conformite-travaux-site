# Journal des modifications — conformitetravaux.com

## 2 janvier 2027 — contrôle des grands titres (préparé, en attente de l'accord de Saïd)
- Nouveau contrôle à chaque mise en ligne (`controle/titres.mjs`, le même sur tous les sites du groupe) : une page nouvelle, ou un grand titre (H1) modifié, est bloqué si le titre porte une suite après le mot-clé (deux-points, question, tiret), dépasse 8 mots ou 60 caractères, ou n'a pas de phrase dessous. Méthode SaaS, étape 3 : sur une page intérieure, le H1 est le mot-clé seul.
- Aucune page ne change. Les 25 pages déjà en ligne qui ne suivent pas cette règle gardent leur grand titre (liste dans `controle/titres-connus.json`) : on ne touche pas au H1 d'une page déjà référencée.

## 31 décembre 2026 — référencement : 15 pages ajoutées, menu dépliant (Méthode SaaS)
Chantier mené avec la Méthode SaaS · Site et architecture, sur un site déjà en ligne : aucune adresse existante modifiée, aucun grand titre (H1) existant touché, design et composants conservés. Le site passe de 30 à 45 pages.
- Cible confirmée (étape 0) : le vendeur déjà en vente, à qui le notaire ou l'agence réclame un papier. Le compteur de visites le confirme : les 8 visites venues de Google sur un guide sont arrivées sur une page « pièce demandée par le notaire », aucune sur l'abri de jardin.
- Mots-clés mesurés dans Google Ads les 30 et 31 décembre (environ 200 recherches) ; volumes et raisons notés page par page dans `src/data/seo.json`.
- Les pièces : page sommaire `/pieces/` et guide « Retrouver un permis de construire ».
- Régulariser : « Permis de construire de régularisation », « Déclaration préalable de régularisation ».
- Guides par cas : « Sous-sol aménagé non déclaré », « Vente d'une maison sans permis de construire », « Maison non conforme au permis de construire ».
- Comparatifs (nouveau type de page, `/comparatif/`) : questionnaire vendeur du notaire, audit par un bureau d'études, Urbassist (prix relevés le 30 décembre 2026 sur urbassist.fr/tarifs). Chaque page dit ce que l'autre solution fait mieux.
- Fonctionnalités (nouveau type de page, `/fonctionnalites/`) : sommaire et 4 pages, écrites d'après le code de l'appli (liste des pièces, demandes et relances, lecture des documents, dossier pour le notaire). Chaque page dit ce que la fonction ne fait pas et que le dossier complet n'est pas encore ouvert.
- Menu dépliant : Pour qui, Fonctionnalités, Guides en 4 groupes (Les pièces, Régulariser, Votre cas, Comparer), sur ordinateur et téléphone.
- Accueil : bloc « Trouver votre cas » (4 liens vers les groupes) et 4 questions qui répondent aux objections du vendeur (prix, notaire, mairie sans dossier, documents).
- Encadré « Faire le test gratuit » ajouté sous la réponse courte de 13 guides qui ne l'avaient pas.
- Accroches Google des nouvelles pages écrites avec les neuf règles (situation du client, réponse promise, chiffre). Deux titres existants qui recopiaient le grand titre corrigés : extension sans permis, acheter avec travaux non déclarés.
- Correction : les relances partent après dix puis vingt jours (comme dans l'appli), et non à quinze et trente jours comme l'écrivaient la page Comment ça marche et une ligne de l'accueil.
- Le bloc de questions des nouveaux guides porte le sujet dans son titre (« Questions fréquentes sur… ») ; les anciens guides gardent « Questions fréquentes ».
- Non fait, volontairement : page « Attestation Consuel perdue ». Le site du Consuel donne deux règles contradictoires sur le duplicata (3 mois et installateur seulement, ou 10 ans) ; à vérifier, car le site et l'appli disent aujourd'hui qu'une copie se redemande au Consuel.
- À faire relire par un notaire : les 6 nouveaux guides et les 3 comparatifs.

## 31 décembre 2026 — accroches Google de deux guides
- Guide déclaration d'achèvement : titre Google « DAACT jamais déposée : que faire avant de vendre ? » (avant : « Déclaration d'achèvement de travaux non déposée ») et nouvelle description. Pourquoi : 172 affichages en 7 jours autour de la 10e place et aucun clic ; « daact jamais déposée » est la recherche visible dans la Search Console. Le grand titre de la page ne change pas.
- Guide certificat de conformité : titre Google « Certificat de conformité maison : supprimé. Que donner ? » (avant : « Certificat de conformité et vente de maison : quel papier ? ») et nouvelle description. À savoir : 94 de ses affichages sur 28 jours viennent d'une recherche sans rapport (« meusetravaux.be conformité domicile ») ; sur ses vraies recherches la page est encore entre la 40e et la 87e place.
- llms.txt mis à jour avec les deux titres.
- Cinq autres guides, même travail sur le titre Google et la description (grand titre inchangé) : factures de travaux (« Factures de travaux perdues : que donner au notaire ? »), sans dommages-ouvrage (« Vendre une maison sans dommages-ouvrage : oui, mais… »), combles (« … : peut-on vendre ? »), véranda (« … : peut-on vendre la maison ? »), régulariser (« … : délai et coût »). Pourquoi : pages dans les 20 premières places sur 28 jours, vues et jamais cliquées. Chiffres de départ et anciens titres dans le PDF « Accroches Google - tri et propositions ». À relire fin janvier.
- Non touché, volontairement : le guide attestation de non-contestation, qui a déjà des clics.

## 30 décembre 2026 — contrôle qualité commun (82 critères)
- Comptage des visites plus juste : une visite compte après un geste (doigt, souris, clavier) ou 5 secondes de page affichée, pour écarter une bonne partie des robots. Un appareil peut être exclu : adresse du site suivie de `#ne-pas-compter-partout` (tous les sites, l'un après l'autre), annulation par `#me-compter`. Les chiffres d'avant cette date ne sont pas comparables.
- Page confidentialité : lien « ne pas compter mes visites », ouvert à tous les visiteurs.
- Page confidentialité : la mesure des visites est décrite en entier (clics et lecture compris). Rien ne change dans ce qui est mesuré.
- « Recevoir ma liste » envoie la liste en PDF au visiteur, automatiquement. La demande d'adresse passe juste sous le résultat (environ cinq écrans plus haut sur téléphone).
- Page de résultat : score de nouveau visible dans le rond. Dommages-ouvrage absente : « à déclarer », plus comptée comme bloquante. Autorisation introuvable : le texte dit quoi faire si rien n'existe.
- Page confidentialité : l'envoi de la liste par Brevo est indiqué.
- Test gratuit : le message affiché après « Recevoir ma liste » ne dit plus que la liste est envoyée. Pourquoi : aucun envoi au visiteur n'existait. L'envoi automatique suit.
- Nouveau dossier `controle/`, identique sur tous les sites du groupe : fichiers, affichage dans un vrai navigateur, site publié. Les réglages du site sont dans `controle/reglages.json`.
- Nouveaux grands titres (H1) sur l'accueil, la page Guides et le guide taxe foncière, pour porter la recherche visée ; liens « En savoir plus » remplacés par un texte précis ; chiffres des étapes plus lisibles ; listes déroulantes nommées pour les lecteurs d'écran ; Bing autorisé nommément.
- Le site indique qu'il est prévu pour un fond clair, pour rester lisible quand le téléphone force le mode sombre.

## 17/12/2026
- 3 nouveaux guides pour le vendeur déjà en cours de vente : « Compromis signé : le notaire réclame un papier de travaux », « Certificat de conformité et vente de maison : quel papier ? », « Attestation décennale introuvable avant la vente : que faire ». Pourquoi : attirer des vendeurs qui ont un besoin urgent (futurs clients), pas des curieux. Faits vérifiés sur Légifrance, Service-Public, notaires.fr, réponse ministérielle du 28/05/2020.
- Ajoutés au sitemap, à llms.txt et à seo.json ; liés depuis la page Vendeur et depuis 4 guides (déclaration d'achèvement, attestation de non-contestation, factures, dommages-ouvrage).
- Téléphone : les tableaux des guides s'affichent en fiches (une ligne = un bloc) au lieu de déborder à droite. Concerne les 5 tableaux du site.
- Non fait, volontairement : guide assainissement (l'appli ne traite pas cette pièce), guide terrasse (attire surtout des curieux, comme l'abri de jardin).

## 15/12/2026
- Appels à l'action : barre fixe en bas d'écran sur téléphone, sur toutes les pages (bouton « Faire le test gratuit »). Pourquoi : le bouton du menu est caché sur mobile, aucun appel à l'action n'était visible pendant la lecture des pages longues (jusqu'à 20 écrans). Bouton en haut des pages Tarifs, Comment ça marche et Guides ; encadré « Votre cas n'est pas dans la liste ? » sur la liste des guides (elle n'avait aucun bouton).
- Réseaux sociaux mis en avant : bandeau « Suivez … » en haut du pied de page, sur toutes les pages, avec boutons Facebook et LinkedIn. Liens ajoutés aux données lues par Google (sameAs).
- Nouveaux guides : « Vendre sa maison sans dommages-ouvrage ni décennale » et « Factures de travaux et vente de maison : quoi réunir ». Pourquoi : questions réelles de vendeurs (le site apparaît déjà sur « vendre maison sans décennale »). Ajoutés au sitemap et à llms.txt ; liés depuis « Vendre une maison construite soi-même » et « Acheter une maison avec travaux non déclarés ».
- Référencement : encadré « Vous vendez la maison ? » (test gratuit + lien page vendeur) sous la réponse courte de 5 guides : abri de jardin, taxe foncière, combles, garage, façade. Pourquoi : 44 des 58 recherches où le site apparaît parlent d'abri de jardin ; on ramène ce trafic vers la vente sans toucher aux titres.
- Liens internes : le guide abri renvoie désormais vers les guides vendeur (extension, véranda, prescription) et vers « Vendre une maison avec des travaux non déclarés ».
- Référencement : description de la page Guides ramenée sous 155 caractères.
- Contrôle automatique : une description de plus de 155 caractères bloque désormais la mise en ligne.
- Design : fond rayé retiré du haut de page ; titre raccourci (« Vendre une maison après travaux, sans blocage chez le notaire. ») pour que le bouton du test soit visible sans défiler ; prix vendeur « 349 € » remis sur sa propre ligne.
- Réassurance : bloc « Qui est derrière » sur l'accueil, ligne légale en pied de page (SASU, capital, SIREN, RCS, sans la commune).
- Mentions légales complétées : capital, numéro RCS, TVA (alignées sur Travaux Sans Piège et Claré).
- Retiré : la phrase « un dossier commencé dans l'une se retrouve dans les autres » (pas en place) et le nom MOEpilote (renommé).
- Vidéo de 32 secondes (exemple du test et de son résultat, sans son) ajoutée sous « Ce que vous y gagnez ».
- Non fait : ouverture de la vente, avis, téléphone, médiateur.

## 14/12/2026
- Guide « Véranda ou piscine non déclarée » recentré sur la véranda (même adresse) ; la partie piscine renvoie au guide Piscine.
- Nouveaux guides : « Attestation de non-contestation de conformité et vente » et « Travaux sans permis : prescription de 6 ou 10 ans et vente ». Ajoutés au plan du site, à llms.txt et aux liens « À lire aussi ».
- « À lire aussi » en bas de chaque guide : liens choisis par sujet voisin au lieu des 3 premiers guides de la liste. Chaque guide reçoit maintenant au moins 3 liens depuis le site (5 guides n'en avaient qu'un : garage, combles, abri, piscine, fenêtres).
- Search Console : validation lancée le 11/12 pour les 8 pages « détectées, non indexées ».

## 11/12/2026
- Les 21 pages utiles envoyées à Bing Webmaster.

## 10/12/2026
- Accueil allégé (1 991 → 1 088 mots visibles), 11 pièces vérifiées dépliables, listes des offres corrigées sur téléphone.
- Mesure sans cookie : profondeur de lecture, sections vues, clics vers les autres pages.

# FeydaLink — Prototype de démonstration

## Lancement local

Prérequis : Node.js 18 ou plus récent. Aucune dépendance à installer.

```bash
cd FeydaLink_Nouveau
node server.js
```

Ouvrir http://localhost:3000. Arrêter le serveur avec Ctrl+C.

## Démonstration

- Choisir FR, EN, عربي ou عربي+FR dans la barre supérieure ; l’arabe utilise une mise en page RTL.
- L’assistant en bas de l’écran répond à des intentions prédéfinies en français, anglais et arabe / quelques expressions en darija. La base `knowledge.js` contient des réponses préparées en français, anglais et arabe sur le marketing, les compétences, le freelancing et l’e-commerce, avec des liens vers des ressources officielles. Il distingue les intentions connues, conserve temporairement les filtres pour les questions de suivi, accepte les choix textuels et numérotés dans le test, et filtre les fournisseurs et missions d’exemple ; il ne recherche pas sur Internet et n’est pas un modèle d’IA.
- Dans Compétences & Test, choisir un domaine puis « Proposer mes services » ou « Apprendre ». Le premier parcours débloque un formulaire de profil démo à 80 % ; le second classe le niveau et suggère des formations fictives. Changer de langue redémarre le test.
- Les autres onglets montrent l’annuaire, les missions, le BPP imprimable, les offres, les messages et le journal d’événements.

## Limites importantes

Tout est simulé : profils, annonces, formations, examen (5 questions par domaine), inscription, vérification d’identité, messages, paiements et journal d’événements. Aucune donnée n’est envoyée ni conservée sur un serveur, aucune véritable certification ni vérification CNRC/KYC n’est effectuée, aucun paiement n’est encaissé, et aucun événement n’est envoyé à GA4. Les données saisies disparaissent au rechargement ; la langue choisie reste dans le navigateur. Ne pas saisir de données personnelles réelles. Les tarifs, seuils et résultats sont des hypothèses à valider. Ce prototype ne doit pas être utilisé comme système de qualification ou de production sans backend sécurisé, validation humaine, banques d’épreuves robustes et conformité juridique.

## Sources et limites de la base de connaissances

Fiches rédigées à partir de sources publiques consultées lors de la création :
- ANAE — conditions d’éligibilité et liste des activités : https://anae.dz/fr/
- Google Analytics Academy : https://support.google.com/analytics/answer/15440208?hl=en
- Search Console et Google Analytics : https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
- SEO : https://developers.google.com/search/docs
- Commerce électronique, loi 18-05 : https://www.commerce.gov.dz/fr/actualites/la-loi-relative-au-commerce-electronique-fixant-les-regles-generales-du-commerce-electronique-des-biens-et-des-services
- Figma pour débutants : https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025
- MDN Learn : https://developer.mozilla.org/en-US/docs/Learn_web_development

Les réponses sont préparées et ne font pas de recherche web en direct. Les prix, conditions, liens et exigences juridiques peuvent évoluer ; à vérifier sur les sites officiels. Une partie des conseils généraux du chatbot relève de recommandations pratiques et non de promesses de résultats. Pour couvrir réellement des questions imprévues, une version future devra connecter un modèle de langage côté serveur avec base documentaire, citations, garde-fous, confidentialité et évaluation continue.

Test optionnel (Python Playwright et navigateur Chromium requis ; serveur déjà lancé) :
`python tests/test_chat.py` ; on peut définir `FEYDA_BASE_URL` pour un autre port.

## Identité et mode de présentation

Cette archive est une reconstruction de la version claire depuis les fichiers disponibles et la feuille de styles fournie. La palette suit le code transmis ; le logo réseau a été redessiné d'après une capture et n'est pas le fichier original du projet Canva. Le mode « عربي+FR » ajoute une traduction française aux textes d'interface reconnus ; les réponses libres et certains textes dynamiques ne sont pas traduits automatiquement.

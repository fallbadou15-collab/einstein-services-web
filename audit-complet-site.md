# Audit complet du site Einstein Services

**Date :** 28 novembre 2026
**Périmètre :** 55 pages HTML principales, scripts JavaScript, feuilles de style, images, vidéos, PDF, liens internes, formulaires, SEO et traductions

## Résumé

La structure technique générale est solide : toutes les pages HTML principales répondent en local avec un statut HTTP 200, aucun lien local vers une page ou ressource présente dans le dépôt n’est cassé, tous les fichiers JavaScript externes passent une vérification syntaxique, et aucun lien externe utilise HTTP au lieu de HTTPS.

Le site n’est toutefois pas prêt pour une publication officielle complète tant que les données commerciales, juridiques et les fonctions annoncées ne sont pas validées.

## Priorité 1 — bloquants avant mise en production

### 1. Le domaine officiel n’est pas confirmé

- Le site publie actuellement `einstein-services.com` et `contact@einstein-services.com`.
- Le cahier original mentionne `einsteinservicesvoyages.com` et `contact@einsteinservicesvoyages.com`.
- Les deux noms/coûteaux ne doivent pas coexister dans les publications officielles.

**Action :** désigner une seule origine de domaine, e-mail et redirection officielle.

### 2. Les informations juridiques sont incomplètes

Les mentions légales indiquent explicitement que les informations suivantes doivent être ajoutées : dénomination juridique exacte, forme juridique, adresse du siège social et numéros d’immatriculation.

**Action :** faire fournir et valider ces données avant publication.

### 3. Le rendez-vous en ligne est annoncé mais non intégré

- La page contact promet une prise de rendez-vous en ligne dans ses métadonnées.
- La section affichée précise que les modalités et le lien sont à confirmer.
- Aucun calendrier connecté n’est présent.

**Action :** intégrer un outil approuvé ou retirer la promesse de prise de rendez-vous en ligne jusqu’à l’intégration.

### 4. Le formulaire ne crée pas une demande enregistrée

Les formulaires français et anglais servent seulement à ouvrir WhatsApp avec un message prérempli.

- Aucun dossier, adresse de réception serveur, CRM ou base de données n’est établi.
- Le site ne peut pas confirmer que Einstein Services a reçu la demande.
- Les formulaires peuvent échouer si WhatsApp est bloqué ou absent.

**Action :** intégrer un véritable canal de réception ou rendre définitivement explicite que le visiteur doit lui-même envoyer le message.

### 5. Les tests d’orientation et d’éligibilité ne sont pas validés

Les résultats actuels sont clairement présentés comme indicatifs, ce qui est prudent.

Il reste à valider : critères, seuils, poids des réponses, sources officielles, dates, pays concernés, conduite du résultat et conséquences commerciales.

**Action :** obtenir une validation écrite de l’agence avant de présenter des résultats comme adaptés ou prioritaires.

### 6. Les informations commerciales et les tarifs ne sont pas finalisés

Plusieurs pages mentionnent des modalités à confirmer, notamment pour l’AVI, les frais, les visas, les partenaires et les délais.

**Action :** retirer toute donnée non validée ou l’étiqueter comme provisoire avec une date de vérification.

## Priorité 2 — problèmes importants

### 1. Les chiffres statistiques ne sont pas datés ni sourcés

La page d’accueil affiche environ 500 étudiants accompagnés en France, plus de 50 au Canada et plus de 100 en Europe.

**Action :** indiquer la période, la définition du compteur et l’autorité qui l’a validé. Révision périodique recommandée.

### 2. Les dates officielles doivent être centralisées

Les destinations, formulaires, actualités et guides contiennent des calendriers détaillés. Certains sont déjà datés pour 2026/2027.

**Action :** maintenir une table des dates de référence avec source officielle, date de vérification et responsable.

### 3. Les partenaires doivent être validés publiquement

Les logos et partenariats apparaissent sur plusieurs pages. Tous les accords, droits d’utilisation et descriptions ne sont pas démontrés dans le dépôt.

**Action :** obtenir les autorisations écrites avant les nouvelles publications ou conserver uniquement les partenaires confirmés.

### 4. L’hébergement est déclaré mais pas vérifié

Les mentions légales indiquent OVHcloud comme hébergeur, sans confirmation du compte, du contrat ou de l’adresse exacte.

**Action :** confirmer l’hébergeur réel, le propriétaire du compte, les sauvegardes, le certificat SSL et le support.

### 5. Les pages anglaises ne sont pas toutes homogènes

La correspondance globale existe pour les principales pages, mais certaines rubriques secondaires utilisent des traductions réduites, différents libellés ou des liens linguistiques partiels.

**Action :** établir une matrice FR/EN et ne publier qu’une traduction validée.

### 6. Les témoignages et avis doivent être documentés

Des témoignages écrits, photos et 17 vidéos sont publiés ou référencés.

**Action :** conserver les autorisations, l’identité autorisée de publication, les conditions d’usage, les versions floutées ou masquées, et éviter toute revendication non vérifiable.

### 7. Le chatbot Nafi reste basique

Le chatbot utilise des réponses locales prédéfinies par mots-clés. Il n’effectue pas de suivi CRM, ne conserve pas les conversations dans une base administrable et ne doit pas être présenté comme une IA conversationnelle avancée.

**Action :** maintenir sa portée limitée et enregistrer toute évolution vers une IA externe dans le cahier de protection des données.

### 8. La politique de confidentialité nécessite une donnée opérationnelle exacte

La politique décrit les données possibles, mais ne précise pas clairement l’infrastructure réelle, les destinataires, les durées de conservation, les traitements, les cookies ou un DPO/référent complet.

**Action :** compléter après inventaire technique des cookies, formulaires, WhatsApp, Google Maps, analytics et services tiers.

## Priorité 3 — améliorations techniques

### 1. Ajouter des descriptions d’images plus précises

Plusieurs images décoratives disposent d’alternatives génériques. Les images du bureau peuvent être descriptives sans exposer inutilement les personnes.

**Action :** distinguer clairement les images décoratives des images porteuses d’information.

### 2. Vérifier tous les principaux parcours au clavier

Les éléments principaux semblent accessibles, mais les menus, modales, carrousel, filtres dynamiques et vidéos doivent être testés au clavier, au zoom 200 % et avec un lecteur d’écran.

**Action :** exécuter une recette WCAG 2.2 niveau AA.

### 3. Optimiser les médias lourds

Les vidéos et certaines captures sont susceptibles d’augmenter fortement le poids des pages.

**Action :** générer des versions WebM/H.264 optimisées, utiliser l’affichage en lazy loading et ajouter des miniatures. Ne pas charger toutes les vidéos simultanément.

### 4. Retirer les copies obsolètes de `docs`

Le dossier `docs` contient plusieurs versions de pages anciennes ou alternatives qui ne sont pas incluses dans la liste principale.

**Action :** confirmer quelles copies doivent rester publiques et empêcher leur indexation si elles ne constituent pas des URL officielles.

### 5. Vérifier les pages secondaires

`destination-pays.html`, `destination-pays-en.html`, `blog.html`, `blog-en.html`, `guides.html` et `actualites.html` sont moins uniformes que les pages principales.

**Action :** vérifier leurs métadonnées, titres, menus, pied de page, liens linguistiques et balises de suivi.

### 6. Normaliser les URL

Le sitemap utilise uniquement `einstein-services.com`, tandis que plusieurs documents utilisent encore l’ancien nom de domaine.

**Action :** choisir le domaine canonique et mettre en place toutes les redirections avec/sans `www`, ancien domaine vers nouveau domaine et pages supprimées vers les pages pertinentes.

### 7. Réduire les scripts multiples

Plusieurs pages chargent à la fois `code.js`, `chatbot.js`, `site-header.js`, `site-ui.js` ou des scripts intégrés proches.

**Action :** maintenir un inventaire des dépendances, supprimer les scripts inutilisés sur certaines pages et éviter les messages d’erreur liés aux éléments absents.

### 8. Ajouter une surveillance opérationnelle

Le site ne dispose pas, dans le dépôt vérifié, d’une surveillance visible de disponibilité, erreur de formulaire, certificat, lien brisé ou perte de service tiers.

**Action :** mettre en place des sauvegardes, une alerte de certificat, un contrôle périodique des formulaires/WhatsApp, un suivi des erreurs et une procédure de restauration.

## Points qui vont bien

1. Les 55 pages HTML racine répondent toutes en HTTP 200 sur le serveur local.
2. Aucun lien local vers une page ou ressource présente dans le dépôt n’est cassé.
3. Les 10 fichiers JavaScript externes principaux passent la vérification syntaxique.
4. Aucun lien externe détecté n’utilise HTTP au lieu de HTTPS.
5. La navigation principale existe en français et anglais.
6. Les menus mobiles, cartes destinations, filtres d’établissement/formations, services et témoignages sont intégrés.
7. Le formulaire WhatsApp explique qu’un envoi doit être confirmé dans WhatsApp.
8. Les liens WhatsApp sont encodés et les coordonnées principales sont globalement cohérentes.
9. Les mentions légales disposent déjà d’une section claire sur les informations à compléter.
10. Les tests d’éligibilité et d’orientation affichent leurs limites.
11. Le cahier des charges couvre désormais les phases, responsabilités, maintenance, changements mineurs/majeurs et devis.
12. La galerie de l’agence contient les anciennes vues et les nouvelles photos, les fichiers sont lisibles.

## Priorité de correction recommandée

1. Confirmer domaine, e-mail, coordonnées, hébergement et identité juridique.
2. Supprimer ou remplacer les prises de rendez-vous annoncées sans outil connecté.
3. Décider le modèle réel de réception des demandes.
4. Valider tous les tarifs, frais, partenaires, dates et critères.
5. Compléter les mentions légales, la confidentialité et les autorisations de témoignages.
6. Finaliser les traductions françaises/anglais.
7. Optimiser les médias et effectuer une vraie recette navigateur/mobile/accessibilité.
8. Mettre en place les sauvegardes, redirections, analyses et surveillance.

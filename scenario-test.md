# Scénario de test de bout en bout

Un seul testeur joue les deux rôles.
Le Mac sert de coach : le site /coach.
L'iPhone sert de coaché : la page de démarrage, puis l'appli /.
Compte 1 h pour la partie du jour J. Certaines étapes demandent d'attendre le lendemain : elles sont marquées « J+1 ».

## Avant de commencer

1. Demande qu'on ajoute ton adresse e-mail aux adresses coach. Ouvre le lien coach reçu sur le Mac et choisis ton mot de passe.
2. Vérifie qu'il reste une place : 5 coachés au plus. Le coaché de test prend une place. S'il n'en reste pas, mets un vrai accès en pause avant, ou attends.
3. Prends une adresse e-mail de test, différente de ton adresse coach. Exemple : ton.adresse+test@gmail.com.
4. Sur l'iPhone, garde WhatsApp ouvert avec ton vrai numéro. C'est lui qu'on mettra dans le questionnaire.
5. Appelle le coaché de test « Test » suivi de ton prénom. Il apparaîtra dans la liste de Livio : préviens-le.

## Partie 1 : le futur coaché (page de démarrage)

1. Mac : je clique « Nouveau coaché ». Je colle 3 lignes de notes, je mets le prénom, l'e-mail de test, une date de début, puis « Créer la fiche ».
   → Mac : une fenêtre propose « Copier pour WhatsApp ». Le message contient le lien /demarrer/….
2. Mac : je copie le message et je me l'envoie sur WhatsApp.
   → iPhone : j'ouvre le lien. Je vois « Salut <prénom>. » et « Pour démarrer ».
3. iPhone : je remplis les 5 parties du questionnaire. Dans « Te joindre », je mets mon vrai numéro WhatsApp. Je finis par « Envoyer à Livio ».
   → iPhone : écran « C'est tout bon ». Il dit que la séance test arrivera sur cette page.
   → Mac : dans Aujourd'hui, une tâche « Préparer la séance test » apparaît pour ce coaché. Sa fiche montre ses réponses, et ce qu'il a corrigé par rapport aux notes.
4. Si le contrat est demandé : iPhone, je tape mon nom et j'accepte.
   → Mac : la fiche de l'arrivée montre « Accepté le … ».
5. Si le paiement est demandé : iPhone, j'appuie « C'est fait, j'ai payé ».
   → Mac : une tâche « Paiement » apparaît. J'appuie sur « … € reçus ».
   → iPhone : je recharge la page. Le paiement dit « Reçu par Livio ».
6. Mac : j'ouvre la tâche « Préparer la séance test ». Je garde ou change les exercices. J'appuie « Envoyer à <prénom> ».
   → Mac : le message dit « Séance test envoyée. <prénom> la trouve sur sa page de démarrage. Son lien est copié ».
   → Mac : je colle le lien sur WhatsApp, à moi-même.
   → iPhone : je rouvre le même lien /demarrer/…. Je vois « Ta séance test » avec les exercices, les dosages et le pourquoi.
   Point clé : la séance test n'est jamais dans l'appli. Elle est sur la page de démarrage.
7. iPhone : j'appuie « J'ai fait la séance », je réponds aux questions, puis « Envoyer à Livio ».
   → iPhone : « Merci, <prénom>. Livio prépare ton programme. »
   → Mac : une tâche « Créer le programme » apparaît. Elle montre mon ressenti, ce que j'ai aimé, la difficulté, mon mot.
8. Mac : j'appuie « Créer le programme ».
   → Mac : le message dit de créer la fiche de coaché, puis le programme. Rien d'autre ne se crée à ce moment.

## Partie 2 : il devient coaché

9. Mac : dans la fiche de l'arrivée, menu ⋯ puis « Créer sa fiche de coaché ».
   → Mac : il passe dans les coachés. Le lien de son appli est copié.
   → Mac : sa fiche montre son e-mail, son numéro, ses objectifs, son matériel.
10. Mac : je colle le lien de l'appli sur WhatsApp, à moi-même.
    → iPhone : l'ancien lien /demarrer/… dit maintenant « Ce lien ne marche plus » et renvoie vers le lien de l'appli. C'est normal.
11. iPhone : j'ouvre le lien de l'appli dans Safari. Puis Partager, « Sur l'écran d'accueil ».
    → iPhone : l'appli s'ouvre sur « Salut <prénom>. » sans mot de passe.
    → iPhone : je ferme l'appli et la rouvre le lendemain : je suis toujours connecté.
    Le lien ne sert qu'une fois : 24 h après sa 1re ouverture, il ne marche plus ailleurs.
12. iPhone : dans « À voir », je vois « Ton point du mois ». C'est le 1er : mes photos de départ.
    → iPhone : j'envoie les 3 photos.
    → Mac : une tâche « Point du mois » apparaît, avec mes 3 photos. J'écris un retour et j'envoie.
    → iPhone : le retour arrive sur WhatsApp. Il n'est pas dans l'appli.

## Partie 3 : le programme et les séances

13. Mac : fiche du coaché, onglet Programme. Je crée la Séance A avec 3 exercices, puis j'enregistre.
    → iPhone : je rouvre l'appli. En bas : « Commencer la Séance A ».
14. Mac : onglet Programme, menu ⋯ d'un exercice, j'ajoute un mot (texte ou vidéo).
    → iPhone : dans la séance, cet exercice montre le mot de Livio. Aucune notification : c'est normal.
15. iPhone : j'appuie « Commencer la Séance A ».
    → Mac : la séance passe « en cours » sur sa fiche.
16. iPhone : je note mes séries. Je filme une série pour Livio. Je finis la séance et je remplis le retour.
    → Mac : dans Aujourd'hui, une tâche pour cette séance apparaît : séries, ressenti, vidéo.
17. Mac : j'ouvre la tâche, je fais le retour (une vidéo ou un texte), puis j'envoie.
    → iPhone : un message WhatsApp avec un lien arrive.
    → iPhone : dans l'appli, « À voir » montre « Retour vidéo sur ta Séance A ». Je l'ouvre.
    → Mac : la review est marquée vue.
18. J+1. iPhone : « Des courbatures depuis la Séance A ? » apparaît dans « Pour Livio ». Je réponds.
    → iPhone : la réponse reste modifiable sous la cloche, 7 jours.
    → Mac : aucun écran direct. La réponse remonte dans son bilan de la semaine (étape 23) et dans le dossier lu par ChatGPT (étape 30).
19. iPhone : frise des jours, « Jours off ». Je marque 2 jours.
    → Mac : un bandeau sur sa fiche montre ses jours off.

## Partie 4 : nourriture, questions, bilan

20. iPhone : onglet Assiettes, j'ajoute un repas en photo. Je réponds aux 2 questions du journal.
    → Mac : fiche, onglet « Nourriture & sommeil » : le repas et le journal sont là. Aucune tâche dans Aujourd'hui : il faut aller voir.
21. Mac : sur ce repas, je mets 👍 et un mot.
    → iPhone : onglet Assiettes, sous la photo : 👍 et le mot de Livio.
22. Mac : fiche, Aperçu, calendrier. Je clique sur aujourd'hui et j'ajoute 2 questions.
    → iPhone : dans « Pour Livio », la carte des questions apparaît. Je réponds.
    → Mac : le calendrier de sa fiche montre mes réponses ce jour-là. Aucune tâche dans Aujourd'hui.
23. Fin de sa 1re semaine. iPhone : « Ton bilan de la semaine » apparaît dans « À voir ». Je le fais.
    → Mac : une tâche « Bilan » apparaît dans Aujourd'hui.

## Partie 5 : WhatsApp

24. iPhone : j'écris « Test réception » sur WhatsApp au numéro de l'appli (celui de Livio).
    → Mac : un point vert sur sa fiche. Onglet Messages : mon message est là.
    → Si mon message n'apparaît pas : Réglages, WhatsApp, « numéros inconnus ». Je le rattache à la fiche de test.
25. Mac : fiche, onglet Messages, j'écris « Test envoi » et j'envoie, dans les 24 h après mon message.
    → iPhone : le message arrive sur WhatsApp.
26. Mac : si 24 h sont passées sans message de ma part, j'écris quand même.
    → Mac : le site dit qu'un modèle le prévient, ou que le message attend ma réponse.
    → iPhone : je réponds. Le message en attente arrive.
27. Mac : si le site dit « Pas parti », rien n'est arrivé. WhatsApp n'est pas branché, ou le numéro manque (Réglages, WhatsApp). L'appli ne montre pas les messages de Livio.

## Partie 6 : ChatGPT

28. Mac : Réglages, ChatGPT. Je copie l'adresse et j'affiche un code.
29. ChatGPT sur ordinateur : j'ajoute un serveur MCP avec cette adresse, authentification OAuth. Sur la page qui s'ouvre, je tape le code.
    → Mac : Réglages, ChatGPT dit « connecté ». Le journal des appels se remplit.
30. ChatGPT : je demande « Liste mes coachés », puis « Le dossier de Test <prénom> ».
    → ChatGPT : il cite mes vraies réponses : séance, repas, courbatures.
31. ChatGPT : je demande « Prépare un message WhatsApp pour Test <prénom> ».
    → Mac : une tâche « Message de ton ChatGPT » apparaît dans Aujourd'hui. Rien n'est parti.
    → Mac : je valide.
    → iPhone : le message arrive sur WhatsApp.
32. ChatGPT : je demande de remplacer un exercice de la Séance A.
    → Mac : une tâche « Programme revu par ton ChatGPT » apparaît. Je valide.
    → iPhone : la Séance A montre le nouvel exercice.
33. ChatGPT : je demande de mettre à jour le journal de suivi de Test <prénom>.
    → Mac : fiche, onglet Suivi : les nouvelles lignes sont là. La tâche « Mettre à jour le suivi » se coche seule.
34. ChatGPT : « Enregistre une note sur Test <prénom> ».
    → La note ne s'affiche pas sur le site. ChatGPT la retrouve dans le dossier du coaché. C'est voulu.

## Partie 7 : la fin

35. Mac : fiche, Aperçu, Accès, « Mettre en pause ».
    → iPhone : l'appli dit « Ton accès est en pause ».
    → Mac : une place se libère.
36. Note chaque écart : l'étape, ce que tu as fait, ce que tu as vu, une capture des deux écrans.

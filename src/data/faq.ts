import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';

export const globalFaq = [
  {
    q: 'Quelles formations propose Intégrale Academy ?',
    a: 'Intégrale Academy forme aux métiers de la sécurité privée, de la protection rapprochée, de la sécurité incendie et du transport de personnes. Vous pouvez par exemple préparer l’APS pour travailler dans la surveillance, l’A3P pour la protection de personnes, le DESP pour diriger une entreprise de sécurité ou l’examen de chauffeur VTC.\n\n' +
      'Le catalogue rassemble aussi sept spécialités de BTS en alternance. Si vous visez une poursuite d’études, les fiches des bachelors, mastères et titres professionnels indiquent leur statut. Le planning permet de distinguer les parcours déjà programmés et les formations annoncées pour une prochaine rentrée.',
    links: [
      { href: '/formations-securite', label: 'Les métiers de la sécurité' },
      { href: '/vtc', label: 'La formation chauffeur VTC' },
      { href: '/bts', label: 'Nos sept BTS en alternance' },
    ],
  },
  {
    q: 'Quelle formation choisir pour devenir agent de sécurité privée ?',
    a: 'Pour exercer des missions de surveillance et de gardiennage, choisissez le titre à finalité professionnelle d’agent de prévention et de sécurité, le TFP APS. À Puget-sur-Argens, le parcours comprend 175 heures réparties entre apprentissage à distance et cours au centre de formation. Vous travaillez notamment l’accueil, le contrôle d’accès, la prévention des incidents et la rédaction de comptes rendus.\n\n' +
      'Avant de choisir une session, faites vérifier votre situation auprès du Conseil national des activités privées de sécurité (CNAPS). Selon votre dossier, une autorisation d’entrée en formation est à obtenir. Après la réussite au titre, la carte professionnelle correspondant à l’activité est nécessaire pour exercer.',
    links: [
      { href: '/formations-securite/aps', label: 'Découvrir la formation APS' },
    ],
  },
  {
    q: 'Comment se former aux métiers de la sécurité incendie ?',
    a: 'Le SSIAP 1 prépare au métier d’agent de sécurité incendie, le SSIAP 2 à l’encadrement d’une équipe et le SSIAP 3 à la direction d’un service. Si vous débutez et souhaitez travailler dans un établissement recevant du public, commencez par regarder le programme du SSIAP 1. Si vous visez l’encadrement, consultez les conditions d’accès propres au niveau visé.\n\n' +
      'Vous êtes déjà diplômé ? Indiquez à l’école votre niveau, la date de votre dernier diplôme ou recyclage et vos périodes d’activité. Ces éléments servent à déterminer si vous relevez d’un recyclage ou d’une remise à niveau et à choisir la session correspondante.',
    links: [
      { href: '/formations-securite/ssiap-1', label: 'SSIAP 1 · Agent' },
      { href: '/formations-securite/ssiap-2', label: 'SSIAP 2 · Chef d’équipe' },
      { href: '/formations-securite/ssiap-3', label: 'SSIAP 3 · Chef de service' },
    ],
  },
  {
    q: 'Quelle formation suivre pour travailler dans la protection rapprochée ?',
    a: 'Le parcours A3P prépare au titre à finalité professionnelle d’agent de protection physique des personnes, un métier également appelé agent de protection rapprochée (APR). La formation se déroule en présentiel à Puget-sur-Argens et compte 328 heures hors examen. Elle porte notamment sur le cadre juridique de la profession, la communication au sein d’une équipe et la relation avec le client.\n\n' +
      'Consultez les différentes périodes d’une même session pour organiser votre disponibilité. Avant l’entrée, l’école vérifie notamment votre situation auprès du CNAPS et votre compréhension du français. Si vous venez de loin, demandez en même temps les disponibilités du dortoir proposé sur réservation.',
    links: [
      { href: '/formations-securite/a3p-apr', label: 'Découvrir la formation A3P / APR' },
    ],
  },
  {
    q: 'Comment préparer un projet de direction d’entreprise de sécurité ?',
    a: 'Le DESP prépare à la création, à la reprise ou à la direction d’une entreprise de sécurité privée. La formation initiale compte 245 heures, dont 175 à distance et 70 au centre de formation. Elle permet de travailler le pilotage de l’activité, la gestion, le suivi des équipes et la relation avec les clients.\n\n' +
      'Si vous exercez déjà ces responsabilités, la validation des acquis de l’expérience (VAE) peut convenir. Pour comparer les deux voies, préparez quelques exemples de décisions que vous avez prises et de documents que vous avez produits, comme un planning, une proposition commerciale ou un tableau de suivi. L’école pourra apprécier avec vous leur lien avec les compétences du titre.',
    links: [
      { href: '/despvaeouinitial', label: 'Comparer les deux voies DESP' },
      { href: '/vaedirigeant', label: 'Comprendre la VAE dirigeant' },
    ],
  },
  {
    q: 'Que comprend la formation chauffeur VTC tout inclus ?',
    a: 'L’offre complète à 1 500 € prévoit une préparation individualisée de 105 heures estimées. Après la finalisation de l’inscription, vous accédez aux cours de théorie en ligne, aux quiz corrigés et aux annales. Le livre est envoyé par courrier et la conduite se prépare en présentiel avec un formateur sur la Côte d’Azur.\n\n' +
      'Les frais d’examen et la mise à disposition du véhicule à double commande pour l’épreuve pratique sont inclus dans cette formule. Sur la fiche VTC, chaque semaine d’examen théorique est associée à une date limite d’inscription en formation et à une semaine d’examen pratique. Votre convocation fixe votre rendez-vous d’examen.',
    links: [
      { href: '/vtc#formule', label: 'Voir la formule VTC tout inclus' },
      { href: '/vtc#examen', label: 'Comprendre l’examen VTC' },
    ],
  },
  {
    q: 'Quels BTS peut-on préparer en alternance ?',
    a: 'Le catalogue présente sept spécialités. Le BTS Management opérationnel de la sécurité (MOS) prépare à l’encadrement en sécurité, le BTS Management commercial opérationnel (MCO) à l’activité d’un point de vente et le BTS Négociation et digitalisation de la relation client (NDRC) à la vente et au suivi commercial sur plusieurs canaux.\n\n' +
      'Le BTS Commerce international (CI) porte sur les échanges avec l’étranger, le BTS Professions immobilières (PI) sur la transaction et la gestion immobilières, le BTS Comptabilité et gestion (CG) sur le suivi comptable et le BTS Gestion de la PME (GPME) sur la gestion quotidienne d’une entreprise. Consultez la fiche du diplôme puis vérifiez auprès d’Aurélie BAYARD-CHAUSSEZ, Responsable des BTS, les promotions et modalités proposées pour votre rentrée.',
    links: [
      { href: '/bts#formations-bts', label: 'Découvrir et comparer nos sept BTS' },
    ],
  },
  {
    q: 'Peut-on suivre les cours de BTS à distance ?',
    a: 'Oui, des BTS peuvent être suivis en visioconférence en direct. Vous retrouvez la classe et les formateurs sur les créneaux de cours prévus au calendrier. Vous pouvez ainsi rester dans votre région tout en préparant le diplôme, si la modalité à distance est proposée pour la promotion choisie.\n\n' +
      'Les périodes en entreprise font partie du contrat d’alternance, y compris lorsque vous suivez les cours depuis chez vous. Avant de candidater, comparez les semaines d’école et d’entreprise avec votre employeur, vérifiez vos disponibilités pour les cours en direct et consultez les modalités d’examen propres au diplôme.',
    links: [
      { href: '/bts', label: 'Voir les modalités de nos BTS' },
      { href: '/financements#alternance', label: 'Comprendre l’alternance' },
    ],
  },
  {
    q: 'Où se déroulent les formations ?',
    a: 'Le campus de la Côte d’Azur se trouve au 54 chemin du Carreou, à Puget-sur-Argens (83480). Il accueille notamment les formations APS, A3P et SSIAP ainsi que des cours de BTS. Pour le VTC, la théorie est accessible en ligne et les temps de conduite sont organisés dans les secteurs de Nice, Cannes, Fréjus ou Toulon selon la session.\n\n' +
      'Pour le DESP, le planning permet de choisir le lieu du présentiel parmi les sessions publiées à Puget-sur-Argens ou à Paris, au 34 rue Poissonnière (75002). Avant de réserver un trajet, repérez séparément les dates à distance, les journées au centre de formation et le lieu indiqué pour votre examen.',
    links: [
      { href: '/ecole', label: 'Découvrir notre école et nos implantations' },
      { href: '/planning', label: 'Voir les lieux des prochaines sessions' },
    ],
  },
  {
    q: 'Comment financer ma formation ?',
    a: 'Commencez par votre situation. Salarié, vous pouvez vérifier vos droits sur Mon Compte Formation et vous renseigner auprès de votre employeur. Demandeur d’emploi, présentez le projet à votre conseiller France Travail. En apprentissage, les frais pédagogiques s’inscrivent dans le financement du contrat conclu avec l’entreprise.\n\n' +
      'Avec l’intitulé du parcours et la session souhaitée, l’école peut fournir le programme et un devis. Comparez le prix, le montant confirmé par chaque financeur et l’éventuel reste à payer avant de vous engager. Si vous financez personnellement votre formation, demandez quelles modalités de règlement sont proposées pour ce parcours.',
    links: [
      { href: '/financements', label: 'Explorer les solutions de financement' },
      { href: '/financements#cpf', label: 'Se renseigner sur le CPF' },
      { href: '/financements#france-travail', label: 'Préparer une demande France Travail' },
    ],
  },
  {
    q: 'Où trouver les prochaines dates, les durées et les tarifs ?',
    a: 'Dans le planning, filtrez par formation et par lieu, puis ouvrez la session qui vous intéresse. La fiche permet de repérer la période à distance, les dates de présence au centre de formation et la date d’examen lorsqu’elle est publiée. Pour le VTC, le calendrier indique des échéances d’examen, tandis que la préparation théorique peut commencer dès la finalisation de l’inscription.\n\n' +
      'La page de formation précise le volume d’heures et le tarif présenté pour le parcours. Si vous hésitez entre deux sessions, communiquez-nous leurs dates et le lieu souhaité pour vérifier les disponibilités ou obtenir le devis correspondant à votre demande de financement.',
    links: [
      { href: '/planning', label: 'Consulter le planning des formations' },
      { href: '/contact', label: 'Vérifier une date ou demander un devis' },
    ],
  },
  {
    q: 'Quels sont les prérequis avant de s’inscrire ?',
    a: 'Commencez par la rubrique des conditions d’accès de la formation choisie. Pour un BTS, vérifiez le niveau scolaire demandé et les modalités de candidature. Pour certaines formations de sécurité privée, votre situation auprès du CNAPS est examinée. Pour le VTC, l’ancienneté du permis B compte. En SSIAP, les prérequis varient notamment avec le niveau visé.\n\n' +
      'Pour votre premier échange, notez les diplômes ou cartes que vous possédez, leurs dates de validité et les expériences liées au métier. L’équipe pourra vous indiquer les justificatifs utiles pour votre cas ainsi que les démarches à prévoir avant de retenir une date d’entrée.',
    links: [
      { href: '/formations-securite', label: 'Consulter les formations en sécurité' },
      { href: '/contact', label: 'Faire vérifier mon dossier' },
    ],
  },
  {
    q: 'Comment s’inscrire ou demander des informations ?',
    a: 'Sur la page du parcours, ouvrez le formulaire de demande d’informations. Indiquez le métier ou la formation qui vous intéresse, votre ville et, si vous la connaissez, la session envisagée. L’équipe pourra alors vous répondre sur les conditions d’entrée, le calendrier et le financement, puis vous expliquer comment constituer votre dossier.\n\n' +
      'Pour un BTS, partez de la fiche du diplôme et de la modalité souhaitée, sur le campus ou à distance. Vous y retrouverez le parcours de candidature et les accès Parcoursup lorsqu’ils sont proposés. Si vous préférez échanger d’abord, le standard répond au 04 22 47 07 68 du lundi au vendredi, de 9 h à 17 h.',
    links: [
      { href: '/contact', label: 'Contacter l’équipe Intégrale Academy' },
      { href: '/bts', label: 'Candidater en BTS' },
    ],
  },
  {
    q: 'Je ne sais pas quelle formation choisir : pouvez-vous m’aider ?',
    a: 'Oui. Sur l’accueil, vous pouvez comparer les formations de sécurité ou les sept BTS. Si deux parcours vous intéressent, partez de ce que vous aimeriez faire au quotidien. Accueillir et surveiller un site, accompagner un client en déplacement ou coordonner une équipe correspondent par exemple à des formations différentes.\n\n' +
      'Pour un avis sur votre situation, préparez votre objectif, votre expérience, la région où vous pouvez suivre les cours et vos disponibilités. Le premier échange est gratuit et sans engagement. Le standard au 04 22 47 07 68 vous oriente vers Aurélie BAYARD-CHAUSSEZ, Responsable des BTS, ou Cassandre MENARD, Responsable commerciale, selon votre projet.',
    links: [
      { href: '/#formations', label: 'Découvrir les formations' },
      { href: INFORMATION_REQUEST_URL, label: 'Parler de mon projet avec un conseiller' },
    ],
  },
];

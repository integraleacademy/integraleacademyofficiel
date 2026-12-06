export const frejusStudentResidence = {
  href: 'https://logement.smerra.fr/residence-etudiante/fac-habitat-la-maison-des-etudiants/',
  label: 'Voir les logements et les disponibilités à la Maison des Étudiants de Fréjus',
};

export const btsHousingQuestions = [
  {
    q: 'Où trouver un logement pendant mon BTS à Puget-sur-Argens ?',
    a: 'L’école n’a pas d’internat pour les BTS. Si vous cherchez un logement près du centre de formation de Puget-sur-Argens, notre partenaire Fac-Habitat propose des appartements meublés à la Maison des Étudiants, au 36 rue Léopold Sédar Senghor à Fréjus.\n\n' +
      'Consultez les tarifs et les disponibilités sur la fiche de la résidence étudiante, ou appelez-la au 04 83 08 62 90. Vous déposez votre demande de logement directement auprès de la résidence.',
    links: [frejusStudentResidence, { href: 'tel:+33483086290', label: 'Appeler la résidence au 04 83 08 62 90' }],
  },
  {
    q: 'Puis-je réserver une chambre uniquement pour mes semaines de cours en BTS ?',
    a: 'Oui, la Maison des Étudiants de Fréjus propose des logements temporaires pour les courts séjours, selon les disponibilités. Donnez à la résidence vos dates de cours ou d’examen et demandez le prix pour ces nuits. En BTS MOS, vous pouvez par exemple lui communiquer vos périodes de quinze jours au centre de formation. Attendez la confirmation de la résidence avant de prévoir votre séjour.',
    links: [frejusStudentResidence],
  },
];

export const apprenticeHousingAidQuestions = [
  {
    q: 'Puis-je toucher l’APL ou une autre aide pour payer mon loyer en alternance ?',
    a: 'En apprentissage, vous pouvez demander une aide personnelle au logement. Utilisez le simulateur de la Caf avec votre loyer, votre adresse et vos ressources pour estimer vos droits.\n\n' +
      'Si vous devez vous rapprocher de l’école ou de votre entreprise, l’aide MOBILI-JEUNE® d’Action Logement peut aussi prendre en charge une partie du loyer, sous conditions. Vérifiez votre situation et le délai de dépôt sur le site d’Action Logement.',
    links: [
      { href: 'https://wwwd.caf.fr/wps/portal/caffr/aidesetdemarches/mesdemarches/faireunesimulation/lelogement', label: 'Estimer mon aide au logement avec la Caf' },
      { href: 'https://www.actionlogement.fr/aide-mobili-jeune', label: 'Tester mon éligibilité à MOBILI-JEUNE®' },
    ],
  },
  {
    q: 'Comment louer sans garant quand je suis en alternance ?',
    a: 'Avant de signer le bail, vérifiez si vous pouvez obtenir la garantie Visale. Si votre demande est acceptée, Action Logement peut se porter caution gratuitement pour votre logement. Transmettez le visa au propriétaire pour qu’il puisse valider la garantie avant la signature.',
    links: [{ href: 'https://www.actionlogement.fr/la-garantie-visale', label: 'Vérifier mes droits et demander la garantie Visale' }],
  },
  {
    q: 'Comment avancer le dépôt de garantie de ma location en alternance ?',
    a: 'Le dépôt de garantie, souvent appelé « caution », est la somme que le propriétaire peut vous demander à la signature du bail, en plus du premier loyer. L’avance LOCA-PASS® d’Action Logement peut en financer tout ou partie sous la forme d’un prêt sans intérêts. Vérifiez les conditions et le calendrier de remboursement avant de faire votre demande.',
    links: [{ href: 'https://www.actionlogement.fr/l-avance-loca-pass', label: 'Consulter les conditions de l’avance LOCA-PASS®' }],
  },
];

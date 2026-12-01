// Chapitre 2 (droit) : réécriture alignée sur le document « Révision – Droit égyptien du travail » (formulations simples et directes).
(function(D){
  var old=D.fiche.slice(5);          // anciennes sections chap. 2 : 0 caractères, 1 loi, 2 mineurs, 3 apprentissage, 4 femmes, 5 temps, 6 salaires, 7 licenciement
  D.fiche.splice(5);
  var P=[
  {t:"1 · Les 5 caractères communs du droit du travail", items:[
    "<b>Point de départ :</b> la relation de travail est une relation de <b>dépendance et de subordination</b> → il faut protéger le salarié contre le déséquilibre. Le cours annonce <b>5 caractères</b> : protecteur, d'inégalité, d'instabilité, d'équilibre social, interdisciplinaire (en détail, l'équilibre social est expliqué avec l'instabilité).",
    "<b>① Un droit protecteur :</b> il protège le salarié, <b>partie la plus faible</b> dans la relation de subordination. Il vise la sécurité de l'emploi, de bonnes conditions de travail, un salaire raisonnable et la protection sociale (retraite).",
    "<b>② Un droit d'inégalité :</b> il accorde une <b>protection particulière au salarié</b> (pas de réciprocité). Les règles sont souvent <b>impératives</b> et s'imposent aux parties ; leur violation est <b>sanctionnée</b>.",
    "<b>③ Un droit d'une certaine instabilité :</b> il évolue selon les changements sociaux et économiques ; il doit concilier la protection du salarié avec la <b>flexibilité</b> nécessaire à l'entreprise et à sa performance. La flexibilité économique peut modifier le niveau de protection.",
    "<b>④ Un droit d'équilibre social :</b> il cherche à <b>concilier les intérêts parfois opposés</b> du salarié (stabilité, sécurité, salaire, durée du travail définie) et de l'employeur (performance, profit).",
    "<b>⑤ Un droit interdisciplinaire :</b> il fait appel au <b>droit pénal</b> (infractions : non-respect de la sécurité, vol d'informations, discrimination) et au <b>droit civil</b> (contrat, droits et obligations)."
  ]},
  {t:"2 · La loi égyptienne n° 14 de 2025 : l'essentiel", items:[
    "<b>Entrée en vigueur : 1er septembre 2025.</b>",
    "<b>But :</b> <b>moderniser</b> les relations professionnelles et <b>renforcer la protection des salariés</b>.",
    "<b>Traits à connaître :</b> le <b>caractère impératif (art. 6)</b> · le <b>travail des mineurs</b> · les <b>contrats d'apprentissage</b>. Le cours développe aussi : femmes, temps de travail, congés, salaires, démission/licenciement (voir les compléments)."
  ]},
  {t:"3 · Le caractère impératif : article 6", items:[
    "<b>Règle :</b> toute condition ou convention qui <b>réduit les droits</b> prévus par la loi ou qui entraîne une <b>renonciation</b> aux droits du salarié est <b>nulle et non avenue</b>.",
    "<b>Mais :</b> les <b>avantages plus favorables</b> (contrat individuel ou collectif, règlement, usages) <b>continuent de s'appliquer</b>.",
    "<b>Exemple :</b> une clause par laquelle le salarié renonce à un droit légal est <b>sans effet</b>. Un contrat qui accorde plus que le minimum légal <b>reste applicable</b>.",
    "<b>Détails du cours :</b> la renonciation est visée pendant le contrat <b>ou dans les 3 mois après son expiration</b> ; la clause est nulle <b>même si conclue avant la loi</b> (rétroactivité qui protège le salarié) ; les avantages plus favorables sont maintenus même en cas de <b>changement d'entité juridique ou de transfert de propriété</b>.",
    "<b>Exemples du cours :</b> renoncer à l'augmentation annuelle = sans effet ; renoncer à ses créances dans les 3 mois après la fin du contrat = le salarié peut toujours les réclamer."
  ]},
  {t:"4 · Le travail des mineurs (art. 61–68)", items:[
    "<b>Enfant</b> = toute personne de <b>moins de 18 ans</b>.",
    "<b>Emploi interdit avant 15 ans.</b> <b>Formation tolérée dès 14 ans</b> si elle ne gêne pas les études et respecte les conditions légales (carte avec photo délivrée par l'employeur).",
    "<b>Interdits :</b> travaux dangereux ou nuisibles (santé, sécurité, moralité), activités qui empêchent les études, activités illégales.",
    "<b>Durée max : 6 h par jour</b> ; pause de <b>1 h ou plus</b> ; <b>jamais plus de 4 h consécutives</b>.",
    "<b>Interdits aussi :</b> heures supplémentaires · repos hebdomadaire · jours fériés · travail entre <b>19 h et 7 h</b>.",
    "<b>Détails :</b> conditions fixées par le ministre et le Conseil national de l'enfance et de la maternité (art. 63) ; l'employeur tient un relevé des horaires approuvé, informe (noms, tâches, surveillants) et assure un logement séparé ; les parents ne peuvent pas employer leur enfant en violation de la loi (art. 66 et 68)."
  ]},
  {t:"5 · Les contrats d'apprentissage", items:[
    "<b>En simple :</b> l'apprentissage permet d'<b>apprendre un métier auprès d'un employeur</b> ; c'est un dispositif de formation professionnelle encadré par le droit du travail.",
    "<b>Apprenti :</b> toute personne qui s'engage auprès d'un employeur pour apprendre une profession, un métier ou un artisanat <b>en échange d'un salaire</b>.",
    "<b>Apprentissage :</b> forme de développement des compétences (dans ou hors du travail) grâce à une <b>formation structurée</b> en échange d'une <b>rémunération</b>.",
    "<b>Formation :</b> processus qui permet d'acquérir connaissances, compétences techniques et comportements professionnels pour préparer à un travail approprié."
  ]},
  {t:"6 · Réponses rédigées types (prêtes pour l'examen)", items:[
    "<b>Les 5 caractères communs :</b> Le droit du travail est <b>protecteur</b>, car il protège le salarié ; d'<b>inégalité</b>, car il favorise la partie la plus faible (règles impératives) ; d'une <b>certaine instabilité</b>, car il évolue avec les réalités économiques et sociales (flexibilité) ; d'<b>équilibre social</b>, car il concilie les intérêts des parties (employeur : performance et profit ; salarié : salaire, stabilité, bonnes conditions) ; et <b>interdisciplinaire</b>, car il fait appel à d'autres branches du droit, notamment le droit civil (contrat, droits, obligations) et le droit pénal (infractions : sécurité, discrimination).",
    "<b>Le caractère impératif (loi 14/2025) :</b> Le caractère impératif signifie que les parties ne peuvent pas conclure un accord qui réduit les droits garantis au salarié par la loi. Selon l'article 6, les conditions ou conventions contraires sont <b>nulles et non avenues</b> dans les situations visées. En revanche, les <b>avantages plus favorables</b> prévus dans les contrats, conventions collectives, règlements ou usages continuent de s'appliquer.",
    "<b>Les mineurs :</b> Est considéré comme enfant toute personne de moins de <b>18 ans</b>. L'emploi est interdit avant <b>15 ans</b>, mais une formation peut être autorisée dès <b>14 ans</b> sous conditions et sans empêcher les études. Les enfants ne peuvent pas effectuer de travaux dangereux. Leur durée de travail ne peut pas dépasser <b>6 heures par jour</b> ; ils bénéficient d'une pause d'<b>au moins 1 heure</b> et ne travaillent pas plus de <b>4 heures consécutives</b>. Les heures supplémentaires, le travail pendant le repos hebdomadaire et les jours fériés, ainsi que le travail entre <b>19 h et 7 h</b>, sont interdits."
  ]}
  ];
  old[4].t="Compléments · Travail des femmes (art. 4, 5, 53–60)";
  old[5].t="Compléments · Temps de travail et congés";
  old[6].t="Compléments · Salaires et rémunérations";
  old[7].t="Compléments · Démission et licenciement";
  old[7].items.unshift("<b>Définitions :</b> la <b>démission</b> est la rupture à l'initiative du <b>salarié</b> ; le <b>licenciement</b> est la rupture à l'initiative de l'<b>employeur</b>.");
  P.concat(old.slice(4)).forEach(function(s){s.ch=2;D.fiche.push(s)});

  D.essentiel[1]={ch:2,
   idee:"Le droit du travail a <b>5 caractères communs</b> : protecteur, d'inégalité, d'une certaine instabilité, d'équilibre social, interdisciplinaire. La <b>loi n° 14 de 2025</b> (en vigueur le <b>1er sept. 2025</b>) vise à <b>moderniser</b> les relations de travail et à <b>renforcer la protection des salariés</b>. À retenir : son <b>caractère impératif (art. 6)</b>, le <b>travail des mineurs</b> et l'<b>apprentissage</b>.",
   groups:[
    {h:"1 · Les 5 caractères communs", items:[
      "<b>Protecteur :</b> protège le salarié, <b>partie la plus faible</b> (sécurité de l'emploi, bonnes conditions, salaire raisonnable, protection sociale).",
      "<b>D'inégalité :</b> protection particulière du salarié ; règles souvent <b>impératives</b>, leur violation est sanctionnée.",
      "<b>D'une certaine instabilité :</b> évolue avec les changements sociaux et économiques ; la <b>flexibilité</b> nécessaire à l'entreprise peut modifier la protection.",
      "<b>D'équilibre social :</b> <b>concilie les intérêts opposés</b> : salarié (stabilité, sécurité, salaire) / employeur (performance, profit).",
      "<b>Interdisciplinaire :</b> fait appel au <b>droit pénal</b> (infractions) et au <b>droit civil</b> (contrat, obligations)."
    ]},
    {h:"2 · La loi n° 14 de 2025", items:[
      "<b>En vigueur le 1er septembre 2025.</b> But : <b>moderniser</b> les relations professionnelles et <b>renforcer la protection des salariés</b>."
    ]},
    {h:"3 · Caractère impératif : article 6", items:[
      "Toute condition ou convention qui <b>réduit les droits</b> prévus par la loi ou organise une <b>renonciation</b> aux droits du salarié est <b>nulle et non avenue</b>.",
      "Les <b>avantages plus favorables</b> (contrat, convention collective, règlement, usages) <b>continuent de s'appliquer</b>.",
      "<b>Exemple :</b> clause de renonciation à un droit légal = sans effet ; avantage supérieur au minimum légal = maintenu.",
      "<b>Détails du cours :</b> renonciation visée pendant le contrat <b>ou dans les 3 mois après</b> ; nulle <b>même si conclue avant la loi</b> ; avantages maintenus même en cas de changement d'entité juridique ou transfert de propriété."
    ]},
    {h:"4 · Mineurs", items:[
      "<b>Enfant = moins de 18 ans</b> · emploi interdit avant <b>15 ans</b> · formation tolérée dès <b>14 ans</b> (sans gêner les études).",
      "Pas de travaux <b>dangereux</b> (santé, sécurité, moralité) ni qui empêchent les études, ni illégaux.",
      "<b>6 h/jour max</b> · pause <b>≥ 1 h</b> · <b>4 h consécutives max</b>.",
      "Interdits : <b>heures supp</b>, <b>repos hebdomadaire</b>, <b>jours fériés</b>, <b>19 h–7 h</b>."
    ]},
    {h:"5 · Apprentissage", items:[
      "Permet d'<b>apprendre un métier auprès d'un employeur</b>, en formation structurée contre <b>rémunération</b> (apprenti = apprend <b>contre salaire</b>)."
    ]},
    {h:"6 · Compléments du cours (au-delà de la fiche de révision)", items:[
      "<b>Femmes :</b> non-discrimination (art. 5), <b>salaire égal</b> (art. 53) ; maternité <b>4 mois</b> (avant : 3), <b>≥ 45 j après</b>, <b>3 fois max</b> (art. 54) ; <b>−1 h/jour dès le 6e mois</b> ; allaitement <b>2 ans</b>, 2 pauses ≥ ½ h ; congé sans solde <b>≤ 2 ans</b> (établissement de <b>50</b>) ; crèche dès <b>100 travailleuses</b>.",
      "<b>Temps de travail :</b> <b>8 h/jour ou 48 h/semaine</b> ; repos ≥ 24 h ; heures supp majorées. <b>Congés :</b> <b>21 jours</b>, <b>30</b> après 10 ans ou à 50 ans.",
      "<b>Salaire :</b> minimum fixé par le Conseil national des salaires (2 700 EGP en 2019) ; <b>+3 %/an</b> minimum ; amende <b>2 000–20 000 L.E.</b> par salarié.",
      "<b>Licenciement :</b> formulaire n° 6 <b>supprimé</b> ; décision judiciaire définitive ; tribunaux spécialisés (<b>90 jours</b>) ; art. 13 de la Constitution."
    ]}
   ],
   logique:[
    "<b>En 3 phrases :</b> le salarié est la partie faible → le droit du travail le protège (5 caractères) → la loi de 2025 rend cette protection <b>impérative</b> (art. 6) et protège aussi les plus vulnérables (enfants, apprentis).",
    "<b>Art. 6 en une idée :</b> on <b>annule</b> ce qui réduit les droits du salarié ; on <b>maintient</b> ce qui les améliore.",
    "<b>Les 5 caractères</b> se retiennent par un mot-clé : <b>protecteur · inégalité · instabilité (flexibilité) · équilibre social (concilier) · interdisciplinaire (pénal + civil)</b>."
   ],
   pieges:[
    "<b>14 / 15 / 18 ans</b> : formation / emploi / fin de l'enfance.",
    "<b>6 h par jour</b> ET <b>4 h consécutives</b> max ; nuit interdite de <b>19 h à 7 h</b> (pas 22 h–6 h).",
    "L'art. 6 annule les clauses qui <b>réduisent</b> les droits ; il ne touche pas aux avantages <b>plus favorables</b>.",
    "Compléments : <b>50</b> travailleurs (congé sans solde) vs <b>100</b> travailleuses (crèche) · maternité <b>4 mois</b> (avant : 3) · <b>21/30 jours</b> (10 ans <b>ou</b> 50 ans)."
   ]};
})(window.DATA.droit);

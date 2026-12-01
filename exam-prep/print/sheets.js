// Contenu des fiches A4 (français). Couleurs = uniquement dans les titres de boîtes.
const C={a:"#1f3d7a",b:"#8e1b1b",c:"#14573a",d:"#6b3a00"}; // bleu / rouge / vert / brun : tous sombres (lisibles en N&B)
module.exports=[
{title:"DROIT DU TRAVAIL ÉGYPTIEN", sub:"Fiche des essentiels · Chapitres 1 et 2",
 chapters:[
  {name:"CHAPITRE 1 · Définition, sources et évolution", color:C.a, boxes:[
   {t:"Définition et champ", items:[
    "<b>Définition :</b> règles juridiques applicables aux <b>relations individuelles et collectives</b> entre employeurs (ou assimilés) et ceux qui travaillent <b>sous leur autorité</b>.",
    "Seulement le <b>travail subordonné</b> (≠ indépendants). Subordination → dépendance → <b>fonction de protection du salarié</b>."]},
   {t:"Sources internationales", items:[
    "<b>Conventions</b> ratifiées = obligatoires ; <b>priment lois antérieures ET postérieures</b> ; bilatérales (2 États) / multilatérales.",
    "<b>Recommandations</b> : non contraignantes (guides).",
    "<b>OIT</b> : Traité de Versailles, <b>28 juin 1919</b> ; travail décent ; organes <b>CIT, BIT, CA</b> ; rapport annuel par convention ratifiée ; <b>140 conventions</b> (1919–1974).",
    "Aussi : ONU, Org. arabe du travail ; DDHC <b>1789</b>, charte éco. et sociale, charte env. <b>2004</b>."]},
   {t:"Sources nationales (7)", items:[
    "<b>Constitution</b> (Égypte 2014 ; France 1958 + préambule 1946) · <b>Loi</b> (code du travail ; 137/1983, 12/2003, 14/2025 ; code civil = lacunes) · <b>Règlements</b> : décrets (Président / Premier ministre), arrêtés (ministres, préfet, maire) · <b>Jurisprudence</b> (ex. faute lourde) · <b>Conventions collectives</b> · <b>Règlement intérieur</b> · <b>Contrat de travail</b> (complémentaire)."]},
   {t:"Hiérarchie des normes", items:[
    "① International ratifié → ② Constitution, loi, règlement → ③ Jurisprudence → ④ Conventions collectives → ⑤ Règlement intérieur.",
    "La règle inférieure ne peut pas contredire la supérieure. <b>Convention collective</b> : peut déroger à la loi <b>seulement dans un sens plus favorable</b> (ordre public respecté)."]},
   {t:"Évolution", items:[
    "Loi <b>137/1983</b> → loi <b>12/2003</b> (critiquées) → révolution <b>2011</b> → projet <b>2014</b> → <b>10 ans</b> de travaux → loi <b>2025</b>.",
    "≈ <b>30 millions</b> de salariés ; <b>sécurité de l'emploi</b> ; contre les licenciements abusifs ; équilibre salariés / patronat (secteur privé dominant)."]},
   {t:"Pièges chap. 1", color:C.d, items:[
    "Convention ≠ recommandation · Conv. collective ≠ règlement intérieur · Décret ≠ arrêté · Jurisprudence sous la loi (mais « faute lourde » = création jurisprudentielle) · Retenir <b>137 de 1983</b>."]}
  ]},
  {name:"CHAPITRE 2 · Traits caractéristiques du nouveau code (loi n° 14 de 2025)", color:C.b, boxes:[
   {t:"5 caractères du droit du travail", items:[
    "<b>Protecteur</b> (salarié = partie faible) · <b>d'inégalité</b> (règles impératives, pas de réciprocité) · <b>d'une certaine instabilité</b> (flexibilité vs protection) · <b>d'équilibre social</b> (concilie salarié : stabilité, salaire / employeur : performance, profit) · <b>interdisciplinaire</b> (pénal : sécurité, vol d'infos, discrimination ; civil : contrat)."]},
   {t:"Loi 14/2025 et art. 6 (impératif)", items:[
    "En vigueur le <b>1er sept. 2025</b>.",
    "<b>Art. 6 :</b> nulle toute clause qui <b>réduit les droits</b> ou implique une <b>renonciation</b> pendant le contrat <b>ou dans les 3 mois après</b> ; <b>même conclue avant la loi</b>. Avantages plus favorables <b>maintenus</b>, même si changement d'entité juridique ou transfert de propriété."]},
   {t:"Mineurs (art. 61–68)", items:[
    "<b>Enfant &lt; 18 ans</b> · emploi interdit avant <b>15 ans</b> · formation dès <b>14 ans</b> (études préservées, carte avec photo).",
    "<b>6 h/jour max</b> · pause <b>≥ 1 h</b> · <b>4 h consécutives max</b> · interdits : heures supp, repos hebdo, fériés, <b>19 h–7 h</b>, travaux dangereux.",
    "Employeur : relevé des horaires approuvé, infos (noms, tâches, surveillants), <b>logement séparé</b>. Parents : pas d'infraction."]},
   {t:"Apprentissage", items:[
    "<b>Apprenti</b> : apprend un métier <b>contre salaire</b>. <b>Apprentissage</b> : formation structurée contre rémunération. <b>Formation</b> : acquérir connaissances, compétences, comportements."]},
   {t:"Femmes (art. 4, 5, 53–60)", items:[
    "<b>Art. 4</b> : ni travail forcé ni harcèlement/violence. <b>Art. 5</b> : non-discrimination (protections femmes/enfants/handicapés = licites). <b>Art. 53</b> : <b>salaire égal</b> pour travail de valeur égale.",
    "<b>Art. 54 maternité</b> : <b>4 mois</b> (avant 3) ; <b>≥ 45 j après</b> ; certificat médical ; payé ; <b>3 fois max</b>. Licenciement interdit pendant ; après retour sauf <b>motif légitime</b> prouvé.",
    "<b>Grossesse</b> : <b>−1 h/jour dès le 6e mois</b> ; pas d'heures supp jusqu'à <b>6 mois après</b> l'accouchement.",
    "<b>Art. 56</b> allaitement : <b>2 ans</b>, <b>2 pauses ≥ ½ h</b>, comptées travail. <b>Art. 57</b> congé sans solde : <b>≤ 2 ans</b>, <b>3 fois</b>, établissement de <b>50</b>, <b>≥ 1 an</b> d'ancienneté, ≥ 2 ans entre 1er et 2e. <b>Art. 58</b> : démission mariage/grossesse/accouchement par écrit sous <b>3 mois</b>. <b>Art. 60</b> : crèche dès <b>100 travailleuses</b> (même lieu)."]},
   {t:"Temps de travail et congés", items:[
    "<b>8 h/jour ou 48 h/semaine</b> (pauses exclues) ; repos hebdo payé <b>≥ 24 h</b> ; heures supp majorées (plus la nuit, repos, fériés).",
    "Congé annuel payé : <b>21 j</b> (après 1 an) ; <b>30 j</b> après <b>10 ans ou à 50 ans</b>. + fériés, exceptionnel, maladie (assurance sociale).",
    "Départ : <b>2 mois d'indemnité par année</b> de travail (cours)."]},
   {t:"Salaire", items:[
    "<b>Conseil national des salaires</b> fixe le minimum (privé) ; <b>2 700 EGP</b> en 2019 ; retenues/amendes encadrées.",
    "<b>+3 %/an minimum</b> (sur salaire soumis aux cotisations ; 7 % en 2016). Violation du minimum : amende <b>2 000–20 000 L.E. par salarié</b>."]},
   {t:"Démission et licenciement", items:[
    "Fin des licenciements abusifs (multipliés depuis la loi 12/2003). <b>Formulaire n° 6</b> (démission pré-signée) : <b>supprimé, illégal</b>.",
    "Licenciement par <b>décision judiciaire définitive</b> (cours) ; <b>tribunaux spécialisés</b>, délai <b>90 jours</b> ; conforme à l'<b>art. 13</b> de la Constitution."]},
   {t:"Critiques du cours", items:[
    "<b>Agences de recrutement</b> : retiennent <b>800 L.E./mois</b> sur ≈ 7 000 L.E. · <b>3 % vs 7 %</b> (2016) alors que l'inflation grimpe · <b>amendes trop faibles</b> pour une règle impérative."]},
   {t:"Pièges chap. 2", color:C.d, items:[
    "<b>14 / 15 / 18 ans</b> : formation / emploi / fin de l'enfance · <b>50</b> travailleurs (congé sans solde) vs <b>100</b> travailleuses (crèche) · Les <b>« 3 »</b> : maternité 3 fois, congé sans solde 3 fois, 3 mois (renonciation, démission), +3 % · Les <b>« 6 »</b> : 6 h/jour, 6e mois, 6 mois après l'accouchement · <b>21/30 j</b> : 10 ans <b>ou</b> 50 ans · Maternité : ≥ 45 j <b>après</b>."]}
  ]}
 ]},
{title:"ÉCONOMIE EUROPÉENNE", sub:"Fiche des essentiels · Chapitres 1, 2 et 3",
 chapters:[
  {name:"CHAPITRE 1 · Concepts clés et enjeux", color:C.a, boxes:[
   {t:"UE vs zone euro", items:[
    "<b>UE : 27 États</b> ; marché unique, coopération politique/éco./institutionnelle.",
    "<b>Zone euro : 20 États (2025)</b> ; euro ; politique monétaire = <b>BCE</b> ; sous-ensemble de l'UE.",
    "<b>7 hors zone euro</b> (monnaie nationale) : Bulgarie, Danemark, Hongrie, Pologne, Rép. tchèque, Roumanie, Suède. <i>(selon le cours ; la Bulgarie a adopté l'euro en 2026)</i>"]},
   {t:"Concepts clés", items:[
    "<b>Marché unique</b> · <b>UEM</b> (monnaie commune + BCE) · <b>Compétitivité et innovation</b> · <b>Pacte vert</b> (<b>2019</b>, neutralité carbone <b>2050</b>) · <b>Union des marchés de capitaux</b>.",
    "Marché unique → compétitivité → investissement → transitions verte et numérique."]},
   {t:"Balassa : 5 stades", items:[
    "<b>① Zone de libre-échange</b> : plus de droits de douane internes (barrières maintenues avec les tiers).",
    "<b>② Union douanière</b> : ① + <b>tarif extérieur commun</b>.",
    "<b>③ Marché commun</b> : ② + libre circulation du <b>capital et du travail</b>.",
    "<b>④ Union économique</b> : ③ + <b>harmonisation des politiques</b> (fiscales, sociales).",
    "<b>⑤ Intégration complète</b> : ④ + <b>monnaie unique</b>, coordination monétaire totale."]},
   {t:"Conjoncture et enjeux 2025", items:[
    "Prévisions : <b>UE 1,1 %</b> · <b>zone euro 0,9 %</b> · <b>1,5 % en 2026</b>.",
    "<b>Croissance faible / productivité</b> · <b>Ukraine, énergie, commerce</b> · <b>transition écologique</b> · <b>vieillissement, compétences</b> · <b>dette</b>, défense, infrastructures."]},
   {t:"Pièges chap. 1", color:C.d, items:[
    "UE (27) ≠ zone euro (20) · Union douanière (tarif commun) ≠ marché commun (capital + travail libres) · Union économique (harmonisation) ≠ intégration complète (monnaie unique)."]}
  ]},
  {name:"CHAPITRE 2 · Fondements historiques de l'UE", color:C.b, boxes:[
   {t:"Contexte 1945–1950", items:[
    "Après la WWII (<b>1939–45</b>) : paix durable, coopération économique, <b>réconciliation France–Allemagne</b>.",
    "<b>Mouvement européen</b> et <b>Congrès de La Haye</b> (<b>1948</b>) : intégration supranationale. <b>Spinelli</b> (Ventotene <b>1941</b>), <b>Monnet</b>."]},
   {t:"Schuman et CECA", items:[
    "<b>9 mai 1950</b> : Déclaration <b>Schuman</b> (texte de <b>Monnet</b>) : charbon et acier franco-allemands sous <b>autorité commune</b>.",
    "<b>CECA</b> : Traité de <b>Paris 1951</b>, en vigueur <b>1952</b>, <b>6 pays</b> (FR, DE-Ouest, IT, BE, NL, LU). <b>Haute Autorité</b> (Monnet), Assemblée commune, Conseil des ministres, Cour de justice."]},
   {t:"Traités de Rome 1957", items:[
    "<b>Échec de la CED</b> (1954) → relance par l'économie.",
    "<b>CEE</b> (marché commun : biens, services, capitaux, personnes) + <b>Euratom</b> (nucléaire civil). Commission (ex-Haute Autorité), Parlement, Conseil, Cour. <b>Adenauer, De Gasperi</b>."]},
   {t:"1960–2009", items:[
    "<b>Élargissements</b> : 1973 (UK, IE, DK) · 1981 Grèce · 1986 Espagne, Portugal · de 6 à <b>27</b>.",
    "<b>Acte unique 1986</b> → marché unique <b>1992</b>. <b>Maastricht 1992</b> : UE, <b>3 piliers</b>, citoyenneté, euro (<b>1999</b> comptes, <b>2002</b> pièces).",
    "<b>Amsterdam 1997 · Nice 2001 · Lisbonne 2009</b> : institutions, Charte des droits fondamentaux."]},
   {t:"Défis persistants", items:[
    "Équilibre <b>intergouvernementalisme</b> (États souverains) / <b>supranationalisme</b> (institutions communes). Crises : <b>euro 2010</b>, <b>Brexit 2020</b>, <b>Ukraine 2022</b> ; renforcent aussi l'unité (fonds de relance post-COVID)."]},
   {t:"Pièges chap. 2", color:C.d, items:[
    "Schuman prononce, <b>Monnet rédige</b> · Paris 1951 (CECA) ≠ Rome 1957 (CEE + Euratom) ≠ Maastricht 1992 (UE) · Acte unique 1986 ≠ marché unique 1992 · Euro 1999 (comptes) ≠ 2002 (pièces)."]}
  ]},
  {name:"CHAPITRE 3 · Institutions et gouvernance économique", color:C.c, boxes:[
   {t:"Cadre", items:[
    "<b>Traité de Lisbonne (2009)</b> · <b>7 institutions</b> (art. 13 TUE) · <b>triangle : Commission, Conseil, Parlement</b>. Renforcé après la crise <b>2008–2012</b>. Équilibre supra / inter."]},
   {t:"Commission européenne", items:[
    "<b>Bruxelles</b> · <b>von der Leyen</b> (2019, réélue 2024) · 27 commissaires.",
    "<b>Gardienne des traités</b> : propose les lois, exécute, veille au droit UE. Éco : <b>budget, concurrence, aides d'État</b>."]},
   {t:"Conseil européen", items:[
    "<b>Chefs d'État/gouvernement</b> + président (<b>Michel 2019</b>, cours) + présidente Commission. <b>Orientations stratégiques</b>. <b>Formel depuis Lisbonne</b>. Éco : grandes lignes de l'<b>UEM</b>, <b>sommets euro</b>."]},
   {t:"Conseil de l'UE", items:[
    "<b>Ministres</b> (gouvernements nationaux) · <b>légifère avec le Parlement</b>, budget · configurations (<b>Ecofin</b>) · vote à la <b>majorité qualifiée</b>, <b>veto</b> en domaines sensibles."]},
   {t:"Parlement européen", items:[
    "<b>720 députés</b> · <b>suffrage universel, 5 ans</b> (2024) · <b>Strasbourg</b> (travaux Bruxelles) · <b>légifère, budget, contrôle la Commission</b> ; influence réformes fiscales et budgétaires."]},
   {t:"CJUE · Cour des comptes", items:[
    "<b>CJUE</b> (<b>Luxembourg</b>) : interprète le droit UE, <b>primauté</b> sur les droits nationaux ; litiges concurrence, sanctions, <b>Pacte de stabilité</b>.",
    "<b>Cour des comptes</b> (<b>Luxembourg</b>) : audite les finances UE. Autres : agences (ABE), Comité éco. et social."]},
   {t:"BCE", items:[
    "<b>Francfort</b> · <b>Lagarde</b> (2019) · indépendante · gère l'euro (20 pays) · <b>stabilité des prix (~2 %)</b> · outils : <b>taux d'intérêt</b>, <b>QE</b>."]},
   {t:"UEM et Maastricht", items:[
    "Politique <b>monétaire centralisée</b> (BCE) ; coordination <b>économique décentralisée</b> (surveillance UE).",
    "Critères : dette <b>&lt; 60 % du PIB</b> · déficit <b>&lt; 3 %</b> · <b>inflation stable</b>."]},
   {t:"Pièges chap. 3", color:C.d, items:[
    "Conseil européen (chefs d'État) ≠ Conseil de l'UE (ministres) · Sièges : Commission <b>Bruxelles</b> · Parlement <b>Strasbourg</b> · CJUE et Cour des comptes <b>Luxembourg</b> · BCE <b>Francfort</b> · Dette 60 % / déficit 3 % · Circuit : <b>Commission propose</b> → <b>Parlement + Conseil adoptent</b> → <b>CJUE</b> veille."]}
  ]}
 ]}
];

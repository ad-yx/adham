(function(D){
  var E=D.en;
  var old=E.fiche.slice(5);
  E.fiche.splice(5);
  var P=[
  {t:"1 · The 5 common characteristics of labour law", items:[
    "<b>Starting point:</b> the employment relationship is one of <b>dependence and subordination</b> → the employee must be protected against the imbalance. The course announces <b>5 characteristics</b>: protective, of inequality, of instability, of social balance, interdisciplinary (in detail, social balance is explained together with instability).",
    "<b>① A protective law:</b> it protects the employee, the <b>weaker party</b> in the relationship of subordination. It aims at job security, good working conditions, reasonable pay and social protection (retirement).",
    "<b>② A law of inequality:</b> it grants <b>special protection to the employee</b> (no reciprocity). Rules are often <b>mandatory</b> and bind the parties; breaching them is <b>sanctioned</b>.",
    "<b>③ A law of a certain instability:</b> it evolves with social and economic change; it must reconcile employee protection with the <b>flexibility</b> the company needs for its performance. Economic flexibility can change the level of protection.",
    "<b>④ A law of social balance:</b> it seeks to <b>reconcile the sometimes opposing interests</b> of the employee (stability, security, pay, defined working time) and the employer (performance, profit).",
    "<b>⑤ An interdisciplinary law:</b> it draws on <b>criminal law</b> (offences: breach of safety, theft of information, discrimination) and <b>civil law</b> (contract, rights and obligations)."
  ]},
  {t:"2 · Egyptian law no. 14 of 2025: the essentials", items:[
    "<b>In force since 1 September 2025.</b>",
    "<b>Aim:</b> <b>modernise</b> professional relations and <b>strengthen employee protection</b>.",
    "<b>Features to know:</b> the <b>mandatory nature (art. 6)</b> · <b>child labour</b> · <b>apprenticeship contracts</b>. The course also covers: women, working time, leave, pay, resignation/dismissal (see the supplements)."
  ]},
  {t:"3 · The mandatory nature: article 6", items:[
    "<b>Rule:</b> any condition or agreement that <b>reduces the rights</b> provided by law or leads to a <b>waiver</b> of the employee's rights is <b>null and void</b>.",
    "<b>But:</b> <b>more favourable advantages</b> (individual or collective contract, regulations, customs) <b>continue to apply</b>.",
    "<b>Example:</b> a clause in which the employee waives a legal right has <b>no effect</b>. A contract granting more than the legal minimum <b>remains applicable</b>.",
    "<b>Course details:</b> the waiver is covered during the contract <b>or within 3 months after it expires</b>; the clause is void <b>even if concluded before the law</b> (retroactivity that protects the employee); more favourable advantages are kept even on a <b>change of legal entity or transfer of ownership</b>.",
    "<b>Course examples:</b> waiving the annual raise = no effect; waiving claims within 3 months after the contract ends = the employee can still claim them."
  ]},
  {t:"4 · Child labour (art. 61–68)", items:[
    "<b>Child</b> = anyone <b>under 18</b>.",
    "<b>Employment forbidden before 15.</b> <b>Training tolerated from 14</b> if it does not interfere with studies and meets legal conditions (photo card issued by the employer).",
    "<b>Forbidden:</b> dangerous or harmful work (health, safety, morals), activities that prevent schooling, illegal activities.",
    "<b>Max duration: 6 h per day</b>; break of <b>1 h or more</b>; <b>never more than 4 consecutive hours</b>.",
    "<b>Also forbidden:</b> overtime · weekly rest · public holidays · work between <b>7 pm and 7 am</b>.",
    "<b>Details:</b> conditions set by the minister and the National Council for Childhood and Motherhood (art. 63); the employer keeps an approved record of hours, informs (names, tasks, supervisors) and provides separate housing; parents may not employ their child in breach of the law (art. 66 and 68)."
  ]},
  {t:"5 · Apprenticeship contracts", items:[
    "<b>In short:</b> apprenticeship lets someone <b>learn a trade with an employer</b>; it is a vocational training scheme governed by labour law.",
    "<b>Apprentice:</b> anyone who commits to an employer to learn a profession, trade or craft <b>in exchange for a wage</b>.",
    "<b>Apprenticeship:</b> a form of skills development (within or outside work) through <b>structured training</b> in exchange for <b>remuneration</b>.",
    "<b>Training:</b> the process of acquiring knowledge, technical skills and professional behaviours to prepare for suitable work."
  ]},
  {t:"6 · Model written answers (exam-ready)", items:[
    "<b>The 5 common characteristics:</b> Labour law is <b>protective</b>, because it protects the employee; a law of <b>inequality</b>, because it favours the weaker party (mandatory rules); of a <b>certain instability</b>, because it evolves with economic and social realities (flexibility); of <b>social balance</b>, because it reconciles the parties' interests (employer: performance and profit; employee: pay, stability, good conditions); and <b>interdisciplinary</b>, because it draws on other branches of law, notably civil law (contract, rights, obligations) and criminal law (offences: safety, discrimination).",
    "<b>The mandatory nature (law 14/2025):</b> The mandatory nature means the parties cannot conclude an agreement that reduces the rights the law guarantees the employee. Under article 6, contrary conditions or agreements are <b>null and void</b> in the situations covered. However, <b>more favourable advantages</b> in contracts, collective agreements, regulations or customs continue to apply.",
    "<b>Minors:</b> A child is anyone under <b>18</b>. Employment is forbidden before <b>15</b>, but training may be allowed from <b>14</b> under conditions and without preventing studies. Children may not do dangerous work. Their working time may not exceed <b>6 hours a day</b>; they get a break of <b>at least 1 hour</b> and do not work more than <b>4 consecutive hours</b>. Overtime, work during weekly rest and public holidays, and work between <b>7 pm and 7 am</b> are forbidden."
  ]}
  ];
  old[4].t="Supplements · Women's work (art. 4, 5, 53–60)";
  old[5].t="Supplements · Working time and leave";
  old[6].t="Supplements · Wages and remuneration";
  old[7].t="Supplements · Resignation and dismissal";
  old[7].items.unshift("<b>Definitions:</b> <b>resignation</b> is termination at the <b>employee's</b> initiative; <b>dismissal</b> is termination at the <b>employer's</b> initiative.");
  P.concat(old.slice(4)).forEach(function(s){E.fiche.push(s)});

  E.essentiel[1]={
   idee:"Labour law has <b>5 common characteristics</b>: protective, unequal, somewhat unstable, of social balance, interdisciplinary. <b>Law no. 14 of 2025</b> (in force <b>1 Sept. 2025</b>) aims to <b>modernise</b> labour relations and <b>strengthen employee protection</b>. Remember: its <b>mandatory nature (art. 6)</b>, <b>child labour</b> and <b>apprenticeship</b>.",
   groups:[
    {h:"1 · The 5 common characteristics", items:[
      "<b>Protective:</b> protects the employee, the <b>weaker party</b> (job security, good conditions, reasonable pay, social protection).",
      "<b>Of inequality:</b> special protection for the employee; rules often <b>mandatory</b>, breaches sanctioned.",
      "<b>Of a certain instability:</b> evolves with social and economic change; the <b>flexibility</b> the company needs can change the protection.",
      "<b>Of social balance:</b> <b>reconciles opposing interests</b>: employee (stability, security, pay) / employer (performance, profit).",
      "<b>Interdisciplinary:</b> draws on <b>criminal law</b> (offences) and <b>civil law</b> (contract, obligations)."
    ]},
    {h:"2 · Law no. 14 of 2025", items:[
      "<b>In force on 1 September 2025.</b> Aim: <b>modernise</b> professional relations and <b>strengthen employee protection</b>."
    ]},
    {h:"3 · Mandatory nature: article 6", items:[
      "Any condition or agreement that <b>reduces the rights</b> provided by law or arranges a <b>waiver</b> of employee rights is <b>null and void</b>.",
      "<b>More favourable advantages</b> (contract, collective agreement, regulations, customs) <b>continue to apply</b>.",
      "<b>Example:</b> clause waiving a legal right = no effect; advantage above the legal minimum = kept.",
      "<b>Course details:</b> waiver covered during the contract <b>or within 3 months after</b>; void <b>even if concluded before the law</b>; advantages kept even on a change of legal entity or transfer of ownership."
    ]},
    {h:"4 · Minors", items:[
      "<b>Child = under 18</b> · employment forbidden before <b>15</b> · training tolerated from <b>14</b> (without harming studies).",
      "No <b>dangerous</b> work (health, safety, morals), none that prevents studies, none illegal.",
      "<b>6 h/day max</b> · break <b>≥ 1 h</b> · <b>4 consecutive hours max</b>.",
      "Forbidden: <b>overtime</b>, <b>weekly rest</b>, <b>public holidays</b>, <b>7 pm–7 am</b>."
    ]},
    {h:"5 · Apprenticeship", items:[
      "Lets someone <b>learn a trade with an employer</b>, through structured training against <b>remuneration</b> (apprentice = learns <b>for a wage</b>)."
    ]},
    {h:"6 · Supplements from the course (beyond the revision sheet)", items:[
      "<b>Women:</b> non-discrimination (art. 5), <b>equal pay</b> (art. 53); maternity <b>4 months</b> (before: 3), <b>≥ 45 days after</b>, <b>3 times max</b> (art. 54); <b>−1 h/day from the 6th month</b>; breastfeeding <b>2 years</b>, 2 breaks ≥ ½ h; unpaid leave <b>≤ 2 years</b> (establishment of <b>50</b>); nursery from <b>100 women workers</b>.",
      "<b>Working time:</b> <b>8 h/day or 48 h/week</b>; rest ≥ 24 h; overtime premium. <b>Leave:</b> <b>21 days</b>, <b>30</b> after 10 years or at 50.",
      "<b>Wages:</b> minimum set by the National Wages Council (EGP 2,700 in 2019); <b>+3 %/year</b> minimum; fine <b>EGP 2,000–20,000</b> per employee.",
      "<b>Dismissal:</b> form no. 6 <b>abolished</b>; final court decision; specialised courts (<b>90 days</b>); art. 13 of the Constitution."
    ]}
   ],
   logique:[
    "<b>In 3 sentences:</b> the employee is the weaker party → labour law protects them (5 characteristics) → the 2025 law makes that protection <b>mandatory</b> (art. 6) and also protects the most vulnerable (children, apprentices).",
    "<b>Art. 6 in one idea:</b> what <b>reduces</b> the employee's rights is <b>cancelled</b>; what <b>improves</b> them is <b>kept</b>.",
    "<b>The 5 characteristics</b> by keyword: <b>protective · inequality · instability (flexibility) · social balance (reconcile) · interdisciplinary (criminal + civil)</b>."
   ],
   pieges:[
    "<b>14 / 15 / 18 years:</b> training / employment / end of childhood.",
    "<b>6 h a day</b> AND <b>4 consecutive hours</b> max; night forbidden <b>7 pm to 7 am</b> (not 10 pm–6 am).",
    "Art. 6 cancels clauses that <b>reduce</b> rights; it does not touch <b>more favourable</b> advantages.",
    "Supplements: <b>50</b> workers (unpaid leave) vs <b>100</b> women workers (nursery) · maternity <b>4 months</b> (before: 3) · <b>21/30 days</b> (10 years <b>or</b> 50)."
   ]};
})(window.DATA.droit);

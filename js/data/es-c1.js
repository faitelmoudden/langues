window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.C1 = {
  name: "Nuances et précision",
  goals: [
    "Exprimer regrets et hypothèses irréelles dans le passé",
    "Rapporter fidèlement les propos d'autrui (concordance des temps)",
    "Nuancer l'action grâce aux périphrases verbales",
    "Construire des phrases complexes avec des relatifs soutenus",
    "Articuler une argumentation avec des connecteurs variés"
  ],
  lessons: [
    {
      t: "Le plus-que-parfait du subjonctif et le conditionnel passé",
      g: `<p>Le <b>plus-que-parfait du subjonctif</b> se forme avec <em>hubiera</em> (ou <em>hubiese</em>) + participe. Le <b>conditionnel passé</b> avec <em>habría</em> + participe.</p>
<p><b>Irréel du passé</b> : <em>Si hubiera sabido, habría venido.</em> Dans la principale, on peut aussi employer le plus-que-parfait du subjonctif : <em>…, hubiera venido.</em></p>
<ul><li>Regret : <em>Ojalá hubiera estudiado más.</em> (Si seulement j'avais étudié davantage !)</li>
<li>Concordance au passé : <em>Me sorprendió que no hubiera llamado.</em></li>
<li>Tournure condensée : <em>De haberlo sabido, …</em> (Si je l'avais su, …)</li></ul>
<p>Comme en français, on ne met jamais de conditionnel après le <em>si</em> hypothétique.</p>`,
      tb: `Pronom|Plus-que-parfait du subjonctif|Conditionnel passé
yo|hubiera hablado|habría hablado
tú|hubieras hablado|habrías hablado
él / ella / usted|hubiera hablado|habría hablado
nosotros/as|hubiéramos hablado|habríamos hablado
vosotros/as|hubierais hablado|habríais hablado
ellos / ellas / ustedes|hubieran hablado|habrían hablado`,
      ex: [
        ["Si hubiera salido antes, no habría perdido el tren.", "Si j'étais parti plus tôt, je n'aurais pas raté le train."],
        ["Ojalá me lo hubieras dicho.", "Si seulement tu me l'avais dit."],
        ["De haberlo sabido, no habría venido.", "Si je l'avais su, je ne serais pas venu."]
      ],
      v: "arrepentirse=regretter, se repentir|perder=perdre, rater|la oportunidad=l'occasion|a tiempo=à temps|el error=l'erreur|lamentar=déplorer|darse cuenta=se rendre compte|evitar=éviter",
      x: [
        ["Si me ___ avisado, habría venido. (haber, tú)", "hubieras|hubieses", "Irréel du passé : si + plus-que-parfait du subjonctif."],
        ["Si hubiéramos tenido dinero, ___ ese piso.", ["habríamos comprado", "compraríamos habido", "hubimos comprado"], 0, "Principale : conditionnel passé."],
        ["« Si seulement j'avais étudié davantage ! »", ["¡Ojalá hubiera estudiado más!", "¡Ojalá estudiaría más!", "¡Ojalá he estudiado más!"], 0, "Regret sur le passé : ojalá + plus-que-parfait du subjonctif."],
        ["Me extrañó que no ___ llamado nadie. (haber)", "hubiera|hubiese", "Concordance au passé : hubiera llamado."]
      ]
    },
    {
      t: "Le discours indirect",
      g: `<p>Pour rapporter des paroles, on change les personnes et les repères (<em>aquí → allí, hoy → ese día, mañana → al día siguiente, ayer → el día anterior</em>).</p>
<p>Si le verbe introducteur est au <b>passé</b>, les temps reculent :</p>
<ul><li>présent → imperfecto</li>
<li>indefinido ou perfecto → pluscuamperfecto</li>
<li>futur → conditionnel</li>
<li>impératif ou subjonctif présent → imparfait du subjonctif : <em>Me dijo que me callara.</em></li></ul>
<p>Les questions fermées sont introduites par <em>si</em>, les autres par le mot interrogatif : <em>Me preguntó si tenía hambre / dónde vivía.</em></p>`,
      tb: `Discours direct|Discours indirect (passé)
« Estoy cansado. »|Dijo que estaba cansado.
« He perdido las llaves. »|Dijo que había perdido las llaves.
« Llegué ayer. »|Dijo que había llegado el día anterior.
« Vendré mañana. »|Dijo que vendría al día siguiente.
« ¡Siéntate! »|Me dijo que me sentara.
« ¿Tienes hambre? »|Me preguntó si tenía hambre.`,
      ex: [
        ["Ana me contó que se había mudado a Lima.", "Ana m'a raconté qu'elle avait déménagé à Lima."],
        ["El profesor nos pidió que apagáramos los móviles.", "Le professeur nous a demandé d'éteindre nos portables."],
        ["Me preguntaron si sabía conducir.", "Ils m'ont demandé si je savais conduire."]
      ],
      v: "contar=raconter|afirmar=affirmer|asegurar=assurer|preguntar=demander (poser une question)|responder=répondre|apagar=éteindre|mudarse=déménager|al día siguiente=le lendemain",
      x: [
        ["« Tengo frío. » → Dijo que ___ frío.", "tenía", "Présent → imperfecto."],
        ["« Iré a la fiesta. » → Dijo que ___ a la fiesta.", ["iría", "irá", "fue"], 0, "Futur → conditionnel."],
        ["« ¡Cierra la puerta! » → Me pidió que ___ la puerta.", "cerrara|cerrase", "Impératif → imparfait du subjonctif."],
        ["« ¿Has comido? » → Me preguntó ___ .", ["si había comido", "que si he comido", "si comí había"], 0, "Question fermée : si ; perfecto → pluscuamperfecto."]
      ]
    },
    {
      t: "Les périphrases verbales",
      g: `<p>Les <b>périphrases verbales</b> (verbe auxiliaire + infinitif ou gérondif) précisent l'aspect d'une action : début, fin, répétition, durée…</p>
<p>Elles sont très fréquentes et souvent plus naturelles qu'un adverbe : <em>Volvió a llamar</em> (il a rappelé) plutôt que <em>Llamó otra vez</em>.</p>
<p>À retenir en particulier : <em>llevar</em> + durée + gérondif, qui correspond à « cela fait … que » : <em>Llevo dos años estudiando ruso</em> (cela fait deux ans que j'étudie le russe).</p>`,
      tb: `Périphrase|Sens|Exemple
acabar de + infinitif|venir de|Acabo de llegar.
volver a + infinitif|refaire, de nouveau|Ha vuelto a llamar.
dejar de + infinitif|arrêter de|Dejé de fumar hace un año.
ponerse a + infinitif|se mettre à|Se puso a llorar.
estar a punto de + infinitif|être sur le point de|Estoy a punto de salir.
llevar + durée + gérondif|cela fait … que|Llevo dos años estudiando ruso.
seguir + gérondif|continuer à, toujours|Sigue viviendo con sus padres.
soler + infinitif|avoir l'habitude de|Suelo cenar tarde.`,
      ex: [
        ["Llevo tres meses buscando trabajo.", "Cela fait trois mois que je cherche du travail."],
        ["Cuando le dieron la noticia, se puso a gritar de alegría.", "Quand on lui a annoncé la nouvelle, il s'est mis à crier de joie."],
        ["Si vuelves a llegar tarde, hablaré con tu jefe.", "Si tu arrives encore en retard, je parlerai à ton chef."]
      ],
      v: "acabar=finir, venir de|soler=avoir l'habitude de|la noticia=la nouvelle|gritar=crier|llorar=pleurer|la alegría=la joie|el jefe=le chef|buscar=chercher",
      x: [
        ["___ de terminar el informe, ahora mismo te lo envío. (acabar, yo)", "Acabo", "acabar de + infinitif = venir de."],
        ["Cela fait cinq ans que je vis ici : ___ cinco años viviendo aquí.", ["Llevo", "Sigo", "Acabo"], 0, "llevar + durée + gérondif."],
        ["« Elle a arrêté de travailler. »", ["Dejó de trabajar.", "Dejó a trabajar.", "Volvió a trabajar."], 0, "dejar de + infinitif = arrêter de."],
        ["Mi abuelo ___ trabajando a los 80 años. (seguir, présent)", "sigue", "seguir + gérondif ; e → i : sigue."]
      ]
    },
    {
      t: "Les relatives avancées",
      g: `<p>Au-delà de <em>que</em>, l'espagnol dispose de plusieurs relatifs :</p>
<ul><li><em>quien / quienes</em> : personnes, surtout après une préposition : <em>la chica con quien hablé</em>.</li>
<li><em>el que, la que, los que, las que</em> : après une préposition (personnes ou choses) : <em>la empresa para la que trabajo</em>.</li>
<li><em>el cual, la cual, los cuales, las cuales</em> : registre soutenu, notamment après des prépositions longues : <em>el motivo por el cual…</em></li>
<li><em>lo que / lo cual</em> : reprend toute une idée : <em>No vino, lo cual me sorprendió.</em> <em>lo que</em> signifie aussi « ce que ».</li>
<li><em>cuyo, cuya, cuyos, cuyas</em> : « dont » possessif ; il s'accorde avec la chose possédée : <em>el autor cuyas novelas leí</em>.</li></ul>
<p>Mode : indicatif si l'antécédent est connu ; subjonctif s'il est inconnu ou inexistant : <em>No hay nadie que lo sepa.</em></p>`,
      tb: `Relatif|Emploi|Exemple
que|sujet ou COD|El libro que leo es largo.
quien / quienes|personnes, après préposition|La chica con quien hablé es actriz.
el que / la que…|après préposition|La empresa para la que trabajo es grande.
el cual / la cual…|registre soutenu|El motivo por el cual dimitió sigue siendo un misterio.
lo que / lo cual|reprend une idée|No vino, lo cual me sorprendió.
cuyo / cuya / cuyos / cuyas|dont (possession)|El autor cuya novela leí es chileno.`,
      ex: [
        ["La ciudad en la que nací está en la costa.", "La ville où je suis né est sur la côte."],
        ["Es un escritor cuyas obras se han traducido a veinte idiomas.", "C'est un écrivain dont les œuvres ont été traduites en vingt langues."],
        ["Lo que más me gusta de ti es tu sinceridad.", "Ce que j'aime le plus chez toi, c'est ta sincérité."]
      ],
      v: "la obra=l'œuvre|traducir=traduire|el motivo=le motif, la raison|dimitir=démissionner|la empresa=l'entreprise|la sinceridad=la sincérité|el idioma=la langue|el misterio=le mystère",
      x: [
        ["Esa es la mujer ___ hijo es médico.", ["cuyo", "cuya", "que su"], 0, "cuyo s'accorde avec hijo (masculin), pas avec la mujer."],
        ["No entiendo ___ dices. (ce que)", "lo que", "« ce que » = lo que."],
        ["El edificio en ___ trabajo es muy antiguo.", ["el que", "que el", "lo que"], 0, "Préposition + el que (antécédent masculin)."],
        ["Los amigos con ___ viajé eran de Chile. (personnes)", "quienes|los que", "Après préposition, pour des personnes : quienes ou los que."]
      ]
    },
    {
      t: "Les connecteurs du discours",
      g: `<p>Les connecteurs articulent un texte argumentatif. Certains imposent un mode :</p>
<ul><li><b>Opposition</b> : <em>sin embargo, no obstante, en cambio</em> + indicatif.</li>
<li><b>Concession</b> : <em>aunque</em> + indicatif pour un fait réel (bien que), + subjonctif pour une hypothèse ou un fait jugé sans importance (même si) ; <em>a pesar de que</em>.</li>
<li><b>Conséquence</b> : <em>por lo tanto, por consiguiente, así que</em> + indicatif ; <em>de ahí que</em> + subjonctif.</li>
<li><b>Condition</b> : <em>siempre que, con tal de que, a menos que</em> + subjonctif.</li>
<li><b>Addition</b> : <em>además, asimismo, es más</em>.</li></ul>`,
      tb: `Connecteur|Fonction|Mode ou construction
sin embargo / no obstante|opposition|indicatif
aunque|concession|indicatif (fait réel) ou subjonctif (hypothèse)
a pesar de que|concession|indicatif (ou subjonctif)
por lo tanto / por consiguiente|conséquence|indicatif
de ahí que|conséquence|subjonctif
siempre que / con tal de que|condition|subjonctif
a menos que|condition négative|subjonctif`,
      ex: [
        ["Aunque llueve, vamos a salir.", "Bien qu'il pleuve, nous allons sortir. (il pleut vraiment)"],
        ["Aunque llueva, saldremos.", "Même s'il pleut, nous sortirons."],
        ["Te presto el coche siempre que me lo devuelvas mañana.", "Je te prête la voiture à condition que tu me la rendes demain."]
      ],
      v: "sin embargo=cependant|no obstante=néanmoins|aunque=bien que, même si|por lo tanto=par conséquent|además=de plus|en cambio=en revanche|a pesar de=malgré|así que=donc, alors",
      x: [
        ["Te ayudo con tal de que me ___ después. (invitar, tú)", ["invites", "invitas", "invitarás"], 0, "con tal de que + subjonctif."],
        ["Estaba muy cansado; ___, terminó el maratón.", ["sin embargo", "por lo tanto", "además"], 0, "Opposition : sin embargo."],
        ["Saldremos mañana a menos que ___ mal tiempo. (hacer)", "haga", "a menos que + subjonctif."],
        ["« Même s'il me le demande, je ne le ferai pas. »", ["Aunque me lo pida, no lo haré.", "Aunque me lo pide, no lo haré.", "Aunque me lo pedirá, no lo haré."], 0, "Hypothèse : aunque + subjonctif."]
      ]
    }
  ],
  reading: {
    title: "La España vaciada",
    text: `Mientras las grandes ciudades no dejan de crecer, miles de pueblos del interior de España llevan décadas perdiendo habitantes. Es lo que se conoce como la «España vaciada», un fenómeno que afecta especialmente a provincias como Soria o Teruel, cuyas densidades de población se encuentran entre las más bajas de Europa.
Las causas son conocidas: la falta de empleo, el cierre de escuelas y centros de salud y una conexión a internet a menudo deficiente. Muchos jóvenes que se marcharon a estudiar a la ciudad nunca volvieron, de ahí que la población que queda esté cada vez más envejecida.
No obstante, en los últimos años han surgido iniciativas esperanzadoras. Algunos ayuntamientos ofrecen viviendas a bajo precio a familias dispuestas a instalarse, y el auge del teletrabajo ha permitido que ciertos profesionales se trasladen al campo sin renunciar a su empleo. Si estas medidas se hubieran tomado hace treinta años, quizá la situación sería hoy muy distinta.`,
    q: [
      ["Qu'est-ce que la « España vaciada » ?", ["Le dépeuplement des villages de l'intérieur", "La crise économique des grandes villes", "L'émigration des Espagnols à l'étranger"], 0, "… miles de pueblos del interior de España llevan décadas perdiendo habitantes."],
      ["Pourquoi la population qui reste vieillit-elle ?", ["Beaucoup de jeunes partis étudier en ville ne sont jamais revenus", "La natalité a augmenté", "Les retraités des villes s'y installent"], 0, "Muchos jóvenes que se marcharon a estudiar a la ciudad nunca volvieron."],
      ["Quel rôle a joué le télétravail ?", ["Il a permis à certains de s'installer à la campagne sans quitter leur emploi", "Il a vidé encore plus les villages", "Il a créé des emplois agricoles"], 0, "… ciertos profesionales se trasladen al campo sin renunciar a su empleo."]
    ]
  },
  writing: {
    prompt: "Rédigez une lettre formelle au maire de votre ville pour proposer un projet destiné à améliorer la vie du quartier (espaces verts, mobilité, culture…). Justifiez votre proposition et répondez aux objections possibles.",
    words: "180 à 220", min: 180,
    tips: ["des formules formelles (Estimado señor alcalde: … Atentamente)", "des connecteurs (no obstante, por consiguiente, siempre que)", "des relatifs soutenus (el cual, cuyo, lo cual)", "une hypothèse (si se hubiera…, si se creara…)"],
    model: `Estimado señor alcalde:
Me dirijo a usted en nombre de la asociación de vecinos de mi barrio, cuyo objetivo es mejorar la calidad de vida de sus habitantes. Quisiéramos proponerle la transformación del antiguo aparcamiento de la calle del Mercado en un jardín comunitario.
Este espacio, el cual lleva años prácticamente abandonado, podría convertirse en un lugar de encuentro para familias y personas mayores. Además, un jardín de estas características contribuiría a reducir la temperatura en verano, algo cada vez más necesario.
Somos conscientes de que algunos comerciantes temen perder plazas de aparcamiento. No obstante, varios estudios demuestran que las zonas verdes atraen a más peatones, lo cual beneficia al comercio local. Por consiguiente, creemos que el proyecto favorecería a todos, siempre que se acompañe de una mejora del transporte público.
Si este tipo de iniciativas se hubiera puesto en marcha antes, nuestro barrio no habría perdido tantos espacios públicos. Por ello, le agradeceríamos que estudiara nuestra propuesta y que nos concediera una reunión para presentársela en detalle.
A la espera de su respuesta, le saluda atentamente,
Marie Lefèvre, presidenta de la asociación`
  },
  test: [
    ["Si ___ antes, habríamos llegado a tiempo.", ["hubiéramos salido", "habríamos salido", "saliéramos habido"], 0],
    ["Ojalá no le ___ nada ayer.", ["hubiera dicho", "habría dicho", "he dicho"], 0],
    ["« Estoy enfermo. » → Dijo que ___ enfermo.", ["estaba", "está", "estuviera"], 0],
    ["« Llámame mañana. » → Me pidió que lo ___ al día siguiente.", ["llamara", "llamo", "llamaré"], 0],
    ["« Terminé el proyecto. » → Dijo que ___ el proyecto.", ["había terminado", "terminaría", "termina"], 0],
    ["Cela fait deux heures que j'attends : ___ dos horas esperando.", ["Llevo", "Sigo", "Acabo"], 0],
    ["Juan ___ fumar hace un año. (il a arrêté)", ["dejó de", "volvió a", "se puso a"], 0],
    ["El pueblo ___ calles son estrechas está en Cádiz.", ["cuyas", "cuyo", "que sus"], 0],
    ["Llegó tarde, ___ molestó a todos.", ["lo cual", "el cual", "cual"], 0],
    ["Te lo cuento con tal de que no se lo ___ a nadie.", ["digas", "dices", "dirás"], 0],
    ["Aunque ___ cansado, fue a trabajar. (il était vraiment fatigué)", ["estaba", "esté", "estará"], 0],
    ["No tenía experiencia; ___, consiguió el puesto.", ["no obstante", "por consiguiente", "así que"], 0]
  ]
};

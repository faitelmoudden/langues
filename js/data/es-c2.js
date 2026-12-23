window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.C2 = {
  name: "Maîtrise et style",
  goals: [
    "Comprendre et employer des expressions idiomatiques",
    "Maîtriser toutes les valeurs du pronom « se »",
    "Exprimer des concessions et des conditions complexes au subjonctif",
    "Choisir le bon verbe de changement (ponerse, volverse, hacerse…)",
    "Exprimer la probabilité et la supposition avec le futur et le conditionnel"
  ],
  lessons: [
    {
      t: "Les expressions idiomatiques",
      g: `<p>Les <b>expressions idiomatiques</b> (<em>modismos</em>) rendent la langue vivante et expressive. Leur sens ne se déduit pas des mots : il faut les apprendre en bloc, avec leur équivalent français, qui repose souvent sur une autre image.</p>
<p>La plupart appartiennent au registre courant ou familier : parfaites à l'oral et dans un texte vivant, à doser dans un écrit très formel. Certaines varient d'un pays hispanophone à l'autre ; celles-ci sont comprises partout.</p>`,
      tb: `Expression|Sens littéral|Équivalent français
estar en las nubes|être dans les nuages|être dans la lune
tomar el pelo a alguien|prendre les cheveux de quelqu'un|faire marcher quelqu'un
costar un ojo de la cara|coûter un œil du visage|coûter les yeux de la tête
meter la pata|mettre la patte|faire une gaffe
no tener pelos en la lengua|ne pas avoir de poils sur la langue|ne pas mâcher ses mots
ser pan comido|être du pain mangé|être un jeu d'enfant
dar en el clavo|frapper le clou|mettre dans le mille
tirar la casa por la ventana|jeter la maison par la fenêtre|faire des folies, ne pas regarder à la dépense`,
      ex: [
        ["No me tomes el pelo, que no estoy de humor.", "Ne me fais pas marcher, je ne suis pas d'humeur."],
        ["Metí la pata cuando le pregunté por su exmujer.", "J'ai fait une gaffe quand je lui ai demandé des nouvelles de son ex-femme."],
        ["Para su boda tiraron la casa por la ventana.", "Pour leur mariage, ils ont fait des folies."]
      ],
      v: "estar en las nubes=être dans la lune|tomar el pelo=faire marcher quelqu'un|costar un ojo de la cara=coûter les yeux de la tête|meter la pata=faire une gaffe|no tener pelos en la lengua=ne pas mâcher ses mots|ser pan comido=être un jeu d'enfant|dar en el clavo=mettre dans le mille|tirar la casa por la ventana=faire des folies",
      x: [
        ["« El examen fue pan comido. » signifie :", ["L'examen était très facile.", "L'examen a duré toute la journée.", "L'examen était raté."], 0, "ser pan comido = être un jeu d'enfant."],
        ["Quelqu'un qui dit franchement ce qu'il pense…", ["no tiene pelos en la lengua", "está en las nubes", "mete la pata"], 0, "no tener pelos en la lengua = ne pas mâcher ses mots."],
        ["Este coche me ha costado un ojo de la ___ .", "cara", "costar un ojo de la cara."],
        ["¿Hablas en serio o me estás tomando el ___ ?", "pelo", "tomar el pelo = faire marcher."]
      ]
    },
    {
      t: "Les valeurs de « se »",
      g: `<p>Le pronom <em>se</em> (et ses équivalents <em>me, te, nos, os</em>) recouvre des valeurs très différentes :</p>
<ul><li><b>réfléchi</b> : <em>Me lavo las manos.</em></li>
<li><b>réciproque</b> : <em>Se escriben cada semana.</em></li>
<li><b>verbe pronominal obligatoire</b> : <em>quejarse, arrepentirse, atreverse</em>.</li>
<li><b>passif et impersonnel</b> (vu en B2) : <em>Se venden pisos. Se vive bien.</em></li>
<li><b>remplaçant de le / les</b> : <em>Se lo expliqué.</em></li>
<li><b>involontaire</b> : <em>se</em> + COI + verbe, pour présenter un incident comme non voulu : <em>Se me olvidó la cartera</em> (j'ai oublié mon portefeuille, sans le faire exprès). Le verbe s'accorde avec la chose : <em>Se nos rompieron los vasos.</em></li>
<li><b>aspectuel</b> : insiste sur l'achèvement ou la totalité : <em>Se comió toda la tarta. Me leí el libro en un día.</em></li>
<li><b>changement de sens</b> : <em>ir / irse</em> (aller / s'en aller), <em>dormir / dormirse</em> (dormir / s'endormir), <em>llevar / llevarse</em> (porter / emporter).</li></ul>`,
      tb: `Valeur|Exemple|Traduction
réfléchi|Me lavo las manos.|Je me lave les mains.
réciproque|Se escriben cada semana.|Ils s'écrivent chaque semaine.
involontaire|Se me rompió el vaso.|J'ai cassé le verre (sans le vouloir).
aspectuel (totalité)|Se comió toda la pizza.|Il a mangé toute la pizza.
changement de sens|ir / irse ; dormir / dormirse|aller / s'en aller ; dormir / s'endormir
COI (le → se)|Se lo expliqué.|Je le lui ai expliqué.`,
      ex: [
        ["Se me han perdido las llaves otra vez.", "J'ai encore perdu mes clés."],
        ["Me leí la novela en una sola noche.", "J'ai lu tout le roman en une seule nuit."],
        ["Nos fuimos antes de que terminara la fiesta.", "Nous sommes partis avant la fin de la fête."]
      ],
      v: "olvidarse=oublier|romperse=se casser|caerse=tomber|irse=s'en aller|dormirse=s'endormir|quejarse=se plaindre|el vaso=le verre|la cartera=le portefeuille",
      x: [
        ["« J'ai oublié (sans le vouloir) mon parapluie. »", ["Se me olvidó el paraguas.", "Me se olvidó el paraguas.", "Se olvidé el paraguas."], 0, "Ordre : se + me + verbe accordé avec la chose oubliée."],
        ["A Pedro ___ le cayeron los platos. (pronom)", "se", "Se involontaire : se le cayeron."],
        ["« Se bebió toda la botella. » insiste sur…", ["la totalité de l'action", "la réciprocité", "le passif"], 0, "Valeur aspectuelle : totalité."],
        ["Estaba tan cansado que ___ dormí en el sofá. (pronom, yo)", "me", "dormirse = s'endormir : me dormí."]
      ]
    },
    {
      t: "Le subjonctif dans les concessions et conditions complexes",
      g: `<p>Plusieurs structures expriment la concession ou la condition avec le subjonctif :</p>
<ul><li><em>por mucho que / por más que</em> + subjonctif : « avoir beau » : <em>Por mucho que insistas, no iré.</em> (Avec l'indicatif, on présente un fait réel : <em>Por mucho que lo intento, no me sale.</em>)</li>
<li><em>por</em> + adjectif / adverbe + <em>que</em> + subjonctif : « aussi … que » : <em>Por difícil que sea, lo conseguiremos.</em></li>
<li><b>subjonctif redoublé</b> : « quoi que, quel que soit » : <em>digan lo que digan, pase lo que pase, sea como sea, quieras o no</em>.</li>
<li><em>como</em> + subjonctif : condition à valeur de menace ou de mise en garde : <em>Como no estudies, suspenderás.</em></li>
<li><em>a no ser que, salvo que, en caso de que</em> + subjonctif.</li></ul>`,
      tb: `Structure|Sens|Exemple
por mucho que + subjonctif|avoir beau|Por mucho que corras, no llegarás.
por + adjectif + que + subjonctif|aussi … que|Por raro que parezca, es verdad.
subjonctif redoublé|quoi que, quel que soit|Pase lo que pase, te apoyaré.
como + subjonctif|si (menace, mise en garde)|Como vuelvas a mentir, me voy.
a no ser que / salvo que + subjonctif|à moins que|Iremos, a no ser que llueva.
en caso de que + subjonctif|au cas où|En caso de que no venga, llámame.`,
      ex: [
        ["Por mucho que insistas, no cambiaré de opinión.", "Tu as beau insister, je ne changerai pas d'avis."],
        ["Digan lo que digan, yo confío en ella.", "Quoi qu'on dise, j'ai confiance en elle."],
        ["Como no te abrigues, te vas a resfriar.", "Si tu ne te couvres pas, tu vas t'enrhumer."]
      ],
      v: "insistir=insister|apoyar=soutenir|confiar en=avoir confiance en|abrigarse=se couvrir|resfriarse=s'enrhumer|suspender=échouer à, recaler|mentir=mentir|el riesgo=le risque",
      x: [
        ["Por mucho que ___, no te lo diré. (insistir, tú)", "insistas", "Concession hypothétique : por mucho que + subjonctif."],
        ["« Quoi qu'il arrive, je serai là. »", ["Pase lo que pase, estaré allí.", "Pasa lo que pasa, estaré allí.", "Pase lo que pasa, estaré allí."], 0, "Subjonctif redoublé : pase lo que pase."],
        ["Como no ___ ahora, perderemos el tren. (salir, nosotros)", ["salgamos", "salimos", "saldremos"], 0, "como + subjonctif = condition-menace."],
        ["Iremos a la playa, a no ser que ___ frío. (hacer)", "haga", "a no ser que + subjonctif."]
      ]
    },
    {
      t: "Les verbes de changement",
      g: `<p>Le français dit simplement « devenir » ; l'espagnol choisit le verbe selon la <b>nature du changement</b> :</p>
<ul><li><em>ponerse</em> + adjectif : changement <b>passager</b> et souvent soudain (émotion, état physique, aspect) : <em>ponerse rojo, nervioso, enfermo</em>.</li>
<li><em>volverse</em> + adjectif : changement <b>profond</b>, souvent involontaire, du caractère : <em>volverse loco, desconfiado, egoísta</em>.</li>
<li><em>hacerse</em> + adjectif / nom : changement <b>progressif ou volontaire</b> (profession, idéologie, religion, richesse) : <em>hacerse médico, rico, vegetariano</em>.</li>
<li><em>quedarse</em> + adjectif : <b>résultat</b> d'un événement, souvent négatif : <em>quedarse ciego, viudo, sin trabajo, sorprendido</em>.</li>
<li><em>convertirse en</em> + nom : transformation radicale.</li>
<li><em>llegar a ser</em> : aboutissement après un long parcours.</li></ul>`,
      tb: `Verbe|Type de changement|Exemple
ponerse|passager, soudain (émotion, aspect)|Se puso rojo de vergüenza.
volverse|profond, souvent involontaire (caractère)|Con los años se volvió muy desconfiado.
hacerse|progressif ou volontaire (profession, idées, richesse)|Se hizo abogado. Se hizo rico.
quedarse|résultat d'un événement|Se quedó sin palabras. Se quedó viuda.
convertirse en|transformation radicale (+ nom)|La aldea se convirtió en una gran ciudad.
llegar a ser|aboutissement après un long parcours|Llegó a ser presidenta de la empresa.`,
      ex: [
        ["Cuando le hablé de su ex, se puso muy nerviosa.", "Quand je lui ai parlé de son ex, elle est devenue très nerveuse."],
        ["Después del accidente se quedó ciego.", "Après l'accident, il est devenu aveugle."],
        ["Empezó como camarero y llegó a ser director del hotel.", "Il a commencé comme serveur et a fini par devenir directeur de l'hôtel."]
      ],
      v: "la vergüenza=la honte|desconfiado=méfiant|viudo, viuda=veuf, veuve|ciego=aveugle|la aldea=le hameau|el camarero=le serveur|nervioso=nerveux|famoso=célèbre",
      x: [
        ["Cuando vio la nota del examen, ___ muy contento.", ["se puso", "se volvió", "llegó a ser"], 0, "Réaction émotionnelle passagère : ponerse."],
        ["Con el éxito ___ muy arrogante.", ["se volvió", "se quedó", "llegó a ser"], 0, "Changement durable du caractère : volverse."],
        ["Tras perder su empleo, se ___ sin dinero. (quedar)", "quedó", "Résultat d'un événement : quedarse."],
        ["Mi primo se ___ vegetariano el año pasado. (hacer)", "hizo", "Changement volontaire : hacerse."]
      ]
    },
    {
      t: "Le futur et le conditionnel de probabilité",
      g: `<p>En espagnol, le futur et le conditionnel servent aussi à exprimer une <b>supposition</b>, là où le français dit « devoir », « sans doute » ou « peut-être » :</p>
<ul><li><b>futur simple</b> → supposition sur le <b>présent</b> : <em>¿Dónde está Ana? – Estará en casa.</em> (Elle doit être chez elle.)</li>
<li><b>futur antérieur</b> → supposition sur un <b>passé récent</b> : <em>Habrá perdido el autobús.</em> (Il a dû rater le bus.)</li>
<li><b>conditionnel</b> → supposition sur le <b>passé</b> : <em>Serían las diez cuando llegó.</em> (Il devait être dix heures.)</li>
<li><b>conditionnel passé</b> → supposition sur un passé antérieur : <em>Ya habría salido.</em></li></ul>
<p>Le futur sert aussi à <b>concéder</b> : <em>Será muy listo, pero no lo demuestra.</em> (Il est peut-être très intelligent, mais…), et à s'interroger : <em>¿Qué hora será?</em> (Quelle heure peut-il bien être ?)</p>`,
      tb: `Forme|Supposition sur…|Exemple|Traduction
futur simple|le présent|Tendrá unos cuarenta años.|Il doit avoir environ quarante ans.
futur antérieur|un passé récent|Se habrá dormido.|Il a dû s'endormir.
conditionnel|le passé|Serían las tres.|Il devait être trois heures.
conditionnel passé|un passé antérieur|Ya habría salido.|Il était sans doute déjà parti.
futur concessif|concession|Será caro, pero vale la pena.|C'est peut-être cher, mais ça vaut le coup.`,
      ex: [
        ["No contesta al teléfono; estará en una reunión.", "Il ne répond pas au téléphone ; il doit être en réunion."],
        ["¿Quién habrá dejado esta carta aquí?", "Qui a bien pu laisser cette lettre ici ?"],
        ["Cuando se conocieron, ella tendría unos veinte años.", "Quand ils se sont rencontrés, elle devait avoir une vingtaine d'années."]
      ],
      v: "la reunión=la réunion|contestar=répondre|la suposición=la supposition|probablemente=probablement|unos, unas (+ nombre)=environ|conocerse=se rencontrer, se connaître|listo=intelligent (ser), prêt (estar)|valer la pena=valoir la peine",
      x: [
        ["— ¿Dónde está Luis? — No sé, ___ en el gimnasio.", ["estará", "estuvo", "estaría habido"], 0, "Supposition sur le présent : futur."],
        ["Llegó muy tarde; ___ las doce de la noche. (ser, supposition)", "serían", "Supposition sur le passé : conditionnel."],
        ["« Il a dû oublier. » (supposition sur un passé récent)", ["Se le habrá olvidado.", "Se le olvidará.", "Se le olvidaría habido."], 0, "Futur antérieur de probabilité."],
        ["No ha venido. ___ enfermo, supongo. (estar, supposition)", "Estará", "Supposition sur le présent : futur."]
      ]
    }
  ],
  reading: {
    title: "Elogio de la lentitud",
    text: `Vivimos instalados en la prisa. Contestamos correos mientras comemos, escuchamos audiolibros a doble velocidad y presumimos de no tener tiempo, como si la agenda repleta fuera un certificado de importancia. Por mucho que nos quejemos del ritmo frenético, rara vez nos detenemos a preguntarnos quién nos ha impuesto esa carrera.
Frente a esta tiranía del reloj ha ido cobrando fuerza el llamado «movimiento lento», que propone recuperar el placer de hacer las cosas sin atropellarse: cocinar a fuego lento, leer sin mirar el móvil, conversar sin consultar la hora. Sus defensores no abogan por la pereza, sino por la atención; no se trata de hacer menos, sino de hacerlo mejor.
Cabría objetar que semejante propuesta es un lujo al alcance de pocos: quien encadena dos empleos difícilmente podrá permitirse el sosiego. La objeción es legítima, y sería ingenuo pasarla por alto. Con todo, quizá la lentitud no dependa tanto del tiempo disponible como de la manera de habitarlo. Al fin y al cabo, hasta el día más apretado esconde algún resquicio en el que, pase lo que pase, uno puede volver a ser dueño de sí mismo.`,
    q: [
      ["Que critique l'auteur dans le premier paragraphe ?", ["Le fait de voir un agenda surchargé comme un signe d'importance", "Le manque de loisirs culturels", "Les livres audio"], 0, "… como si la agenda repleta fuera un certificado de importancia."],
      ["Que défend le « mouvement lent » ?", ["L'attention et le plaisir de bien faire les choses", "La paresse et le refus du travail", "La suppression des téléphones portables"], 0, "… no abogan por la pereza, sino por la atención."],
      ["Comment l'auteur répond-il à l'objection selon laquelle la lenteur est un luxe ?", ["Il la juge légitime, mais pense que la lenteur dépend surtout de la manière d'habiter le temps", "Il la rejette comme absurde", "Il propose de réduire le temps de travail par la loi"], 0, "La objeción es legítima … no dependa tanto del tiempo disponible como de la manera de habitarlo."]
    ]
  },
  writing: {
    prompt: "Rédigez un essai : « Le tourisme permet-il vraiment de connaître une autre culture ? » Construisez une réflexion argumentée, nuancée et personnelle, dans un style soigné.",
    words: "220 à 270", min: 220,
    tips: ["des concessives complexes (por mucho que, por + adjectif + que)", "le futur ou le conditionnel de probabilité", "une ou deux expressions idiomatiques bien choisies", "des connecteurs soutenus (con todo, al fin y al cabo, cabe preguntarse)"],
    model: `¿Viajar es conocer?
Nunca se ha viajado tanto como hoy. Basta con asomarse a cualquier aeropuerto para comprobar que el turismo se ha convertido en un fenómeno de masas. Cabe preguntarse, sin embargo, si recorrer el mundo equivale realmente a comprenderlo.
Por mucho que nos esforcemos, una semana en una ciudad desconocida apenas permite rozar su superficie. El turista suele moverse por circuitos pensados para él, rodeado de otros turistas, y regresa a casa con cientos de fotos, pero sin haber cruzado una sola palabra con un vecino del lugar. En esos casos, el viaje no deja de ser un decorado: bonito, sí, pero ajeno.
Con todo, sería injusto meter a todos los viajeros en el mismo saco. Hay quien aprende el idioma antes de partir, quien se aloja en casas particulares o quien prefiere perderse por un barrio sin monumentos. Para ellos, el viaje se convierte en una auténtica escuela de humildad, pues obliga a cuestionar lo que uno daba por sentado.
Al fin y al cabo, la diferencia no estará tanto en el destino como en la actitud. Por lejos que vayamos, no conoceremos ninguna cultura si viajamos encerrados en nuestros prejuicios; en cambio, un trayecto corto puede resultar revelador si estamos dispuestos a escuchar. Quizá el verdadero viaje no consista en ver paisajes nuevos, sino en mirar con otros ojos.`
  },
  test: [
    ["« Il ne mâche pas ses mots. »", ["No tiene pelos en la lengua.", "Tiene la lengua larga.", "Mete la pata."], 0],
    ["« Ce voyage nous a coûté les yeux de la tête. » Este viaje nos ha costado ___ .", ["un ojo de la cara", "los ojos de la cabeza", "un brazo y una pierna"], 0],
    ["« J'ai fait une gaffe. »", ["Metí la pata.", "Di en el clavo.", "Tomé el pelo."], 0],
    ["« J'ai cassé mes lunettes (sans le vouloir). »", ["Se me rompieron las gafas.", "Me se rompieron las gafas.", "Se rompí las gafas."], 0],
    ["« Se comió todo el pastel. » Le « se » exprime…", ["la totalité, l'achèvement", "la réciprocité", "l'impersonnel"], 0],
    ["Por mucho que ___, no lo conseguirás. (tu as beau essayer)", ["lo intentes", "lo intentarás", "lo intentaras"], 0],
    ["___, seguiré adelante. (Quoi qu'ils disent)", ["Digan lo que digan", "Dicen lo que dicen", "Digan lo que dicen"], 0],
    ["Como no ___ ahora mismo, me enfado. (venir, tú)", ["vengas", "vienes", "vendrás"], 0],
    ["Al recibir la noticia, ___ pálido.", ["se puso", "se hizo", "llegó a ser"], 0],
    ["Después de años de esfuerzo, ___ directora del museo.", ["llegó a ser", "se puso", "se quedó"], 0],
    ["— ¿Qué hora es? — No sé, ___ las cinco. (supposition)", ["serán", "fueron", "serían sido"], 0],
    ["Cuando llegué, ___ las once de la noche. (supposition)", ["serían", "serán", "fueron sido"], 0]
  ]
};

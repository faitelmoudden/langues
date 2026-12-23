window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.B1 = {
  name: "Raconter et expliquer",
  goals: [
    "Raconter une histoire en combinant imperfecto et indefinido",
    "Parler de projets et formuler des demandes polies (futur, conditionnel)",
    "Éviter les répétitions grâce aux pronoms compléments",
    "Exprimer souhaits et volonté avec le subjonctif présent",
    "Donner des instructions et des conseils à l'impératif"
  ],
  lessons: [
    {
      t: "Indefinido ou imperfecto ?",
      g: `<p>Dans un récit au passé, les deux temps se complètent :</p>
<ul><li>L'<b>imperfecto</b> plante le <b>décor</b> : description, circonstances, habitudes, action en cours.</li>
<li>L'<b>indefinido</b> raconte les <b>événements</b> ponctuels et achevés qui font avancer l'histoire.</li></ul>
<p>Typiquement, une action en cours (imperfecto) est interrompue par un événement (indefinido) : <em>Estaba en la ducha cuando sonó el teléfono.</em></p>
<p>Certains verbes changent de sens : <em>conocía</em> (je connaissais) / <em>conocí</em> (j'ai fait la connaissance de) ; <em>sabía</em> (je savais) / <em>supe</em> (j'ai appris) ; <em>no quería</em> (je ne voulais pas) / <em>no quise</em> (j'ai refusé).</p>`,
      tb: `Imperfecto|Indefinido
décor : Hacía sol y había mucha gente.|événement : De repente empezó a llover.
habitude : Siempre comíamos a las dos.|fait unique : Ese día comimos a las cinco.
action en cours : Leía tranquilamente…|action qui interrompt : …cuando llamó Ana.
conocía a Pedro (je le connaissais déjà)|conocí a Pedro (je l'ai rencontré)`,
      ex: [
        ["Cuando salí de casa, llovía mucho.", "Quand je suis sorti de chez moi, il pleuvait beaucoup."],
        ["Dormía tranquilamente cuando sonó la alarma.", "Je dormais tranquillement quand l'alarme a sonné."],
        ["Conocí a mi mujer en una fiesta; era una noche de verano.", "J'ai rencontré ma femme à une fête ; c'était une nuit d'été."]
      ],
      v: "de repente=soudain|mientras=pendant que|sonar=sonner|la ducha=la douche|la fiesta=la fête|la alarma=l'alarme|tranquilamente=tranquillement|ocurrir=se produire",
      x: [
        ["Mientras yo ___ la cena, llegaron mis amigos.", ["preparaba", "preparé", "he preparado"], 0, "Action en cours interrompue : imperfecto."],
        ["Ayer ___ a una chica muy simpática en la biblioteca.", ["conocí", "conocía", "conozco"], 0, "Rencontre ponctuelle : indefinido (conocí = j'ai fait la connaissance)."],
        ["Cuando llegamos a la playa, ___ mucho viento. (hacer)", "hacía", "Description du décor : imperfecto."],
        ["Leía el periódico cuando de repente ___ el teléfono. (sonar)", "sonó", "Événement soudain : indefinido."]
      ]
    },
    {
      t: "Le futur et le conditionnel",
      g: `<p>Le <b>futur simple</b> se forme sur l'<b>infinitif entier</b> + <em>-é, -ás, -á, -emos, -éis, -án</em> : <em>hablaré, comeré, viviré</em>.</p>
<p>Le <b>conditionnel</b> se forme aussi sur l'infinitif + <em>-ía, -ías, -ía, -íamos, -íais, -ían</em> : <em>hablaría</em>.</p>
<p>Les deux temps partagent les mêmes radicaux irréguliers : <em>tener → tendr-, poder → podr-, salir → saldr-, venir → vendr-, poner → pondr-, hacer → har-, decir → dir-, saber → sabr-, querer → querr-, haber → habr-</em>.</p>
<p>Le conditionnel sert à la <b>politesse</b> (<em>¿Podría ayudarme?</em>), au <b>conseil</b> (<em>Yo que tú, iría</em> ; <em>Deberías descansar</em>) et au <b>souhait</b> (<em>Me gustaría…</em>). À l'oral, le futur proche <em>ir a</em> + infinitif est très fréquent.</p>`,
      tb: `Pronom|Futur (hablar)|Conditionnel (hablar)|Futur (tener)|Conditionnel (hacer)
yo|hablaré|hablaría|tendré|haría
tú|hablarás|hablarías|tendrás|harías
él / ella / usted|hablará|hablaría|tendrá|haría
nosotros/as|hablaremos|hablaríamos|tendremos|haríamos
vosotros/as|hablaréis|hablaríais|tendréis|haríais
ellos / ellas / ustedes|hablarán|hablarían|tendrán|harían`,
      ex: [
        ["El año que viene viviré en Barcelona.", "L'année prochaine, je vivrai à Barcelone."],
        ["¿Podría decirme dónde está la estación?", "Pourriez-vous me dire où est la gare ?"],
        ["Me gustaría aprender a tocar la guitarra.", "J'aimerais apprendre à jouer de la guitare."]
      ],
      v: "el año que viene=l'année prochaine|mañana=demain|pronto=bientôt|la estación=la gare|me gustaría=j'aimerais|deberías=tu devrais|el futuro=l'avenir|tocar=jouer (d'un instrument), toucher",
      x: [
        ["Mañana ___ a mi madre. (llamar, yo, futur)", "llamaré", "Futur : infinitif + -é."],
        ["El sábado ___ una fiesta en casa. (hacer, nosotros, futur)", "haremos", "hacer → radical har- : haremos."],
        ["Conseil : « Yo que tú, ___ al médico. »", ["iría", "iré", "voy"], 0, "Conseil : conditionnel."],
        ["Futur de « salir » (ellos) :", ["saldrán", "salirán", "salerán"], 0, "salir → radical saldr-."]
      ]
    },
    {
      t: "Les pronoms compléments",
      g: `<p>Les pronoms COD (<em>lo, la, los, las</em>…) et COI (<em>le, les</em>…) se placent <b>devant le verbe conjugué</b> : <em>Lo compro.</em></p>
<p>Ils s'<b>attachent à la fin</b> d'un infinitif, d'un gérondif ou d'un impératif affirmatif : <em>Quiero verlo</em> (ou <em>Lo quiero ver</em>), <em>Estoy leyéndolo</em>, <em>¡Cómpralo!</em></p>
<p>Quand il y a deux pronoms, le COI vient en premier : <em>Me lo da.</em> Et <em>le / les</em> devant <em>lo, la, los, las</em> devient <b>se</b> : <em>Se lo doy</em> (je le lui donne), jamais « le lo ».</p>
<p>En Espagne, on accepte <em>le</em> comme COD pour une personne de sexe masculin (<em>leísmo</em>) : <em>Le veo</em> = <em>Lo veo</em>.</p>`,
      tb: `Personne|COD|COI
yo|me|me
tú|te|te
él / ella / usted|lo / la|le (→ se)
nosotros/as|nos|nos
vosotros/as|os|os
ellos / ellas / ustedes|los / las|les (→ se)`,
      ex: [
        ["¿Conoces a Marta? – Sí, la conozco.", "Tu connais Marta ? – Oui, je la connais."],
        ["Le he escrito una carta a mi abuela.", "J'ai écrit une lettre à ma grand-mère."],
        ["¿El libro? Se lo di a Pedro ayer.", "Le livre ? Je l'ai donné à Pedro hier."]
      ],
      v: "dar=donner|regalar=offrir|prestar=prêter|enviar=envoyer|decir=dire|la carta=la lettre|el regalo=le cadeau|devolver=rendre",
      x: [
        ["¿Compras el pan? – Sí, ___ compro.", ["lo", "la", "le"], 0, "el pan, masculin singulier, COD : lo."],
        ["¿Le das las llaves a Juan? – Sí, ___ doy.", ["se las", "le las", "las le"], 0, "le + las → se las."],
        ["Quiero ver la película. → Quiero ___ . (pronom attaché)", "verla", "Le pronom s'attache à l'infinitif : verla."],
        ["A mis padres ___ envío una postal. (COI)", "les", "COI pluriel : les."]
      ]
    },
    {
      t: "Le subjonctif présent : formation et souhaits",
      g: `<p><b>Formation</b> : on part de la 1<sup>re</sup> personne du présent (<em>yo</em>), on enlève le <em>-o</em> et on ajoute les terminaisons « inversées » : <em>-e</em> pour les verbes en -ar, <em>-a</em> pour les verbes en -er / -ir.</p>
<p><em>hablo → hable</em> ; <em>como → coma</em> ; <em>tengo → tenga</em> ; <em>hago → haga</em> ; <em>salgo → salga</em>.</p>
<p>Irréguliers : <em>ser → sea, ir → vaya, estar → esté, saber → sepa, dar → dé, haber → haya</em>.</p>
<p><b>Emplois</b> :</p>
<ul><li>volonté ou souhait avec deux sujets différents : <em>Quiero que vengas. Espero que estés bien.</em> (même sujet → infinitif : <em>Quiero venir.</em>)</li>
<li>après <em>ojalá</em> : <em>Ojalá haga sol.</em></li>
<li>dans les vœux : <em>¡Que te mejores! ¡Que lo pases bien!</em></li></ul>`,
      tb: `Pronom|hablar|comer|tener|ser|ir
yo|hable|coma|tenga|sea|vaya
tú|hables|comas|tengas|seas|vayas
él / ella / usted|hable|coma|tenga|sea|vaya
nosotros/as|hablemos|comamos|tengamos|seamos|vayamos
vosotros/as|habléis|comáis|tengáis|seáis|vayáis
ellos / ellas / ustedes|hablen|coman|tengan|sean|vayan`,
      ex: [
        ["Quiero que vengas a mi cumpleaños.", "Je veux que tu viennes à mon anniversaire."],
        ["Ojalá haga buen tiempo mañana.", "Pourvu qu'il fasse beau demain."],
        ["¡Que tengas un buen viaje!", "Bon voyage !"]
      ],
      v: "ojalá=pourvu que|esperar=espérer, attendre|desear=souhaiter|el cumpleaños=l'anniversaire|el viaje=le voyage|mejorarse=se rétablir|la suerte=la chance|pasarlo bien=bien s'amuser",
      x: [
        ["Espero que ___ bien. (estar, tú)", "estés", "estar → subjonctif : estés."],
        ["Mis padres quieren que yo ___ Medicina.", ["estudie", "estudio", "estudiar"], 0, "Deux sujets différents : querer que + subjonctif."],
        ["Ojalá ___ suerte en el examen. (tener, nosotros)", "tengamos", "tengo → tenga → tengamos."],
        ["Quelle phrase est correcte ?", ["Quiero ir al cine.", "Quiero que yo vaya al cine.", "Quiero que ir al cine."], 0, "Même sujet : infinitif."]
      ]
    },
    {
      t: "L'impératif",
      g: `<p><b>Affirmatif</b> :</p>
<ul><li><em>tú</em> : 3<sup>e</sup> personne du singulier du présent : <em>habla, come, escribe</em>. Irréguliers : <em>ten, ven, pon, sal, haz, di, ve, sé</em>.</li>
<li><em>vosotros</em> : infinitif avec <em>-d</em> au lieu de <em>-r</em> : <em>hablad, comed, escribid</em>.</li>
<li><em>usted, ustedes, nosotros</em> : formes du subjonctif : <em>hable, hablen, hablemos</em>.</li></ul>
<p><b>Négatif</b> : toujours le subjonctif : <em>no hables, no comáis, no salgan</em>.</p>
<p>Les pronoms s'attachent à l'impératif affirmatif (avec un accent écrit pour garder l'accent tonique) : <em>dímelo, siéntate</em>. Au négatif, ils se placent devant : <em>no me lo digas, no te sientes</em>.</p>`,
      tb: `|tú|usted|vosotros|ustedes
hablar (affirmatif)|habla|hable|hablad|hablen
hablar (négatif)|no hables|no hable|no habléis|no hablen
comer (affirmatif)|come|coma|comed|coman
venir (affirmatif)|ven|venga|venid|vengan
hacer (affirmatif)|haz|haga|haced|hagan`,
      ex: [
        ["Ven aquí y siéntate.", "Viens ici et assieds-toi."],
        ["No te preocupes, todo saldrá bien.", "Ne t'inquiète pas, tout ira bien."],
        ["Pase, por favor.", "Entrez, je vous en prie."]
      ],
      v: "sentarse=s'asseoir|preocuparse=s'inquiéter|pasar=entrer, passer|girar=tourner|seguir recto=continuer tout droit|cruzar=traverser|la derecha=la droite|la izquierda=la gauche",
      x: [
        ["¡___ la puerta, por favor! (cerrar, tú)", "Cierra", "Impératif tú = 3e personne du présent : cierra."],
        ["Négatif de « habla » (tú) :", ["no hables", "no habla", "no hablas"], 0, "Négatif : subjonctif."],
        ["___ la primera calle a la derecha. (tomar, usted)", "Tome", "usted → subjonctif : tome."],
        ["« Dis-le-moi ! » (tú)", ["¡Dímelo!", "¡Me lo di!", "¡Dilo me!"], 0, "Pronoms attachés : di + me + lo, avec accent."]
      ]
    }
  ],
  reading: {
    title: "Un cambio de vida",
    text: `Hace cinco años, Clara trabajaba en un banco en Madrid. Ganaba bien, pero estaba siempre cansada y casi no veía a sus amigos. Un día, mientras esperaba el metro, recibió un mensaje de su prima: le ofrecía un trabajo en su pequeño hotel rural en Galicia.
Al principio, Clara no quería aceptar. Le daba miedo dejar la ciudad y empezar de cero. Pero después de pensarlo durante varias semanas, decidió intentarlo. «Si no lo hago ahora, no lo haré nunca», le dijo a su madre.
Hoy Clara dirige el hotel con su prima y está encantada. Gana menos dinero, pero tiene tiempo para pasear, leer y cocinar. «Mis amigos me preguntan si echo de menos Madrid. Les contesto que no, aunque me gustaría tener un buen cine cerca», dice riendo.`,
    q: [
      ["Comment était la vie de Clara à Madrid ?", ["Elle gagnait bien sa vie mais était toujours fatiguée", "Elle était au chômage", "Elle travaillait dans un hôtel"], 0, "Ganaba bien, pero estaba siempre cansada."],
      ["Comment a-t-elle reçu l'offre de travail ?", ["Par un message de sa cousine", "Par une annonce dans le métro", "Par sa mère"], 0, "… recibió un mensaje de su prima."],
      ["Qu'est-ce qui lui manque un peu ?", ["Un bon cinéma à proximité", "Son salaire", "Ses collègues de la banque"], 0, "… me gustaría tener un buen cine cerca."]
    ]
  },
  writing: {
    prompt: "Écrivez un e-mail à un ami hispanophone qui va visiter votre ville : racontez une anecdote d'un de vos voyages, puis donnez-lui des conseils pour sa visite.",
    words: "100 à 120", min: 100,
    tips: ["l'imperfecto et l'indefinido pour l'anecdote", "le futur pour les projets", "l'impératif et le conditionnel pour les conseils", "les pronoms compléments (te lo recomiendo)"],
    model: `¡Hola, Andrés!
¡Qué bien que vengas a Lyon el mes que viene! Te va a encantar.
Te cuento una anécdota: el año pasado, cuando estaba en Lisboa, perdí mi cartera en un tranvía. Estaba muy preocupado, pero al día siguiente un señor me llamó porque la había encontrado. ¡No faltaba nada!
Aquí tienes algunos consejos para tu visita. Primero, sube a la colina de Fourvière: desde allí verás toda la ciudad. Después, pasea por el barrio antiguo y prueba la comida típica en un «bouchon». Yo que tú, no alquilaría un coche: el metro y las bicis son muy prácticos. Si quieres, te enseñaré mis rincones favoritos el sábado.
Un abrazo,
Nicolas`
  },
  test: [
    ["Cuando ___ pequeño, vivía en Toledo.", ["era", "fui", "sería"], 0],
    ["Estábamos cenando cuando ___ la luz.", ["se fue", "se iba", "se va"], 0],
    ["Ayer ___ a tu hermano en la calle.", ["vi", "veía", "he visto"], 0],
    ["El año que viene ___ en Chile. (vivir, yo)", ["viviré", "viviría", "vivía"], 0],
    ["¿___ usted cerrar la ventana, por favor?", ["Podría", "Pudo", "Podrá"], 0],
    ["Futur de « decir » (yo) :", ["diré", "deciré", "dicaré"], 0],
    ["¿Has visto a Ana? – Sí, ___ he visto esta mañana.", ["la", "le", "lo"], 0],
    ["¿Me prestas tu bici? – Sí, ___ presto.", ["te la", "te lo", "se la"], 0],
    ["Espero que ___ bien el fin de semana. (pasarlo, vosotros)", ["lo paséis", "lo pasáis", "lo pasar"], 0],
    ["Ojalá no ___ mañana.", ["llueva", "llueve", "lloverá"], 0],
    ["No ___ tan rápido, por favor. (hablar, tú)", ["hables", "hablas", "habla"], 0],
    ["Impératif de « hacer » (tú, affirmatif) :", ["haz", "hace", "haga"], 0]
  ]
};

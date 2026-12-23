window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.A2 = {
  name: "Le quotidien",
  goals: [
    "Parler de ses habitudes avec les verbes irréguliers courants",
    "Exprimer ses goûts, ses préférences et ses douleurs (gustar, doler)",
    "Parler d'expériences récentes (pretérito perfecto)",
    "Raconter des faits passés (pretérito indefinido)",
    "Décrire le passé et les habitudes d'autrefois (imperfecto)"
  ],
  lessons: [
    {
      t: "Les verbes irréguliers au présent",
      g: `<p>Beaucoup de verbes courants changent leur voyelle de radical quand elle est accentuée, c'est-à-dire à <b>toutes les personnes sauf nosotros et vosotros</b> :</p>
<ul><li><em>e → ie</em> : <em>querer → quiero</em>, <em>empezar → empiezo</em>, <em>pensar → pienso</em></li>
<li><em>o → ue</em> : <em>poder → puedo</em>, <em>dormir → duermo</em>, <em>volver → vuelvo</em></li>
<li><em>e → i</em> (verbes en -ir) : <em>pedir → pido</em>, <em>repetir → repito</em></li></ul>
<p>D'autres verbes ne sont irréguliers qu'à la <b>1<sup>re</sup> personne</b> : <em>hacer → hago, poner → pongo, salir → salgo, conocer → conozco, saber → sé, ver → veo</em>.</p>
<p><em>ir</em> (aller) est totalement irrégulier. <em>ir a</em> + infinitif exprime le futur proche : <em>Voy a comer.</em></p>`,
      tb: [`Pronom|querer (e → ie)|poder (o → ue)|pedir (e → i)|ir
yo|quiero|puedo|pido|voy
tú|quieres|puedes|pides|vas
él / ella / usted|quiere|puede|pide|va
nosotros/as|queremos|podemos|pedimos|vamos
vosotros/as|queréis|podéis|pedís|vais
ellos / ellas / ustedes|quieren|pueden|piden|van`,
`Infinitif|1re personne|Sens
hacer|hago|faire
poner|pongo|mettre
salir|salgo|sortir
conocer|conozco|connaître
saber|sé|savoir`],
      ex: [
        ["¿Puedes cerrar la puerta, por favor?", "Peux-tu fermer la porte, s'il te plaît ?"],
        ["Salgo de casa a las ocho.", "Je sors de chez moi à huit heures."],
        ["Mañana vamos a la playa.", "Demain, nous allons à la plage."]
      ],
      v: "querer=vouloir, aimer|poder=pouvoir|pedir=demander, commander|dormir=dormir|volver=revenir, rentrer|empezar=commencer|salir=sortir|conocer=connaître",
      x: [
        ["Yo no ___ ir a la fiesta. (poder)", "puedo", "o → ue : yo puedo."],
        ["¿A qué hora ___ la película? (empezar)", "empieza", "e → ie : la película empieza."],
        ["Nosotros ___ a las once.", ["dormimos", "duermimos", "duermemos"], 0, "Pas de diphtongue avec nosotros : dormimos."],
        ["Yo ___ los deberes por la tarde. (hacer)", ["hago", "hace", "hazo"], 0, "hacer est irrégulier à la 1re personne : hago."]
      ]
    },
    {
      t: "Gustar et les verbes du même type",
      g: `<p>Avec <em>gustar</em> (plaire), la construction est inversée : <b>ce qui plaît est le sujet</b>, la personne est un complément.</p>
<ul><li><em>me gusta</em> + nom singulier ou infinitif : <em>Me gusta el cine. Me gusta bailar.</em></li>
<li><em>me gustan</em> + nom pluriel : <em>Me gustan los libros.</em></li></ul>
<p>Pour insister ou préciser, on ajoute <em>a mí, a ti, a él, a María…</em> : <em>A mi hermana le gusta el té.</em></p>
<p>Pour réagir : <em>A mí también</em> (moi aussi) / <em>A mí tampoco</em> (moi non plus) / <em>A mí sí</em> (moi si) / <em>A mí no</em> (pas moi).</p>
<p>Même construction : <em>encantar</em> (adorer), <em>interesar</em>, <em>molestar</em> (déranger), <em>doler</em> (faire mal) : <em>Me duele la cabeza</em> (j'ai mal à la tête).</p>`,
      tb: `Insistance|Pronom|+ singulier / infinitif|+ pluriel
(a mí)|me|gusta el cine|gustan los libros
(a ti)|te|gusta bailar|gustan las películas
(a él / ella / usted)|le|gusta el té|gustan los gatos
(a nosotros/as)|nos|gusta viajar|gustan los museos
(a vosotros/as)|os|gusta la música|gustan los deportes
(a ellos / ellas / ustedes)|les|gusta cocinar|gustan las fiestas`,
      ex: [
        ["Me gusta mucho el chocolate.", "J'aime beaucoup le chocolat."],
        ["A mi hermana le encantan los gatos.", "Ma sœur adore les chats."],
        ["Me duele la cabeza.", "J'ai mal à la tête."]
      ],
      v: "gustar=plaire|encantar=adorer|doler=faire mal|interesar=intéresser|la cabeza=la tête|bailar=danser|viajar=voyager|el deporte=le sport",
      x: [
        ["A Juan le ___ los deportes.", ["gustan", "gusta", "gustas"], 0, "los deportes est pluriel : gustan."],
        ["A nosotros ___ gusta viajar.", "nos", "a nosotros → nos."],
        ["— No me gusta el café. — A mí ___ . (moi non plus)", ["tampoco", "también", "sí"], 0, "Accord avec une phrase négative : tampoco."],
        ["Me ___ los pies después de correr. (doler)", "duelen", "los pies est pluriel ; doler diphtongue : duelen."]
      ]
    },
    {
      t: "Le pretérito perfecto (passé composé)",
      g: `<p>Le <b>pretérito perfecto</b> se forme avec <em>haber</em> au présent + participe passé (<em>-ado</em> pour les verbes en -ar, <em>-ido</em> pour les verbes en -er / -ir). Le participe est <b>invariable</b> et rien ne se place entre <em>haber</em> et le participe : <em>Ya lo he hecho.</em></p>
<p>En Espagne, il s'emploie pour un passé <b>lié au présent</b> : avec <em>hoy, esta mañana, esta semana, este año, ya, todavía no, alguna vez, nunca</em>. En Amérique latine, on emploie plus souvent l'indefinido.</p>
<p>Participes irréguliers fréquents : <em>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto</em>.</p>`,
      tb: [`Pronom|haber|+ participe
yo|he|hablado
tú|has|comido
él / ella / usted|ha|vivido
nosotros/as|hemos|hecho
vosotros/as|habéis|visto
ellos / ellas / ustedes|han|escrito`,
`Infinitif|Participe irrégulier
hacer|hecho
decir|dicho
ver|visto
escribir|escrito
poner|puesto
volver|vuelto
abrir|abierto
romper|roto`],
      ex: [
        ["Esta mañana he desayunado en un bar.", "Ce matin, j'ai pris mon petit-déjeuner dans un bar."],
        ["¿Alguna vez has estado en México?", "Es-tu déjà allé au Mexique ?"],
        ["Todavía no hemos terminado.", "Nous n'avons pas encore fini."]
      ],
      v: "ya=déjà|todavía no=pas encore|nunca=jamais|alguna vez=déjà (une fois)|desayunar=prendre le petit-déjeuner|terminar=finir, terminer|esta mañana=ce matin|abrir=ouvrir",
      x: [
        ["Hoy ___ trabajado mucho. (yo)", "he", "haber, 1re personne : he."],
        ["¿Habéis ___ la última película de Almodóvar?", ["visto", "veído", "vido"], 0, "ver → visto (irrégulier)."],
        ["Todavía no he ___ la carta. (escribir)", "escrito", "escribir → escrito (irrégulier)."],
        ["Quelle phrase est correcte ?", ["Ya lo he hecho.", "He ya lo hecho.", "Lo ya he hecho."], 0, "Rien ne s'intercale entre haber et le participe."]
      ]
    },
    {
      t: "Le pretérito indefinido (passé simple)",
      g: `<p>L'<b>indefinido</b> exprime une action <b>terminée</b> dans un passé coupé du présent. Il s'emploie avec <em>ayer, anoche, el año pasado, en 2010, hace dos años</em>… C'est le temps du récit, très courant à l'oral (on le traduit souvent par un passé composé).</p>
<ul><li>-ar : <em>-é, -aste, -ó, -amos, -asteis, -aron</em></li>
<li>-er / -ir : <em>-í, -iste, -ió, -imos, -isteis, -ieron</em></li></ul>
<p>Irréguliers fréquents : <em>ser</em> et <em>ir</em> ont les mêmes formes (<em>fui, fuiste, fue…</em>), <em>tener → tuve</em>, <em>estar → estuve</em>, <em>hacer → hice, hizo</em>, <em>poder → pude</em>, <em>poner → puse</em>, <em>venir → vine</em>, <em>decir → dije</em>. Ces formes irrégulières ne portent pas d'accent écrit.</p>
<p>Orthographe : <em>llegar → llegué</em>, <em>buscar → busqué</em>, <em>empezar → empecé</em>.</p>`,
      tb: `Pronom|hablar|comer|ser / ir|tener|hacer
yo|hablé|comí|fui|tuve|hice
tú|hablaste|comiste|fuiste|tuviste|hiciste
él / ella / usted|habló|comió|fue|tuvo|hizo
nosotros/as|hablamos|comimos|fuimos|tuvimos|hicimos
vosotros/as|hablasteis|comisteis|fuisteis|tuvisteis|hicisteis
ellos / ellas / ustedes|hablaron|comieron|fueron|tuvieron|hicieron`,
      ex: [
        ["Ayer fui al cine con Laura.", "Hier, je suis allé au cinéma avec Laura."],
        ["El verano pasado viajamos a Perú.", "L'été dernier, nous sommes partis au Pérou."],
        ["¿Qué hiciste el fin de semana?", "Qu'as-tu fait le week-end ?"]
      ],
      v: "ayer=hier|anoche=hier soir|el año pasado=l'année dernière|hace dos años=il y a deux ans|llegar=arriver|el verano=l'été|nacer=naître|la semana pasada=la semaine dernière",
      x: [
        ["Ayer ___ a mis abuelos. (visitar, yo)", "visité", "Verbe en -ar, yo : -é → visité."],
        ["El año pasado ellos ___ a Cuba. (ir)", ["fueron", "fue", "fuisteis"], 0, "ir, ellos : fueron."],
        ["¿Qué ___ tú anoche? (hacer)", "hiciste", "hacer, tú : hiciste."],
        ["Picasso ___ en Málaga en 1881.", ["nació", "nacía", "ha nacido"], 0, "Fait ponctuel et daté : indefinido."]
      ]
    },
    {
      t: "Le pretérito imperfecto (imparfait)",
      g: `<p>L'<b>imperfecto</b> sert à <b>décrire</b> le passé (personnes, lieux, circonstances) et à parler des <b>habitudes</b> d'autrefois : <em>Cuando era niño, vivía en el campo.</em></p>
<ul><li>-ar : <em>-aba, -abas, -aba, -ábamos, -abais, -aban</em></li>
<li>-er / -ir : <em>-ía, -ías, -ía, -íamos, -íais, -ían</em></li></ul>
<p>Il n'y a que <b>trois verbes irréguliers</b> : <em>ser</em> (era), <em>ir</em> (iba) et <em>ver</em> (veía).</p>
<p>Marqueurs fréquents : <em>antes, de niño, siempre, todos los días, a menudo, normalmente</em>.</p>`,
      tb: `Pronom|hablar|tener|vivir|ser|ir|ver
yo|hablaba|tenía|vivía|era|iba|veía
tú|hablabas|tenías|vivías|eras|ibas|veías
él / ella / usted|hablaba|tenía|vivía|era|iba|veía
nosotros/as|hablábamos|teníamos|vivíamos|éramos|íbamos|veíamos
vosotros/as|hablabais|teníais|vivíais|erais|ibais|veíais
ellos / ellas / ustedes|hablaban|tenían|vivían|eran|iban|veían`,
      ex: [
        ["Cuando era pequeña, vivía en un pueblo.", "Quand j'étais petite, je vivais dans un village."],
        ["Todos los veranos íbamos a la playa.", "Tous les étés, nous allions à la plage."],
        ["Mi abuelo tenía un perro muy grande.", "Mon grand-père avait un très grand chien."]
      ],
      v: "antes=avant, autrefois|de niño=enfant (quand j'étais enfant)|a menudo=souvent|siempre=toujours|el pueblo=le village|el abuelo=le grand-père|jugar=jouer|el campo=la campagne",
      x: [
        ["De niño, yo ___ al fútbol todos los días. (jugar)", "jugaba", "Habitude passée : imperfecto, jugaba."],
        ["Antes nosotros ___ en Granada.", ["vivíamos", "vivíais", "vivían"], 0, "nosotros : vivíamos."],
        ["Cuando ___ joven, mi madre trabajaba en París. (ser)", "era", "ser est irrégulier : era."],
        ["Imparfait de « ver » (yo) :", ["veía", "vía", "veí"], 0, "ver → veía (irrégulier)."]
      ]
    }
  ],
  reading: {
    title: "Mis vacaciones en Asturias",
    text: `El verano pasado fui de vacaciones a Asturias, en el norte de España, con mi familia. Cuando era niña, íbamos siempre al sur, a Andalucía, porque a mi padre le encanta el calor. Pero este año queríamos algo diferente.
Asturias me sorprendió mucho. Hay montañas muy verdes, pueblos pequeños y playas preciosas. El tiempo era fresco y llovió dos días, pero no fue un problema: visitamos museos y probamos la comida típica, como la fabada y el queso de Cabrales.
Lo que más me gustó fue una excursión a los Picos de Europa. Caminamos seis horas y vimos unos paisajes increíbles. ¡Quiero volver el año que viene!`,
    q: [
      ["Où la famille allait-elle en vacances autrefois ?", ["En Andalousie", "Dans les Asturies", "À l'étranger"], 0, "Cuando era niña, íbamos siempre al sur, a Andalucía."],
      ["Qu'ont-ils fait les jours de pluie ?", ["Ils ont visité des musées et goûté la cuisine locale", "Ils sont restés à l'hôtel", "Ils sont allés à la plage"], 0, "… visitamos museos y probamos la comida típica."],
      ["Qu'est-ce qui lui a le plus plu ?", ["Une randonnée dans les Picos de Europa", "La plage", "Le fromage"], 0, "Lo que más me gustó fue una excursión a los Picos de Europa."]
    ]
  },
  writing: {
    prompt: "Écrivez à un(e) ami(e) pour raconter comment étaient vos vacances quand vous étiez enfant, puis ce que vous avez fait l'été dernier.",
    words: "60 à 80", min: 60,
    tips: ["l'imperfecto pour les habitudes (íbamos, jugaba…)", "l'indefinido pour les faits (fui, visité…)", "gustar / encantar", "des repères : cuando era niño, el verano pasado, después"],
    model: `¡Hola, Lucía!
Cuando era niño, pasaba todos los veranos en el pueblo de mis abuelos, en Bretaña. Jugaba con mis primos en la playa y por la noche comíamos crepes. Me encantaban esas vacaciones.
El verano pasado hice algo muy diferente: fui a Barcelona con unos amigos. Visitamos la Sagrada Familia, paseamos por el barrio Gótico y comimos paella en la playa. Hizo mucho calor, pero lo pasamos genial.
¿Y tú? ¿Qué hiciste en vacaciones?
Un beso,
Hugo`
  },
  test: [
    ["¿___ (tú) venir mañana? (poder)", ["Puedes", "Podes", "Pudes"], 0],
    ["Yo no ___ la respuesta. (saber)", ["sé", "sabo", "sabe"], 0],
    ["A mis padres les ___ viajar.", ["encanta", "encantan", "encantas"], 0],
    ["¿Te ___ estos zapatos?", ["gustan", "gusta", "gustas"], 0],
    ["Esta mañana ___ a las siete. (levantarse, yo)", ["me he levantado", "he me levantado", "me levantado he"], 0],
    ["¿Has ___ la ventana?", ["abierto", "abrido", "abrito"], 0],
    ["Ayer Marta ___ una tarta. (hacer)", ["hizo", "hació", "hice"], 0],
    ["En 2019 nosotros ___ a Japón.", ["fuimos", "íbamos", "hemos ido"], 0],
    ["Cuando era pequeño, siempre ___ al parque con mi abuelo.", ["iba", "fui", "he ido"], 0],
    ["Imparfait de « ser » (nosotros) :", ["éramos", "seíamos", "fuimos"], 0],
    ["Ellos ___ la cuenta al camarero. (pedir)", ["piden", "peden", "pidan"], 0],
    ["— Me encanta el chocolate. — A mí ___ . (moi aussi)", ["también", "tampoco", "sí"], 0]
  ]
};

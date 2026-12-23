window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.A1 = {
  name: "Premiers pas",
  goals: [
    "Saluer, se présenter et présenter quelqu'un",
    "Prononcer correctement les sons espagnols et placer l'accent tonique",
    "Utiliser les articles, le genre et le pluriel",
    "Conjuguer les verbes réguliers au présent",
    "Distinguer ser, estar et hay"
  ],
  lessons: [
    {
      t: "L'alphabet et la prononciation",
      g: `<p>L'alphabet espagnol compte 27 lettres : celles du français plus le <em>ñ</em>. L'espagnol se lit comme il s'écrit et <b>toutes les voyelles se prononcent</b> : <em>e</em> = [é], <em>u</em> = [ou]. Il n'y a pas de voyelles nasales : <em>un</em> se dit « oun ».</p>
<ul><li>Le <em>h</em> est toujours <b>muet</b> : <em>hola</em> = « ola ».</li>
<li><em>b</em> et <em>v</em> se prononcent de la même façon.</li>
<li><em>gue, gui</em> : le u ne se prononce pas (<em>guerra</em>) ; avec tréma, il se prononce (<em>pingüino</em>).</li></ul>
<p><b>Accent tonique</b> : un mot terminé par une voyelle, <em>-n</em> ou <em>-s</em> est accentué sur l'avant-dernière syllabe ; sinon, sur la dernière. Quand un mot ne suit pas cette règle, on écrit l'accent : <em>café, árbol, música</em>.</p>
<p>Les questions et exclamations s'ouvrent par un signe renversé : <em>¿Cómo estás? ¡Hola!</em></p>`,
      tb: [`Lettre(s)|Prononciation|Exemple
h|muette|<em>hola</em> (bonjour)
j ; g + e, i|raclé au fond de la gorge (la « jota »)|<em>jamón</em>, <em>gente</em>
c + e, i ; z|[θ] comme le « th » anglais (Espagne), [s] en Amérique|<em>cinco</em>, <em>zapato</em>
c + a, o, u ; qu|[k]|<em>casa</em>, <em>queso</em>
ll|[y] comme « yaourt »|<em>calle</em> (rue)
ñ|[gn] comme « montagne »|<em>niño</em> (enfant)
r / rr|r roulé ; rr et r initial fortement roulés|<em>pero</em> (mais) / <em>perro</em> (chien)
b, v|même son [b]|<em>vino</em>, <em>bueno</em>
u|[ou]|<em>uno</em> (un)
e|[é]|<em>leche</em> (lait)`,
`Règle|Exemples
Fin en voyelle, -n ou -s : accent sur l'avant-dernière syllabe|ca-sa, ha-blan, li-bros
Fin en une autre consonne : accent sur la dernière syllabe|ha-blar, ciu-dad, es-pa-ñol
Si la règle n'est pas respectée : accent écrit|ca-fé, ár-bol, mú-si-ca, a-vión`],
      ex: [
        ["¡Hola! ¿Cómo estás?", "Salut ! Comment vas-tu ?"],
        ["¿Cómo se escribe tu apellido?", "Comment s'écrit ton nom de famille ?"],
        ["Mucho gusto.", "Enchanté(e)."]
      ],
      v: "hola=bonjour, salut|buenos días=bonjour (le matin)|buenas tardes=bonjour (l'après-midi)|buenas noches=bonsoir, bonne nuit|adiós=au revoir|hasta luego=à plus tard|gracias=merci|por favor=s'il vous plaît",
      x: [
        ["Dans <em>hola</em>, le h se prononce…", ["il ne se prononce pas", "comme un h aspiré anglais", "comme la jota"], 0, "Le h espagnol est toujours muet."],
        ["Où porte l'accent tonique dans <em>ciudad</em> ?", ["sur la dernière syllabe (-dad)", "sur la première syllabe (ciu-)", "sur les deux syllabes"], 0, "Mot terminé par une consonne autre que n ou s → dernière syllabe."],
        ["Complétez avec la bonne lettre : Espa___a", "ñ", "España s'écrit avec ñ."],
        ["Écrivez le mot espagnol qui signifie « merci » : ___", "gracias", "gracias = merci ; muchas gracias = merci beaucoup."]
      ]
    },
    {
      t: "Se présenter : les pronoms, ser et llamarse",
      g: `<p>Les pronoms sujets sont : <em>yo</em> (je), <em>tú</em> (tu), <em>él / ella / usted</em> (il / elle / vous), <em>nosotros/as</em> (nous), <em>vosotros/as</em> (vous, familier), <em>ellos / ellas / ustedes</em> (ils / elles / vous).</p>
<p>En espagnol, on <b>omet généralement le pronom</b> : la terminaison du verbe suffit. <em>Soy francés.</em> = Je suis français.</p>
<p>Pour <b>vouvoyer</b>, on utilise <em>usted</em> (une personne) ou <em>ustedes</em> (plusieurs), avec le verbe à la <b>3<sup>e</sup> personne</b> : <em>¿Cómo se llama usted?</em> En Amérique latine, <em>ustedes</em> remplace aussi <em>vosotros</em>.</p>
<p><em>ser</em> (être) sert à dire l'identité, l'origine, la nationalité et la profession. <em>llamarse</em> (s'appeler) est un verbe pronominal. L'âge se dit avec <em>tener</em> : <em>Tengo 25 años</em> (j'ai 25 ans).</p>`,
      tb: `Pronom|ser|llamarse|tener
yo|soy|me llamo|tengo
tú|eres|te llamas|tienes
él / ella / usted|es|se llama|tiene
nosotros/as|somos|nos llamamos|tenemos
vosotros/as|sois|os llamáis|tenéis
ellos / ellas / ustedes|son|se llaman|tienen`,
      ex: [
        ["Me llamo Lucía y soy de Sevilla.", "Je m'appelle Lucía et je suis de Séville."],
        ["¿De dónde eres?", "D'où es-tu ?"],
        ["Tengo veinte años y soy estudiante.", "J'ai vingt ans et je suis étudiant(e)."]
      ],
      v: "el nombre=le prénom, le nom|el apellido=le nom de famille|¿de dónde?=d'où ?|francés, francesa=français, française|el año=l'an, l'année|el país=le pays|España=l'Espagne|la profesión=la profession",
      x: [
        ["Yo ___ Marc. (llamarse)", "me llamo", "llamarse : yo me llamo."],
        ["Nosotros ___ de Marsella. (ser)", "somos", "ser : nosotros somos."],
        ["¿Cuántos años ___ (tú)?", ["tienes", "eres", "tiene"], 0, "L'âge se dit avec tener : ¿Cuántos años tienes?"],
        ["Pour vouvoyer une personne, on utilise…", ["usted + verbe à la 3e personne du singulier", "vosotros", "tú + verbe à la 2e personne"], 0, "¿Cómo está usted? : usted se conjugue comme él / ella."]
      ]
    },
    {
      t: "Les articles, le genre et le pluriel",
      g: `<p>Il y a deux genres : masculin (<em>el, un</em>) et féminin (<em>la, una</em>). Au pluriel : <em>los, las</em> et <em>unos, unas</em> (des).</p>
<ul><li>Les noms en <em>-o</em> sont généralement masculins, ceux en <em>-a</em> féminins.</li>
<li>Exceptions courantes : <em>el día, el mapa, el problema, el idioma</em> ; <em>la mano, la foto, la radio</em>.</li>
<li>Les noms en <em>-ción, -dad, -tad, -tud</em> sont féminins : <em>la canción, la ciudad</em>.</li></ul>
<p><b>Pluriel</b> : voyelle + <em>-s</em> ; consonne + <em>-es</em> ; <em>-z</em> → <em>-ces</em>.</p>
<p>L'adjectif s'accorde en genre et en nombre et se place généralement <b>après</b> le nom : <em>la casa blanca, los coches rojos</em>. Les adjectifs en <em>-e</em> ou en consonne ne changent pas au féminin : <em>un chico amable, una chica amable</em>.</p>
<p>Contractions obligatoires : <em>a + el = al</em>, <em>de + el = del</em>.</p>`,
      tb: [`|Masculin|Féminin
Défini singulier|el libro|la mesa
Défini pluriel|los libros|las mesas
Indéfini singulier|un libro|una mesa
Indéfini pluriel|unos libros|unas mesas`,
`Singulier|Pluriel|Règle
la casa|las casas|voyelle + -s
la ciudad|las ciudades|consonne + -es
el lápiz|los lápices|-z → -ces
el problema|los problemas|masculin malgré le -a`],
      ex: [
        ["El libro es muy interesante.", "Le livre est très intéressant."],
        ["Tengo unas amigas mexicanas.", "J'ai des amies mexicaines."],
        ["Voy al mercado del barrio.", "Je vais au marché du quartier."]
      ],
      v: "el libro=le livre|la mesa=la table|la silla=la chaise|la ventana=la fenêtre|la puerta=la porte|el coche=la voiture|la ciudad=la ville|el día=le jour",
      x: [
        ["___ problema es difícil.", ["El", "La", "Lo"], 0, "problema est masculin malgré le -a."],
        ["Pluriel : la ciudad → las ___", "ciudades", "Consonne finale → -es."],
        ["Accord correct :", ["las casas blancas", "las casas blancos", "los casas blancas"], 0, "casa est féminin pluriel : las casas blancas."],
        ["Vamos ___ cine. (a + el)", "al", "a + el = al (contraction obligatoire)."]
      ]
    },
    {
      t: "Le présent des verbes réguliers",
      g: `<p>Les verbes espagnols se répartissent en trois groupes selon leur infinitif : <em>-ar</em>, <em>-er</em>, <em>-ir</em>. On enlève la terminaison et on ajoute celles du tableau.</p>
<p>La <b>négation</b> se forme simplement avec <em>no</em> devant le verbe : <em>No hablo alemán.</em></p>
<p>Les <b>mots interrogatifs</b> portent toujours un accent écrit : <em>qué</em> (quoi), <em>dónde</em> (où), <em>cuándo</em> (quand), <em>cómo</em> (comment), <em>quién</em> (qui), <em>cuánto</em> (combien), <em>por qué</em> (pourquoi). La réponse <em>porque</em> (parce que) s'écrit en un mot, sans accent.</p>`,
      tb: `Pronom|hablar|comer|vivir
yo|hablo|como|vivo
tú|hablas|comes|vives
él / ella / usted|habla|come|vive
nosotros/as|hablamos|comemos|vivimos
vosotros/as|habláis|coméis|vivís
ellos / ellas / ustedes|hablan|comen|viven`,
      ex: [
        ["Hablo francés y un poco de español.", "Je parle français et un peu espagnol."],
        ["¿Dónde vivís?", "Où habitez-vous ?"],
        ["Mis padres no comen carne.", "Mes parents ne mangent pas de viande."]
      ],
      v: "hablar=parler|comer=manger|vivir=vivre, habiter|estudiar=étudier|trabajar=travailler|beber=boire|escribir=écrire|leer=lire",
      x: [
        ["Nosotros ___ en Madrid. (vivir)", "vivimos", "Verbe en -ir : nosotros vivimos."],
        ["¿Tú ___ inglés? (hablar)", "hablas", "Verbe en -ar : tú hablas."],
        ["Ellos ___ en un restaurante.", ["comen", "comes", "coméis"], 0, "Verbe en -er : ellos comen."],
        ["Comment dire « Je ne travaille pas le samedi » ?", ["No trabajo los sábados.", "Trabajo no los sábados.", "No trabajo no los sábados."], 0, "no se place juste devant le verbe."]
      ]
    },
    {
      t: "Ser, estar et hay",
      g: `<p>L'espagnol a deux verbes « être » :</p>
<ul><li><em>ser</em> : identité, caractéristique essentielle, origine, profession, matière, heure : <em>Ana es simpática. Son las tres.</em></li>
<li><em>estar</em> : <b>état</b> passager, résultat, et <b>localisation</b> : <em>Ana está cansada. El museo está en el centro.</em></li></ul>
<p><em>hay</em> (il y a) indique l'<b>existence</b>. Il est invariable et s'emploie avec un article indéfini, un nombre ou sans article : <em>Hay un museo. Hay dos bancos. Hay agua.</em></p>
<p>Comparez : <em>Hay un banco en la plaza</em> (il existe une banque) / <em>El banco está en la plaza</em> (la banque dont on parle se trouve sur la place).</p>
<p>Certains adjectifs changent de sens : <em>ser listo</em> (être intelligent) / <em>estar listo</em> (être prêt) ; <em>ser aburrido</em> (être ennuyeux) / <em>estar aburrido</em> (s'ennuyer).</p>`,
      tb: [`Pronom|ser|estar
yo|soy|estoy
tú|eres|estás
él / ella / usted|es|está
nosotros/as|somos|estamos
vosotros/as|sois|estáis
ellos / ellas / ustedes|son|están`,
`Emploi|Verbe|Exemple
identité, caractère, origine|ser|Ana es simpática.
état passager|estar|Ana está cansada.
localisation|estar|El museo está en el centro.
existence|hay|Hay un museo en el centro.`],
      ex: [
        ["Madrid es una ciudad grande.", "Madrid est une grande ville."],
        ["Hoy estoy muy cansado.", "Aujourd'hui, je suis très fatigué."],
        ["¿Hay una farmacia cerca de aquí?", "Y a-t-il une pharmacie près d'ici ?"]
      ],
      v: "cansado=fatigué|contento=content|la farmacia=la pharmacie|el banco=la banque, le banc|la plaza=la place|cerca de=près de|lejos de=loin de|aquí=ici",
      x: [
        ["La farmacia ___ en la calle Mayor.", ["está", "es", "hay"], 0, "Localisation d'un élément précis : estar."],
        ["En mi barrio ___ dos supermercados.", ["hay", "están", "son"], 0, "Existence : hay (invariable)."],
        ["Mi hermano ___ médico. (ser ou estar ?)", "es", "Profession : ser."],
        ["¿Cómo ___ (tú)? – Bien, gracias. (ser ou estar ?)", "estás", "État : estar → ¿Cómo estás?"]
      ]
    }
  ],
  reading: {
    title: "Me llamo Diego",
    text: `¡Hola! Me llamo Diego, tengo veintidós años y soy de Valencia, pero ahora vivo en Madrid. Estudio Medicina en la universidad.
Vivo en un piso pequeño con dos amigos, Pablo y Marta. Pablo es de México y Marta es de Barcelona. Nuestro piso está en el centro, cerca de un parque muy bonito.
Los fines de semana trabajo en una librería. Por la tarde, como con mis amigos y hablamos mucho. ¡Estoy muy contento en Madrid!`,
    q: [
      ["Que fait Diego à Madrid ?", ["Il étudie la médecine", "Il travaille dans un hôpital", "Il étudie le droit"], 0, "Estudio Medicina en la universidad."],
      ["Où se trouve l'appartement ?", ["Dans le centre, près d'un parc", "À Valence", "Loin du centre"], 0, "Nuestro piso está en el centro, cerca de un parque."],
      ["D'où vient Pablo ?", ["Du Mexique", "De Barcelone", "De Valence"], 0, "Pablo es de México."]
    ]
  },
  writing: {
    prompt: "Présentez-vous à un(e) futur(e) correspondant(e) espagnol(e) : nom, âge, origine, ville, études ou travail, famille, goûts.",
    words: "40 à 60", min: 40,
    tips: ["Me llamo … / Tengo … años.", "Soy de … / Vivo en …", "ser, estar et hay", "les terminaisons du présent"],
    model: `¡Hola, Carmen!
Me llamo Julien y tengo veintiocho años. Soy francés, de Burdeos, pero vivo en Lyon. Soy enfermero y trabajo en un hospital. Tengo un hermano y una hermana. Mi casa es pequeña, pero está en un barrio muy bonito. Hay un parque cerca y los domingos corro allí. Estudio español porque me encanta viajar.
¡Un abrazo!
Julien`
  },
  test: [
    ["Quel mot contient le son de la jota ?", ["jamón", "gato", "hola"], 0],
    ["Dans <em>hola</em>, le h est…", ["muet", "aspiré", "prononcé comme un j"], 0],
    ["Ella ___ Carmen.", ["se llama", "me llamo", "te llamas"], 0],
    ["Nosotros ___ de Francia.", ["somos", "son", "estamos"], 0],
    ["Tú ___ veinte años.", ["tienes", "eres", "tiene"], 0],
    ["___ mapa es grande.", ["El", "La", "Los"], 0],
    ["Pluriel de « el lápiz » :", ["los lápices", "los lápizes", "los lápizs"], 0],
    ["Vosotros ___ en Bilbao. (vivir)", ["vivís", "viven", "vivéis"], 0],
    ["Yo ___ café todas las mañanas. (beber)", ["bebo", "bebe", "bebes"], 0],
    ["El hotel ___ cerca de la playa.", ["está", "es", "hay"], 0],
    ["En la plaza ___ una iglesia antigua.", ["hay", "está", "es"], 0],
    ["Hoy María ___ enferma.", ["está", "es", "hay"], 0]
  ]
};

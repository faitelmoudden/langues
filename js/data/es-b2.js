window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.es.B2 = {
  name: "Argumenter",
  goals: [
    "Exprimer opinion, doute et sentiments avec le subjonctif",
    "Parler du futur dans les subordonnées (cuando, para que…)",
    "Formuler des hypothèses avec l'imparfait du subjonctif",
    "Comprendre et utiliser le passif et le « se » impersonnel",
    "Maîtriser l'opposition por / para"
  ],
  lessons: [
    {
      t: "Le subjonctif : opinion, doute et sentiments",
      g: `<p>Le choix entre indicatif et subjonctif dépend de ce qu'exprime la principale :</p>
<ul><li>Opinion <b>affirmative</b> → <b>indicatif</b> : <em>Creo que tiene razón.</em></li>
<li>Opinion <b>négative</b> → <b>subjonctif</b> : <em>No creo que tenga razón.</em></li>
<li>Doute, possibilité : <em>Dudo que…, Es posible que…, Puede que…</em> + subjonctif.</li>
<li>Sentiments et réactions : <em>Me alegra que…, Me molesta que…, Siento que…, Me sorprende que…</em> + subjonctif.</li>
<li>Jugements de valeur : <em>Es importante / necesario / normal / una pena que…</em> + subjonctif.</li></ul>
<p>En revanche, les expressions de <b>certitude</b> se construisent avec l'indicatif : <em>Es verdad que…, Está claro que…, Es evidente que…</em></p>`,
      tb: `Expression|Mode|Exemple
Creo que / Pienso que|indicatif|Creo que es buena idea.
No creo que / No pienso que|subjonctif|No creo que sea buena idea.
Es posible que / Dudo que|subjonctif|Es posible que llegue tarde.
Me alegra que / Me molesta que|subjonctif|Me alegra que estés aquí.
Es importante que / Es una pena que|subjonctif|Es importante que descanses.
Es verdad que / Está claro que|indicatif|Es verdad que hace frío.`,
      ex: [
        ["No creo que el examen sea difícil.", "Je ne pense pas que l'examen soit difficile."],
        ["Me molesta que la gente hable por teléfono en el cine.", "Ça m'agace que les gens parlent au téléphone au cinéma."],
        ["Es una pena que no puedas venir.", "C'est dommage que tu ne puisses pas venir."]
      ],
      v: "dudar=douter|alegrarse=se réjouir|molestar=déranger, agacer|sorprender=surprendre|es una pena=c'est dommage|tener razón=avoir raison|quizás=peut-être|evidente=évident",
      x: [
        ["No creo que Pablo ___ razón.", ["tenga", "tiene", "tendrá"], 0, "Opinion négative : subjonctif."],
        ["Es verdad que el español ___ fácil de pronunciar.", ["es", "sea", "fuera"], 0, "Certitude : indicatif."],
        ["Me alegra que ___ venido. (haber, vosotros)", "hayáis", "Sentiment + subjonctif passé : hayáis venido."],
        ["Es importante que todos ___ a la reunión. (venir)", "vengan", "Jugement de valeur : subjonctif, vengan."]
      ]
    },
    {
      t: "Le subjonctif dans les subordonnées temporelles et finales",
      g: `<p>Après <em>cuando, en cuanto, hasta que, después de que, mientras</em>, on met le <b>subjonctif si l'action est future</b> (alors que le français emploie le futur) : <em>Cuando llegues, llámame.</em> (Quand tu arriveras, appelle-moi.)</p>
<p>Si l'action est habituelle ou passée, on garde l'indicatif : <em>Cuando llego, siempre me llama.</em></p>
<p><em>antes de que</em> et <em>para que</em> sont <b>toujours</b> suivis du subjonctif. Avec le même sujet, on utilise l'infinitif : <em>Estudio para aprobar</em> / <em>Te ayudo para que apruebes</em>.</p>
<p>Dans une <b>relative</b>, on emploie le subjonctif si l'antécédent est inconnu ou hypothétique : <em>Busco un piso que tenga terraza</em> (je ne sais pas s'il existe).</p>`,
      tb: `Connecteur|Futur → subjonctif|Habitude ou passé → indicatif
cuando|Cuando termine, te llamo.|Cuando termino, siempre te llamo.
en cuanto|En cuanto sepa algo, te aviso.|En cuanto supe algo, te avisé.
hasta que|Espera hasta que vuelva.|Esperé hasta que volvió.
antes de que|toujours subjonctif : antes de que llueva|–
para que|toujours subjonctif : para que lo entiendas|–`,
      ex: [
        ["Cuando tenga dinero, me compraré un coche.", "Quand j'aurai de l'argent, je m'achèterai une voiture."],
        ["Te lo explico otra vez para que lo entiendas.", "Je te l'explique encore pour que tu le comprennes."],
        ["Busco a alguien que sepa hablar ruso.", "Je cherche quelqu'un qui sache parler russe."]
      ],
      v: "avisar=prévenir|en cuanto=dès que|hasta que=jusqu'à ce que|antes de que=avant que|para que=pour que|jubilarse=prendre sa retraite|la terraza=la terrasse|ahorrar=économiser",
      x: [
        ["Cuando ___ a casa, te llamaré. (llegar, yo)", ["llegue", "llego", "llegaré"], 0, "Action future après cuando : subjonctif."],
        ["Cuando ___ niño, jugaba en la calle.", ["era", "sea", "fuera"], 0, "Passé : indicatif (imperfecto)."],
        ["Hablo despacio para que me ___ . (entender, tú)", "entiendas", "para que + subjonctif ; e → ie."],
        ["Busco un piso que ___ dos habitaciones. (tener)", "tenga", "Antécédent hypothétique : subjonctif."]
      ]
    },
    {
      t: "L'imparfait du subjonctif et l'hypothèse",
      g: `<p><b>Formation</b> : on prend la 3<sup>e</sup> personne du pluriel de l'indefinido, on enlève <em>-ron</em> et on ajoute <em>-ra, -ras, -ra, -ramos, -rais, -ran</em> (ou la variante <em>-se, -ses…</em>). <em>hablaron → hablara</em> ; <em>tuvieron → tuviera</em> ; <em>fueron → fuera</em>. Accent à <em>nosotros</em> : <em>habláramos, tuviéramos</em>.</p>
<p><b>Emplois</b> :</p>
<ul><li>Hypothèse irréelle ou peu probable : <em>si</em> + imparfait du subjonctif, conditionnel dans la principale : <em>Si tuviera tiempo, viajaría más.</em> On ne met <b>jamais</b> de conditionnel après ce <em>si</em>.</li>
<li>Concordance : après un verbe au passé ou au conditionnel : <em>Quería que vinieras. Me gustaría que me ayudaras.</em></li>
<li><em>como si</em> + imparfait du subjonctif : <em>Habla como si lo supiera todo.</em></li></ul>`,
      tb: [`Infinitif|Indefinido (ellos)|Imparfait du subjonctif (yo)
hablar|hablaron|hablara
comer|comieron|comiera
tener|tuvieron|tuviera
ser / ir|fueron|fuera
hacer|hicieron|hiciera
poder|pudieron|pudiera
decir|dijeron|dijera`,
`Si + imparfait du subjonctif|Principale au conditionnel
Si tuviera dinero,|compraría una casa.
Si fuera tú,|no lo haría.
Si pudiéramos,|iríamos contigo.`],
      ex: [
        ["Si viviera en la costa, iría a la playa todos los días.", "Si je vivais sur la côte, j'irais à la plage tous les jours."],
        ["Me gustaría que me llamaras más a menudo.", "J'aimerais que tu m'appelles plus souvent."],
        ["Habla como si lo supiera todo.", "Il parle comme s'il savait tout."]
      ],
      v: "la costa=la côte|la lotería=la loterie|ganar=gagner|dejar=laisser, quitter|como si=comme si|el mundo=le monde|dar la vuelta al mundo=faire le tour du monde|la hipótesis=l'hypothèse",
      x: [
        ["Si ___ más tiempo, aprendería japonés. (tener, yo)", "tuviera|tuviese", "Hypothèse : si + imparfait du subjonctif."],
        ["Si ganara la lotería, ___ la vuelta al mundo.", ["daría", "daré", "diera"], 0, "Principale : conditionnel."],
        ["Mi madre quería que yo ___ abogado. (ser)", "fuera|fuese", "Concordance au passé : imparfait du subjonctif."],
        ["Quelle phrase est correcte ?", ["Si pudiera, te ayudaría.", "Si podría, te ayudaría.", "Si pueda, te ayudaría."], 0, "Jamais de conditionnel ni de subjonctif présent après ce si."]
      ]
    },
    {
      t: "La voix passive et le « se » impersonnel",
      g: `<p>Le <b>passif</b> avec <em>ser</em> + participe (accordé avec le sujet) + <em>por</em> s'emploie surtout à l'écrit : <em>El puente fue construido por los romanos.</em></p>
<p>À l'oral comme à l'écrit, on préfère la <b>passive pronominale</b> : <em>se</em> + verbe à la 3<sup>e</sup> personne, <b>accordé avec le sujet</b> : <em>Se vende piso. Se venden pisos.</em></p>
<p>Le <b>se impersonnel</b> (sans sujet) garde le verbe au singulier : <em>Aquí se vive bien.</em> Avec des personnes précédées de <em>a</em>, le verbe reste aussi au singulier : <em>Se busca a los responsables.</em></p>
<p><em>estar</em> + participe exprime le <b>résultat</b> : <em>La tienda está cerrada.</em></p>`,
      tb: `Construction|Exemple|Traduction
ser + participe (+ por)|La novela fue escrita por Cervantes.|Le roman a été écrit par Cervantes.
se + verbe (singulier)|Se habla español.|On parle espagnol.
se + verbe (pluriel)|Se alquilan habitaciones.|Chambres à louer.
se impersonnel|Aquí se come muy bien.|Ici, on mange très bien.
estar + participe|La puerta está abierta.|La porte est ouverte.`,
      ex: [
        ["La catedral fue construida en el siglo XIII.", "La cathédrale a été construite au XIIIe siècle."],
        ["En este restaurante se hacen las mejores tapas de la ciudad.", "Dans ce restaurant, on fait les meilleures tapas de la ville."],
        ["Se prohíbe fumar en todo el edificio.", "Il est interdit de fumer dans tout le bâtiment."]
      ],
      v: "construir=construire|alquilar=louer|vender=vendre|prohibir=interdire|el siglo=le siècle|el edificio=le bâtiment|la novela=le roman|descubrir=découvrir",
      x: [
        ["En esta tienda se ___ libros antiguos.", ["venden", "vende", "vendemos"], 0, "Passive pronominale : le verbe s'accorde avec libros."],
        ["El cuadro fue ___ por Goya. (pintar)", "pintado", "ser + participe accordé avec el cuadro."],
        ["Las cartas fueron ___ ayer.", ["enviadas", "enviado", "enviados"], 0, "Le participe s'accorde avec las cartas."],
        ["Aquí ___ vive muy bien. (pronom)", "se", "se impersonnel."]
      ]
    },
    {
      t: "Por et para",
      g: `<p><em>para</em> regarde vers un <b>but</b> ou une destination :</p>
<ul><li>but : <em>Estudio para aprender.</em></li>
<li>destination : <em>Salgo para Madrid.</em></li>
<li>destinataire : <em>Es para ti.</em></li>
<li>échéance : <em>para el lunes</em></li>
<li>opinion : <em>Para mí, es fácil.</em></li></ul>
<p><em>por</em> exprime la <b>cause</b>, le moyen, le passage :</p>
<ul><li>cause : <em>Gracias por tu ayuda.</em></li>
<li>lieu de passage : <em>Paseo por el parque.</em></li>
<li>moyen : <em>por teléfono, por correo</em></li>
<li>échange, prix : <em>Lo compré por diez euros.</em></li>
<li>moment approximatif, fréquence : <em>por la mañana, dos veces por semana</em></li>
<li>agent du passif : <em>escrito por Cervantes</em></li></ul>
<p>Expressions : <em>por fin, por eso, por supuesto, por lo menos, para siempre</em>.</p>`,
      tb: `para|por
but : Estudio para aprender.|cause : Lo hago por ti.
destination : Salgo para Madrid.|passage : Paseo por el parque.
destinataire : Es para ti.|échange, prix : Lo compré por 10 euros.
échéance : para el lunes|moment : por la mañana
opinion : Para mí, es fácil.|moyen : por teléfono, por correo`,
      ex: [
        ["Este regalo es para ti.", "Ce cadeau est pour toi."],
        ["Gracias por tu ayuda.", "Merci pour ton aide."],
        ["Tengo que terminar el informe para el viernes.", "Je dois terminer le rapport pour vendredi."]
      ],
      v: "por fin=enfin|por eso=c'est pourquoi|por supuesto=bien sûr|por lo menos=au moins|para siempre=pour toujours|el informe=le rapport|la ayuda=l'aide|el correo=le courrier",
      x: [
        ["Gracias ___ el regalo.", ["por", "para", "de"], 0, "Cause de la gratitude : por."],
        ["Este tren sale ___ Sevilla. (destination)", ["para", "por", "en"], 0, "Destination : para."],
        ["Hablamos ___ teléfono todos los días.", "por", "Moyen : por teléfono."],
        ["Necesito el informe ___ mañana. (échéance)", "para", "Échéance : para."]
      ]
    }
  ],
  reading: {
    title: "El turismo masivo",
    text: `Barcelona, Venecia o Ámsterdam tienen algo en común: cada año reciben a millones de visitantes. El turismo es una fuente esencial de ingresos para estas ciudades, pero muchos vecinos se quejan de que sus barrios se han convertido en parques temáticos.
Uno de los problemas más graves es el aumento de los alquileres. Muchos propietarios prefieren alquilar sus pisos a turistas, ya que así ganan más dinero. Como consecuencia, los residentes se ven obligados a mudarse a las afueras. «Es triste que en mi calle ya no queden panaderías, solo tiendas de recuerdos», lamenta una vecina del centro.
Para que la convivencia sea posible, algunos ayuntamientos han tomado medidas: limitar los pisos turísticos, cobrar tasas a los visitantes o controlar la llegada de cruceros. Los expertos coinciden en que no se trata de prohibir el turismo, sino de gestionarlo de forma sostenible.`,
    q: [
      ["De quoi se plaignent beaucoup d'habitants ?", ["Leurs quartiers sont devenus des parcs à thème", "Il n'y a pas assez de touristes", "Les transports sont trop chers"], 0, "… sus barrios se han convertido en parques temáticos."],
      ["Pourquoi les loyers augmentent-ils ?", ["Les propriétaires préfèrent louer aux touristes", "Les impôts ont augmenté", "On construit trop de bâtiments"], 0, "Muchos propietarios prefieren alquilar sus pisos a turistas."],
      ["Que pensent les experts ?", ["Il faut gérer le tourisme de façon durable, pas l'interdire", "Il faut interdire le tourisme", "Il faut construire plus d'hôtels"], 0, "… no se trata de prohibir el turismo, sino de gestionarlo de forma sostenible."]
    ]
  },
  writing: {
    prompt: "Écrivez un article d'opinion pour un blog : « Les jeunes devraient-ils passer une année à l'étranger avant leurs études ? » Exposez les avantages, les inconvénients et votre point de vue.",
    words: "150 à 180", min: 150,
    tips: ["le subjonctif après une opinion négative ou un jugement (no me parece justo que…)", "une hypothèse avec si + imparfait du subjonctif", "des connecteurs : en primer lugar, además, sin embargo, por lo tanto", "por et para"],
    model: `¿Un año en el extranjero antes de la universidad?
Cada vez más jóvenes deciden pasar un año fuera de su país antes de empezar sus estudios. Se trata de una experiencia que tiene muchos defensores, pero también algunos críticos.
En primer lugar, vivir en otro país permite aprender un idioma de verdad y descubrir otra cultura. Además, los jóvenes tienen que arreglárselas solos, lo que les ayuda a madurar. Es normal que, después de una experiencia así, sepan mejor qué quieren estudiar.
Sin embargo, no todo el mundo puede permitírselo. Un año en el extranjero cuesta mucho dinero, y no me parece justo que solo los estudiantes con recursos tengan esta oportunidad. Por otra parte, algunos temen que sea difícil volver a estudiar después de un año de pausa.
En mi opinión, si los gobiernos ofrecieran más becas, esta experiencia sería accesible para todos. Por lo tanto, creo que vale la pena, siempre que se prepare bien.`
  },
  test: [
    ["No pienso que ___ una buena idea.", ["sea", "es", "será"], 0],
    ["Creo que Lucía ___ en Londres.", ["vive", "viva", "viviera"], 0],
    ["Me sorprende que no ___ nada. (decir, tú)", ["digas", "dices", "dirás"], 0],
    ["En cuanto ___ los resultados, te los mando. (tener, yo)", ["tenga", "tengo", "tendré"], 0],
    ["Te dejo mi coche para que ___ ir a la playa.", ["puedas", "puedes", "podrás"], 0],
    ["Busco un trabajo que ___ interesante.", ["sea", "es", "será"], 0],
    ["Si ___ rico, viajaría por todo el mundo.", ["fuera", "sería", "soy"], 0],
    ["Si yo ___ tú, aceptaría la oferta.", ["fuera", "era", "sería"], 0],
    ["El Quijote fue ___ por Cervantes.", ["escrito", "escrita", "escribido"], 0],
    ["Se ___ pisos en el centro.", ["alquilan", "alquila", "alquilamos"], 0],
    ["Gracias ___ venir a mi fiesta.", ["por", "para", "de"], 0],
    ["Estudio español ___ trabajar en México.", ["para", "por", "de"], 0]
  ]
};

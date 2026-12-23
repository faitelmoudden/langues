window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.A2 = {
  name: "Le quotidien",
  goals: [
    "Décrire sa journée et ses habitudes",
    "Exprimer la capacité, l'obligation, l'interdiction et le souhait",
    "Raconter des événements passés au Perfekt",
    "Utiliser le datif et ses prépositions",
    "Comparer des personnes, des objets et des lieux"
  ],
  lessons: [
    {
      t: "Les verbes à particule séparable",
      g: `<p>Beaucoup de verbes allemands commencent par une <b>particule séparable</b> accentuée : <em>an-, auf-, aus-, ein-, mit-, zu-, zurück-, fern-, vor-, ab-</em>…</p>
<p>Au présent, le verbe se conjugue en 2<sup>e</sup> position et la particule part <b>à la fin de la phrase</b> : <em>aufstehen → Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</em></p>
<p>Avec un verbe de modalité, le verbe reste entier à la fin : <em>Ich muss früh aufstehen.</em></p>
<p>Attention aux préfixes <b>inséparables</b> (non accentués) : <em>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</em>. Ils ne se détachent jamais : <em>Ich verstehe. Er bekommt ein Geschenk.</em></p>`,
      tb: `Infinitif|Phrase au présent|Traduction
aufstehen|Ich stehe um sieben Uhr auf.|Je me lève à sept heures.
einkaufen|Wir kaufen im Supermarkt ein.|Nous faisons les courses au supermarché.
anrufen|Er ruft seine Mutter an.|Il appelle sa mère.
fernsehen|Siehst du heute Abend fern?|Regardes-tu la télé ce soir ?
verstehen (inséparable)|Ich verstehe die Frage.|Je comprends la question.`,
      ex: [
        ["Der Zug fährt um acht Uhr ab.", "Le train part à huit heures."],
        ["Kommst du mit?", "Tu viens avec nous ?"],
        ["Ich mache das Fenster zu.", "Je ferme la fenêtre."]
      ],
      v: "aufstehen=se lever|einkaufen=faire les courses|anrufen=téléphoner à, appeler|fernsehen=regarder la télévision|abfahren=partir (véhicule)|mitkommen=venir avec, accompagner|zumachen=fermer|aufmachen=ouvrir",
      x: [
        ["Ich ___ jeden Tag um 6 Uhr auf. (aufstehen)", "stehe", "Le verbe se conjugue en 2e position, la particule auf va à la fin."],
        ["Wir ___ am Samstag ___ . (einkaufen)", ["kaufen … ein", "einkaufen … –", "kaufen … an"], 0, "einkaufen est séparable : wir kaufen … ein."],
        ["Quel verbe est inséparable ?", ["bekommen", "ankommen", "mitkommen"], 0, "Le préfixe be- est inséparable : ich bekomme."],
        ["Er ruft seine Freundin ___ . (anrufen)", "an", "anrufen : er ruft … an."]
      ]
    },
    {
      t: "Les verbes de modalité",
      g: `<p>Les verbes de modalité expriment une nuance : <em>können</em> (pouvoir, savoir faire), <em>müssen</em> (devoir, obligation), <em>wollen</em> (vouloir), <em>dürfen</em> (avoir le droit), <em>sollen</em> (devoir : conseil ou ordre venant d'autrui), <em>möchten</em> (voudrais, souhait poli).</p>
<p>Au singulier, la voyelle change souvent et <b>ich</b> et <b>er</b> ont la même forme, sans terminaison : <em>ich kann, er kann</em>.</p>
<p><b>Construction</b> : le modal est conjugué en 2<sup>e</sup> position, l'infinitif part à la fin : <em>Ich <b>kann</b> gut <b>schwimmen</b>.</em></p>
<p>Attention : <em>nicht müssen</em> = ne pas être obligé ; <em>nicht dürfen</em> = être interdit.</p>`,
      tb: `|können|müssen|wollen|dürfen|sollen|möchten
ich|kann|muss|will|darf|soll|möchte
du|kannst|musst|willst|darfst|sollst|möchtest
er / sie / es|kann|muss|will|darf|soll|möchte
wir|können|müssen|wollen|dürfen|sollen|möchten
ihr|könnt|müsst|wollt|dürft|sollt|möchtet
sie / Sie|können|müssen|wollen|dürfen|sollen|möchten`,
      ex: [
        ["Ich kann sehr gut kochen.", "Je sais très bien cuisiner."],
        ["Hier darf man nicht rauchen.", "Ici, on n'a pas le droit de fumer."],
        ["Du musst morgen nicht arbeiten.", "Tu n'es pas obligé de travailler demain."]
      ],
      v: "können=pouvoir, savoir faire|müssen=devoir (obligation)|dürfen=avoir le droit de|wollen=vouloir|sollen=devoir (conseil, ordre)|kochen=cuisiner|schwimmen=nager|rauchen=fumer",
      x: [
        ["___ du Gitarre spielen? (können)", "Kannst", "du kannst → question : Kannst du … ?"],
        ["Im Museum ___ man nicht fotografieren. (c'est interdit)", ["darf", "muss", "will"], 0, "Interdiction : nicht dürfen."],
        ["Ich ___ einen Kaffee, bitte. (möchten)", "möchte", "ich möchte, comme er möchte : pas de -t à la 1re personne."],
        ["Ordre correct :", ["Er will heute ins Kino gehen.", "Er will gehen heute ins Kino.", "Er heute will ins Kino gehen."], 0, "Modal en 2e position, infinitif à la fin."]
      ]
    },
    {
      t: "Le passé composé (Perfekt)",
      g: `<p>À l'oral, on raconte le passé avec le <b>Perfekt</b> : auxiliaire <em>haben</em> ou <em>sein</em> au présent + <b>participe passé à la fin</b> de la phrase.</p>
<ul><li>Verbes faibles : <em>ge- + radical + -t</em> : <em>machen → gemacht</em></li>
<li>Verbes forts : <em>ge- + radical (souvent modifié) + -en</em> : <em>sehen → gesehen, trinken → getrunken</em></li>
<li>Verbes séparables : <em>ge</em> se place entre la particule et le radical : <em>eingekauft, aufgestanden</em></li>
<li>Pas de <em>ge-</em> pour les verbes inséparables et les verbes en <em>-ieren</em> : <em>besucht, verstanden, studiert</em></li></ul>
<p>On utilise <em>sein</em> avec les verbes de <b>déplacement</b> et de <b>changement d'état</b> (<em>gehen, fahren, kommen, aufstehen, werden</em>) ainsi qu'avec <em>sein</em> et <em>bleiben</em>. Tous les autres prennent <em>haben</em>.</p>`,
      tb: `Infinitif|Participe passé|Auxiliaire
machen|gemacht|haben
arbeiten|gearbeitet|haben
sehen|gesehen|haben
trinken|getrunken|haben
einkaufen|eingekauft|haben
besuchen|besucht|haben
studieren|studiert|haben
fahren|gefahren|sein
gehen|gegangen|sein
aufstehen|aufgestanden|sein`,
      ex: [
        ["Gestern habe ich einen Film gesehen.", "Hier, j'ai vu un film."],
        ["Wir sind nach Wien gefahren.", "Nous sommes allés à Vienne."],
        ["Hast du deine Oma besucht?", "As-tu rendu visite à ta grand-mère ?"]
      ],
      v: "gestern=hier|letzte Woche=la semaine dernière|besuchen=rendre visite à, visiter|bleiben=rester|der Urlaub=les vacances (congés)|die Reise=le voyage|trinken=boire|essen=manger",
      x: [
        ["Ich ___ nach Berlin gefahren.", ["bin", "habe", "hat"], 0, "fahren (déplacement) se construit avec sein."],
        ["Wir haben Pizza ___ . (essen)", "gegessen", "essen → gegessen (verbe fort)."],
        ["Sie hat Medizin ___ . (studieren)", "studiert", "Les verbes en -ieren n'ont pas de ge- : studiert."],
        ["Participe passé de « einkaufen » :", ["eingekauft", "geeinkauft", "eingekaufen"], 0, "Verbe séparable : ein-ge-kauft."]
      ]
    },
    {
      t: "Le datif",
      g: `<p>Le <b>datif</b> est le cas du complément d'attribution (<em>à qui ?</em>) et de nombreuses prépositions.</p>
<p>Prépositions <b>toujours suivies du datif</b> : <em>aus, bei, mit, nach, seit, von, zu</em> (et <em>gegenüber</em>).</p>
<p>Contractions fréquentes : <em>zu dem → zum</em>, <em>zu der → zur</em>, <em>von dem → vom</em>, <em>bei dem → beim</em>.</p>
<p>Verbes suivis du datif : <em>helfen, danken, gefallen, gehören, antworten, schmecken</em>. Au pluriel, le nom prend un <b>-n</b> : <em>mit den Kindern</em>.</p>`,
      tb: [`|Masculin|Féminin|Neutre|Pluriel
Défini|dem Mann|der Frau|dem Kind|den Kindern
Indéfini|einem Mann|einer Frau|einem Kind|– Kindern
Possessif|meinem Mann|meiner Frau|meinem Kind|meinen Kindern`,
`Pronom|ich|du|er|sie|es|wir|ihr|sie / Sie
Datif|mir|dir|ihm|ihr|ihm|uns|euch|ihnen / Ihnen`],
      ex: [
        ["Ich fahre mit dem Bus zur Arbeit.", "Je vais au travail en bus."],
        ["Das Buch gehört meiner Schwester.", "Le livre appartient à ma sœur."],
        ["Kannst du mir helfen?", "Peux-tu m'aider ?"]
      ],
      v: "helfen=aider|danken=remercier|gehören=appartenir|gefallen=plaire|schenken=offrir|der Bus=le bus|die Arbeit=le travail|der Freund=l'ami",
      x: [
        ["Ich wohne bei ___ Eltern.", ["meinen", "meine", "meiner"], 0, "bei + datif ; au pluriel : meinen."],
        ["Ich gehe ___ Arzt. (zu + dem)", "zum", "zu + dem = zum."],
        ["Ich danke ___ für die Hilfe. (toi)", ["dir", "dich", "du"], 0, "danken + datif : dir."],
        ["Sie fährt mit ___ Fahrrad. (das Fahrrad, article défini)", "dem", "mit + datif ; neutre : dem."]
      ]
    },
    {
      t: "Le comparatif et le superlatif",
      g: `<p><b>Comparatif</b> : adjectif + <em>-er</em> + <em>als</em> : <em>Berlin ist größer als München.</em> Pour l'égalité : <em>so … wie</em> : <em>Er ist so alt wie ich.</em></p>
<p><b>Superlatif</b> : <em>am</em> + adjectif + <em>-sten</em> (<em>am schnellsten</em>) ou, devant un nom, <em>der / die / das</em> + adjectif + <em>-ste</em> (<em>der schnellste Zug</em>).</p>
<ul><li>Beaucoup d'adjectifs courts en a, o, u prennent un Umlaut : <em>alt → älter, groß → größer, jung → jünger</em>.</li>
<li>Après -d, -t, -s, -ß, -z, on ajoute -e- au superlatif : <em>am ältesten, am kürzesten</em>.</li>
<li>Irréguliers : <em>gut → besser, viel → mehr, gern → lieber, hoch → höher</em>.</li></ul>`,
      tb: `Adjectif|Comparatif|Superlatif
klein|kleiner|am kleinsten
schnell|schneller|am schnellsten
alt|älter|am ältesten
groß|größer|am größten
gut|besser|am besten
viel|mehr|am meisten
gern|lieber|am liebsten
hoch|höher|am höchsten`,
      ex: [
        ["Berlin ist größer als München.", "Berlin est plus grand que Munich."],
        ["Mein Bruder ist so alt wie du.", "Mon frère a le même âge que toi."],
        ["Ich trinke am liebsten Tee.", "Ce que je préfère boire, c'est le thé."]
      ],
      v: "groß=grand|klein=petit|alt=vieux, âgé|jung=jeune|teuer=cher|billig=bon marché|schnell=rapide|langsam=lent",
      x: [
        ["Ein Auto ist ___ als ein Fahrrad. (schnell)", "schneller", "Comparatif : schnell + er."],
        ["Comparatif de « gut » :", ["besser", "guter", "güter"], 0, "gut → besser → am besten."],
        ["Anna ist ___ als Paul. (jung)", "jünger", "jung prend un Umlaut : jünger."],
        ["Der Mont Blanc ist ___ Berg der Alpen.", ["der höchste", "der hochste", "am höchste"], 0, "hoch → höher → der höchste."]
      ]
    }
  ],
  reading: {
    title: "Ein Wochenende in Hamburg",
    text: `Letztes Wochenende bin ich mit meiner Freundin Sara nach Hamburg gefahren. Wir haben den Zug genommen, denn der Zug ist schneller und bequemer als das Auto.
Am Samstag sind wir früh aufgestanden und haben den Hafen besucht. Das Wetter war leider nicht so gut: Es hat den ganzen Tag geregnet! Am Abend haben wir in einem kleinen Restaurant Fisch gegessen.
Am Sonntag wollten wir eigentlich eine Bootstour machen, aber wir mussten schon um zwei Uhr nach Hause fahren. Nächstes Jahr möchten wir wiederkommen – dann hoffentlich bei Sonne!`,
    q: [
      ["Pourquoi ont-elles pris le train ?", ["Parce qu'il est plus rapide et plus confortable", "Parce qu'elles n'ont pas de voiture", "Parce qu'il est moins cher"], 0, "… der Zug ist schneller und bequemer als das Auto."],
      ["Quel temps a-t-il fait samedi ?", ["Il a plu toute la journée", "Il a fait beau", "Il a neigé"], 0, "Es hat den ganzen Tag geregnet."],
      ["Pourquoi n'ont-elles pas fait le tour en bateau ?", ["Elles devaient rentrer tôt", "Le bateau était complet", "Il pleuvait trop"], 0, "… wir mussten schon um zwei Uhr nach Hause fahren."]
    ]
  },
  writing: {
    prompt: "Racontez à un ami allemand votre dernier week-end ou vos dernières vacances : où êtes-vous allé(e), avec qui, qu'avez-vous fait et comment c'était ?",
    words: "60 à 90", min: 60,
    tips: ["le Perfekt avec haben ou sein", "des verbes séparables (aufstehen, einkaufen…)", "un comparatif (besser als …)", "des mots de liaison : zuerst, dann, danach, am Ende"],
    model: `Liebe Julia,
wie geht es dir? Letzten Sommer bin ich mit meiner Familie nach Italien gefahren. Wir haben zwei Wochen in einem kleinen Hotel am Meer gewohnt. Jeden Morgen bin ich spät aufgestanden und habe am Strand gelesen. Wir haben viel Pasta gegessen und Eis probiert – das Eis in Italien ist viel besser als bei uns! Danach haben wir noch Rom besucht. Die Stadt war wunderschön, aber es war sehr heiß.
Und du? Was hast du in den Ferien gemacht?
Liebe Grüße
Thomas`
  },
  test: [
    ["Ich ___ jeden Morgen um 7 Uhr ___ . (aufstehen)", ["stehe … auf", "aufstehe … –", "stehe … an"], 0],
    ["Participe passé de « verstehen » :", ["verstanden", "geverstanden", "verstandet"], 0],
    ["Wir ___ gestern ins Kino gegangen.", ["sind", "haben", "hat"], 0],
    ["Hier ___ man nicht parken. (c'est interdit)", ["darf", "muss", "will"], 0],
    ["___ du mir helfen?", ["Kannst", "Kann", "Könnt"], 0],
    ["Ich fahre mit ___ U-Bahn. (die U-Bahn)", ["der", "die", "dem"], 0],
    ["Wie gefällt ___ die Stadt? (à toi)", ["dir", "dich", "du"], 0],
    ["Ich komme gerade ___ Arzt. (de chez le médecin)", ["vom", "von", "zum"], 0],
    ["Mein Haus ist ___ als dein Haus.", ["größer", "großer", "mehr groß"], 0],
    ["Was trinkst du ___ ? – Tee.", ["am liebsten", "am gernsten", "am liebste"], 0],
    ["Hast du deine Hausaufgaben ___ ?", ["gemacht", "machen", "gemachen"], 0],
    ["Er ___ seine Mutter jeden Sonntag ___ . (anrufen)", ["ruft … an", "anruft … –", "ruft … auf"], 0]
  ]
};

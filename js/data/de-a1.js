window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.A1 = {
  name: "Premiers pas",
  goals: [
    "Se présenter et présenter quelqu'un",
    "Épeler son nom et prononcer correctement les sons propres à l'allemand",
    "Utiliser les articles et reconnaître le genre des noms",
    "Conjuguer les verbes courants au présent et placer le verbe",
    "Exprimer la négation et désigner des objets (accusatif)"
  ],
  lessons: [
    {
      t: "L'alphabet et la prononciation",
      g: `<p>L'alphabet allemand compte les 26 lettres du français, plus trois voyelles à <em>Umlaut</em> (<em>ä, ö, ü</em>) et le <em>ß</em> (« eszett »), qui se prononce comme un [s] sourd.</p>
<p>Bonne nouvelle : l'allemand se lit presque toujours comme il s'écrit. Toutes les lettres se prononcent, y compris le <em>e</em> final (<em>Name</em> = « nâ-me »). Le <em>h</em> est aspiré en début de mot (<em>Haus</em>) mais muet après une voyelle, qu'il allonge (<em>gehen</em>, <em>Sohn</em>).</p>
<ul><li>L'accent tonique tombe en général sur la <b>première syllabe</b> : <em>A</em>bend, <em>Va</em>ter.</li>
<li>Tous les <b>noms</b> prennent une majuscule : <em>der Tisch, die Stadt, das Buch</em>.</li></ul>`,
      tb: [`Lettre(s)|Prononciation|Exemple
w|[v] comme « vache »|<em>Wasser</em> (eau)
v|[f] le plus souvent|<em>Vater</em> (père)
z|[ts]|<em>Zeit</em> (temps)
j|[y] comme « yaourt »|<em>ja</em> (oui)
s + voyelle|[z]|<em>Sonne</em> (soleil)
ß|[s] sourd|<em>Straße</em> (rue)
ei|[aï]|<em>mein</em> (mon)
ie|[i] long|<em>Liebe</em> (amour)
eu / äu|[oï]|<em>neu</em> (nouveau), <em>Häuser</em>
u|[ou]|<em>gut</em> (bon)
ü|[u] français|<em>müde</em> (fatigué)
ö|[eu]|<em>schön</em> (beau)
ch après a, o, u, au|raclé au fond de la gorge|<em>Buch</em> (livre)
ch après e, i, ä, ö, ü, consonne|souffle doux, langue en avant|<em>ich</em> (je)
sch|[ch] français|<em>Schule</em> (école)
sp / st en début de mot|[chp] / [cht]|<em>Sport</em>, <em>Stadt</em>`,
`Lettre|Nom|Lettre|Nom|Lettre|Nom
A|a|K|ka|U|ou
B|bé|L|el|V|faou
C|tsé|M|em|W|vé
D|dé|N|en|X|iks
E|é|O|o|Y|upsilonne
F|ef|P|pé|Z|tsett
G|gué|Q|kou|Ä|è
H|ha|R|er|Ö|eu
I|i|S|ess|Ü|u
J|yott|T|té|ß|ess-tsett`],
      ex: [
        ["Guten Tag! Wie geht's?", "Bonjour ! Comment ça va ?"],
        ["Ich buchstabiere: M – Ü – L – L – E – R.", "J'épelle : M – Ü – L – L – E – R."],
        ["Wie schreibt man das?", "Comment ça s'écrit ?"]
      ],
      v: "Hallo=salut, bonjour|Guten Morgen=bonjour (le matin)|Guten Tag=bonjour (la journée)|Guten Abend=bonsoir|Tschüss=salut (au revoir)|Auf Wiedersehen=au revoir|danke=merci|bitte=s'il vous plaît, je vous en prie",
      x: [
        ["Comment se prononce le « w » de <em>Wasser</em> ?", ["comme le « v » de « vache »", "comme le « w » anglais de « water »", "comme le « ou » de « oui »"], 0, "En allemand, le w se prononce toujours [v]."],
        ["Dans <em>Liebe</em>, le groupe « ie » se prononce…", ["[i] long", "[aï]", "[ié]"], 0, "ie = [i] long ; c'est ei qui se prononce [aï]."],
        ["Complétez avec la bonne lettre : Stra___e (la rue)", "ß", "Après une voyelle longue, on écrit ß : Straße."],
        ["Écrivez le mot allemand qui signifie « merci » : ___", "danke", "danke = merci ; danke schön = merci beaucoup."]
      ]
    },
    {
      t: "Se présenter : les pronoms, sein et heißen",
      g: `<p>Les pronoms personnels sujets sont : <em>ich</em> (je), <em>du</em> (tu), <em>er / sie / es</em> (il / elle / neutre), <em>wir</em> (nous), <em>ihr</em> (vous, pluriel familier), <em>sie</em> (ils, elles).</p>
<p>Pour <b>vouvoyer</b>, on emploie <em>Sie</em> avec une majuscule, aussi bien pour une que pour plusieurs personnes. Il se conjugue comme <em>sie</em> (ils) : <em>Wie heißen Sie?</em></p>
<p>Les verbes réguliers prennent les terminaisons <b>-e, -st, -t, -en, -t, -en</b> sur le radical (<em>komm-en</em> → <em>ich komme</em>). <em>sein</em> (être) est irrégulier. Pour <em>heißen</em>, le radical se termine déjà par ß : <em>du heißt</em> (et non « heißst »).</p>
<p>Questions utiles : <em>Wie heißt du?</em> (Comment t'appelles-tu ?) – <em>Woher kommst du?</em> (D'où viens-tu ?) – <em>Wo wohnst du?</em> (Où habites-tu ?)</p>`,
      tb: `Pronom|sein (être)|heißen (s'appeler)|kommen (venir)
ich|bin|heiße|komme
du|bist|heißt|kommst
er / sie / es|ist|heißt|kommt
wir|sind|heißen|kommen
ihr|seid|heißt|kommt
sie / Sie|sind|heißen|kommen`,
      ex: [
        ["Ich heiße Paul und ich komme aus Lyon.", "Je m'appelle Paul et je viens de Lyon."],
        ["Wie heißen Sie?", "Comment vous appelez-vous ?"],
        ["Wir sind Studenten.", "Nous sommes étudiants."]
      ],
      v: "der Name=le nom|woher=d'où|wie=comment|wo=où|das Land=le pays|Frankreich=la France|Deutschland=l'Allemagne|wohnen=habiter",
      x: [
        ["Ich ___ Marie. (heißen)", "heiße", "ich → terminaison -e : ich heiße."],
        ["Du ___ aus Belgien. (kommen)", "kommst", "du → terminaison -st : du kommst."],
        ["Wir ___ müde.", ["sind", "seid", "ist"], 0, "wir sind (nous sommes) ; ihr seid (vous êtes)."],
        ["Pour vouvoyer quelqu'un, on utilise…", ["Sie, avec une majuscule", "sie, sans majuscule", "ihr"], 0, "Sie = vous de politesse ; ihr = vous pluriel familier."]
      ]
    },
    {
      t: "Les articles et le genre des noms",
      g: `<p>L'allemand a <b>trois genres</b> : masculin (<em>der</em>), féminin (<em>die</em>) et neutre (<em>das</em>). Au pluriel, l'article défini est toujours <em>die</em>.</p>
<p>L'article indéfini est <em>ein</em> (masculin et neutre) et <em>eine</em> (féminin). Il n'a pas de pluriel : <em>ein Buch</em> → <em>Bücher</em> (des livres).</p>
<p>Le genre ne correspond pas toujours au français : <em>das Mädchen</em> (la fille) est neutre, <em>die Sonne</em> (le soleil) est féminin. Quelques indices :</p>
<ul><li><em>-ung, -heit, -keit, -schaft</em> → féminin : <em>die Zeitung</em></li>
<li><em>-chen, -lein</em> → neutre : <em>das Mädchen</em></li>
<li>les jours, mois et saisons → masculin : <em>der Montag</em></li></ul>
<p>Conseil : apprenez toujours un nom <b>avec son article et son pluriel</b>.</p>`,
      tb: [`|Masculin|Féminin|Neutre|Pluriel
Défini|der Tisch|die Lampe|das Buch|die Bücher
Indéfini|ein Tisch|eine Lampe|ein Buch|– Bücher`,
`Pluriel|Exemple
-e|der Tag → die Tage
-¨er|das Haus → die Häuser
-(e)n|die Frau → die Frauen
-s|das Auto → die Autos
sans terminaison (parfois ¨)|der Lehrer → die Lehrer ; der Vater → die Väter`],
      ex: [
        ["Das ist ein Tisch. Der Tisch ist groß.", "C'est une table. La table est grande."],
        ["Die Zeitung ist neu.", "Le journal est neuf."],
        ["Das Mädchen liest ein Buch.", "La fille lit un livre."]
      ],
      v: "der Tisch=la table|die Lampe=la lampe|das Buch=le livre|der Stuhl=la chaise|die Tür=la porte|das Fenster=la fenêtre|die Zeitung=le journal|das Mädchen=la (jeune) fille",
      x: [
        ["___ Mädchen spielt im Garten.", ["Das", "Die", "Der"], 0, "Les noms en -chen sont neutres : das Mädchen."],
        ["Quel est l'article de <em>Zeitung</em> ?", ["die", "der", "das"], 0, "Les noms en -ung sont féminins."],
        ["Das ist ___ Lampe. (article indéfini)", "eine", "die Lampe est féminin → eine Lampe."],
        ["Pluriel : das Buch → die ___", "Bücher", "das Buch → die Bücher (-¨er)."]
      ]
    },
    {
      t: "Le présent et la place du verbe",
      g: `<p>Au présent, on ajoute au radical les terminaisons <b>-e, -st, -t, -en, -t, -en</b>. Si le radical se termine par <em>-t</em> ou <em>-d</em>, on intercale un <em>e</em> : <em>du arbeitest, er arbeitet</em>.</p>
<p>Certains verbes <b>forts</b> changent de voyelle aux 2<sup>e</sup> et 3<sup>e</sup> personnes du singulier : <em>fahren → du fährst, er fährt</em> ; <em>sprechen → du sprichst, er spricht</em> ; <em>lesen → du liest, er liest</em>.</p>
<p><b>Place du verbe</b> : dans une phrase déclarative, le verbe conjugué est toujours en <b>2<sup>e</sup> position</b>. Si la phrase commence par un autre élément, le sujet passe après le verbe : <em>Heute <b>spiele</b> ich Fußball.</em></p>
<ul><li>Question avec mot interrogatif : <em>Was <b>machst</b> du?</em></li>
<li>Question fermée (oui/non) : verbe en 1<sup>re</sup> position : <em><b>Spielst</b> du Tennis?</em></li></ul>`,
      tb: `Pronom|spielen|arbeiten|haben|fahren
ich|spiele|arbeite|habe|fahre
du|spielst|arbeitest|hast|fährst
er / sie / es|spielt|arbeitet|hat|fährt
wir|spielen|arbeiten|haben|fahren
ihr|spielt|arbeitet|habt|fahrt
sie / Sie|spielen|arbeiten|haben|fahren`,
      ex: [
        ["Heute spiele ich Fußball.", "Aujourd'hui, je joue au football."],
        ["Was machst du am Wochenende?", "Que fais-tu le week-end ?"],
        ["Hast du heute Zeit?", "As-tu le temps aujourd'hui ?"]
      ],
      v: "spielen=jouer|arbeiten=travailler|lernen=apprendre|machen=faire|fahren=aller (en véhicule), conduire|heute=aujourd'hui|die Zeit=le temps|das Wochenende=le week-end",
      x: [
        ["Er ___ in Berlin. (arbeiten)", "arbeitet", "Radical en -t : on ajoute -et → er arbeitet."],
        ["Du ___ nach Hamburg. (fahren)", "fährst", "fahren change de voyelle : du fährst, er fährt."],
        ["Quelle phrase est correcte ?", ["Morgen lerne ich Deutsch.", "Morgen ich lerne Deutsch.", "Morgen Deutsch lerne ich."], 0, "Le verbe conjugué reste en 2e position ; le sujet passe derrière."],
        ["___ ihr Kinder ? (haben)", ["Habt", "Hat", "Haben"], 0, "ihr habt → question fermée : Habt ihr Kinder ?"]
      ]
    },
    {
      t: "L'accusatif et la négation",
      g: `<p>Le complément d'objet direct se met à l'<b>accusatif</b>. Bonne nouvelle : seul le <b>masculin</b> change : <em>der → den</em>, <em>ein → einen</em>, <em>kein → keinen</em>.</p>
<p>Verbes courants suivis de l'accusatif : <em>haben, sehen, kaufen, brauchen, möchten, essen, trinken</em> et l'expression <em>es gibt</em> (il y a).</p>
<p><b>La négation</b> :</p>
<ul><li><em>kein / keine</em> nie un nom précédé de <em>ein</em> ou sans article : <em>Ich habe kein Auto. Ich habe keine Zeit.</em></li>
<li><em>nicht</em> nie un verbe, un adjectif ou un nom avec article défini : <em>Ich komme nicht. Das ist nicht der Bus.</em> Il se place en général en fin de phrase ou devant l'élément nié.</li></ul>`,
      tb: `|Masculin|Féminin|Neutre|Pluriel
Nominatif|der / ein / kein|die / eine / keine|das / ein / kein|die / – / keine
Accusatif|<b>den / einen / keinen</b>|die / eine / keine|das / ein / kein|die / – / keine`,
      ex: [
        ["Ich habe einen Bruder, aber keine Schwester.", "J'ai un frère, mais pas de sœur."],
        ["Wir kaufen den Kuchen.", "Nous achetons le gâteau."],
        ["Er kommt heute nicht.", "Il ne vient pas aujourd'hui."]
      ],
      v: "der Bruder=le frère|die Schwester=la sœur|kaufen=acheter|brauchen=avoir besoin de|sehen=voir|der Kaffee=le café|das Wasser=l'eau|es gibt=il y a",
      x: [
        ["Ich brauche ___ Stift.", ["einen", "ein", "eine"], 0, "der Stift est masculin : à l'accusatif, ein → einen."],
        ["Ich habe ___ Auto. (= je n'ai pas de voiture)", "kein", "das Auto est neutre : kein Auto."],
        ["Siehst du ___ Mann? (article défini)", "den", "der Mann → accusatif : den Mann."],
        ["Comment dire « Je ne travaille pas aujourd'hui » ?", ["Ich arbeite heute nicht.", "Ich arbeite kein heute.", "Ich nicht arbeite heute."], 0, "nicht nie le verbe et se place en fin de phrase."]
      ]
    }
  ],
  reading: {
    title: "Hallo, ich bin Lena!",
    text: `Hallo! Ich heiße Lena Schmidt und ich bin 24 Jahre alt. Ich komme aus Österreich, aus Graz, aber jetzt wohne ich in München.
Ich bin Studentin und lerne Französisch und Spanisch. Am Wochenende arbeite ich in einem Café.
Ich habe einen Bruder. Er heißt Jonas, er ist 19 und spielt gern Fußball. Ich habe keine Katze, aber ich habe einen Hund. Er heißt Bruno.`,
    q: [
      ["D'où vient Lena ?", ["D'Autriche", "D'Allemagne", "De Suisse"], 0, "Ich komme aus Österreich, aus Graz."],
      ["Que fait Lena le week-end ?", ["Elle travaille dans un café", "Elle joue au football", "Elle rend visite à son frère"], 0, "Am Wochenende arbeite ich in einem Café."],
      ["Quel animal a Lena ?", ["Un chien", "Un chat", "Aucun"], 0, "Ich habe keine Katze, aber ich habe einen Hund."]
    ]
  },
  writing: {
    prompt: "Présentez-vous dans un message à un futur correspondant allemand : nom, âge, origine, ville, profession ou études, famille, loisirs.",
    words: "40 à 60", min: 40,
    tips: ["Ich heiße … / Ich bin … Jahre alt.", "Ich komme aus … / Ich wohne in …", "Ich habe einen / eine / ein … (accusatif)", "le verbe conjugué en 2e position"],
    model: `Hallo Tim!
Ich heiße Claire und ich bin 30 Jahre alt. Ich komme aus Frankreich, aus Nantes. Jetzt wohne ich in Lille. Ich bin Lehrerin. Ich habe einen Sohn und eine Tochter. Am Wochenende spiele ich Tennis und ich lese gern. Ich lerne Deutsch, aber Deutsch ist schwer!
Viele Grüße
Claire`
  },
  test: [
    ["Comment se prononce « ei » dans <em>mein</em> ?", ["[aï]", "[i]", "[é]"], 0],
    ["Ich ___ aus Spanien.", ["komme", "kommst", "kommt"], 0],
    ["Du ___ Peter, oder?", ["bist", "bin", "ist"], 0],
    ["___ Mädchen heißt Lisa.", ["Das", "Der", "Die"], 0],
    ["Pluriel de « die Frau » :", ["die Frauen", "die Fraue", "die Fräuer"], 0],
    ["Er ___ nach Köln. (fahren)", ["fährt", "fahrt", "fährst"], 0],
    ["Quelle phrase est correcte ?", ["Am Montag arbeite ich.", "Am Montag ich arbeite.", "Arbeite am Montag ich."], 0],
    ["Ich kaufe ___ Tisch.", ["einen", "ein", "eine"], 0],
    ["Ich habe ___ Zeit.", ["keine", "nicht", "kein"], 0],
    ["Wie ___ Sie?", ["heißen", "heißt", "heiße"], 0],
    ["Que signifie « Tschüss » ?", ["Salut / au revoir", "Merci", "Bonjour (le matin)"], 0],
    ["___ ihr Hunger? (haben)", ["Habt", "Hat", "Haben"], 0]
  ]
};

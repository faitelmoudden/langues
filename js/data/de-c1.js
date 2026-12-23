window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.C1 = {
  name: "Nuances et précision",
  goals: [
    "Rapporter des propos de manière neutre (discours indirect au Konjunktiv I)",
    "Comprendre et produire des groupes participiaux complexes",
    "Maîtriser le style nominal des textes administratifs et scientifiques",
    "Structurer une argumentation nuancée avec des conjonctions doubles",
    "Nuancer l'oral grâce aux particules modales"
  ],
  lessons: [
    {
      t: "Le discours indirect (Konjunktiv I)",
      g: `<p>Dans la presse et les textes formels, les paroles rapportées sont mises au <b>Konjunktiv I</b>. Le journaliste signale ainsi qu'il cite sans prendre position.</p>
<p>Formation : radical de l'infinitif + <em>-e, -est, -e, -en, -et, -en</em>. On l'utilise surtout à la 3<sup>e</sup> personne du singulier : <em>er komme, sie habe, es sei</em>. <em>sein</em> est irrégulier : <em>ich sei, er sei, wir seien, sie seien</em>.</p>
<ul><li>Si le Konjunktiv I est identique à l'indicatif (<em>sie haben</em>), on le remplace par le <b>Konjunktiv II</b> (<em>sie hätten</em>) ou par <em>würde</em> + infinitif.</li>
<li>Passé : <em>habe / sei</em> + participe : <em>Er sagte, er habe den Brief nie erhalten.</em></li>
<li>Futur : <em>werde</em> + infinitif : <em>Sie erklärte, sie werde zurücktreten.</em></li></ul>`,
      tb: [`Infinitif|Indicatif (er)|Konjunktiv I (er)|Passé (Konj. I)
sein|ist|sei|sei gewesen
haben|hat|habe|habe gehabt
können|kann|könne|habe gekonnt
kommen|kommt|komme|sei gekommen
werden|wird|werde|sei geworden
wissen|weiß|wisse|habe gewusst`,
`Pronom|sein (Konj. I)|haben (forme employée)
ich|sei|hätte
du|seist|habest
er / sie / es|sei|habe
wir|seien|hätten
ihr|seiet|habet (souvent : hättet)
sie / Sie|seien|hätten`],
      ex: [
        ["Der Minister erklärte, die Lage sei unter Kontrolle.", "Le ministre a déclaré que la situation était sous contrôle."],
        ["Sie behauptet, sie habe nichts davon gewusst.", "Elle affirme qu'elle n'en savait rien."],
        ["Die Firma teilte mit, man werde die Preise erhöhen.", "L'entreprise a annoncé qu'elle augmenterait les prix."]
      ],
      v: "behaupten=affirmer, prétendre|erklären=déclarer, expliquer|mitteilen=communiquer, annoncer|die Lage=la situation|der Sprecher=le porte-parole|betonen=souligner|bestreiten=contester, nier|die Aussage=la déclaration",
      x: [
        ["Der Sprecher sagte, das Unternehmen ___ keine Probleme. (haben, Konj. I)", "habe", "3e personne du singulier : er / es habe."],
        ["Sie erklärte, sie ___ krank gewesen.", ["sei", "ist", "habe"], 0, "Passé du Konjunktiv I : sei + gewesen."],
        ["Die Zeugen sagten, sie ___ nichts gesehen. (style soutenu)", ["hätten", "haben", "habe"], 0, "sie haben (Konj. I) = indicatif → on passe au Konjunktiv II : hätten."],
        ["Er behauptet, er ___ morgen pünktlich. (sein, Konj. I)", "sei", "sein → er sei."]
      ]
    },
    {
      t: "Les participes en fonction d'adjectif",
      g: `<p>L'allemand écrit aime condenser une relative en un <b>groupe participial</b> placé devant le nom. Le participe se décline comme un adjectif et peut être précédé de compléments.</p>
<ul><li><b>Participe I</b> (infinitif + <em>-d</em>) : action en cours, sens actif : <em>der schlafende Hund</em> (le chien qui dort).</li>
<li><b>Participe II</b> : sens passif ou accompli : <em>das gestohlene Fahrrad</em> (le vélo volé).</li>
<li><em>zu</em> + participe I : nécessité ou possibilité passive : <em>die zu lösende Aufgabe</em> (la tâche à résoudre).</li></ul>
<p>Pour comprendre un groupe long, repérez l'article, puis sautez au nom : tout ce qui est entre les deux le décrit. <em><b>die</b> seit Jahren steigenden <b>Mieten</b></em>.</p>`,
      tb: `Groupe participial|Relative équivalente|Traduction
der schlafende Hund|der Hund, der schläft|le chien qui dort
das gestern gestohlene Fahrrad|das Fahrrad, das gestern gestohlen wurde|le vélo volé hier
die seit Jahren steigenden Mieten|die Mieten, die seit Jahren steigen|les loyers qui augmentent depuis des années
die zu lösende Aufgabe|die Aufgabe, die gelöst werden muss|la tâche à résoudre`,
      ex: [
        ["Die im Jahr 2020 veröffentlichte Studie wird oft zitiert.", "L'étude publiée en 2020 est souvent citée."],
        ["Wir suchen einen fließend Deutsch sprechenden Mitarbeiter.", "Nous cherchons un collaborateur parlant couramment allemand."],
        ["Die noch zu klärenden Fragen besprechen wir morgen.", "Nous discuterons demain des questions qui restent à clarifier."]
      ],
      v: "steigen=augmenter, monter|die Miete=le loyer|die Studie=l'étude|zitieren=citer|fließend=couramment|klären=clarifier|stehlen=voler, dérober|wachsend=croissant",
      x: [
        ["Das ___ Kind braucht Ruhe. (schlafen, participe I)", "schlafende", "Participe I décliné après das : schlafende."],
        ["« les prix qui augmentent » :", ["die steigenden Preise", "die gestiegen Preise", "die steigende Preisen"], 0, "Participe I + terminaison -en après die au pluriel."],
        ["« der von allen bewunderte Künstler » signifie :", ["l'artiste admiré de tous", "l'artiste qui admire tout le monde", "l'artiste qui sera admiré"], 0, "Participe II : sens passif."],
        ["Die zu ___ Probleme sind komplex. (lösen)", "lösenden", "zu + participe I décliné : die zu lösenden Probleme."]
      ]
    },
    {
      t: "Le style nominal (Nominalstil)",
      g: `<p>Les textes administratifs, juridiques, scientifiques et journalistiques transforment volontiers verbes et subordonnées en <b>groupes nominaux</b>. C'est plus dense, plus impersonnel.</p>
<ul><li><em>weil es regnete</em> → <em>wegen des Regens</em></li>
<li><em>als er ankam</em> → <em>bei seiner Ankunft</em></li>
<li><em>nachdem sie das Studium beendet hatte</em> → <em>nach Beendigung ihres Studiums</em></li>
<li><em>um Kosten zu sparen</em> → <em>zur Einsparung von Kosten</em></li></ul>
<p>Outils typiques : suffixes <em>-ung, -heit, -keit</em>, infinitif substantivé (<em>das Lesen</em>), et les prépositions <em>bei, nach, vor, wegen, trotz, zu, durch</em>. Le complément du verbe devient un génitif : <em>das Projekt abschließen → der Abschluss des Projekts</em>.</p>
<p>À l'oral ou dans un texte vivant, le style verbal reste plus naturel : à utiliser avec mesure.</p>`,
      tb: `Style verbal|Style nominal
weil es stark regnete|wegen des starken Regens
als der Zug ankam|bei Ankunft des Zuges
nachdem sie das Projekt abgeschlossen hatte|nach Abschluss des Projekts
bevor man das Gerät benutzt|vor Benutzung des Geräts
obwohl er sich bemüht hat|trotz seiner Bemühungen
damit die Umwelt geschützt wird|zum Schutz der Umwelt`,
      ex: [
        ["Nach Abschluss der Bauarbeiten wird die Straße wieder geöffnet.", "Une fois les travaux terminés, la route sera rouverte."],
        ["Bei Verlust der Karte wenden Sie sich bitte an Ihre Bank.", "En cas de perte de la carte, veuillez vous adresser à votre banque."],
        ["Zur Vermeidung von Missverständnissen schicken wir Ihnen eine Bestätigung.", "Pour éviter tout malentendu, nous vous envoyons une confirmation."]
      ],
      v: "der Abschluss=la conclusion, l'achèvement|die Ankunft=l'arrivée|der Verlust=la perte|die Vermeidung=le fait d'éviter|die Bestätigung=la confirmation|die Benutzung=l'utilisation|das Missverständnis=le malentendu|die Bemühung=l'effort",
      x: [
        ["« weil es stark schneite » en style nominal :", ["wegen des starken Schneefalls", "trotz des starken Schneefalls", "bei starkem Schneien, weil"], 0, "La cause se nominalise avec wegen + génitif."],
        ["als er ankam → bei seiner ___", "Ankunft", "ankommen → die Ankunft."],
        ["« nachdem die Sitzung beendet war » :", ["nach Beendigung der Sitzung", "vor Beendigung der Sitzung", "bei der beendeten Sitzung"], 0, "nachdem → nach + nom."],
        ["damit die Natur geschützt wird → zum ___ der Natur", "Schutz", "schützen → der Schutz ; but : zum + nom."]
      ]
    },
    {
      t: "Les conjonctions à deux éléments",
      g: `<p>Ces conjonctions doubles structurent une argumentation et relient deux idées avec précision :</p>
<ul><li><em>zwar … aber</em> : certes … mais (concession)</li>
<li><em>sowohl … als auch</em> : aussi bien … que</li>
<li><em>weder … noch</em> : ni … ni</li>
<li><em>entweder … oder</em> : soit … soit</li>
<li><em>nicht nur … sondern auch</em> : non seulement … mais aussi</li>
<li><em>je … desto / umso</em> + comparatif : plus … plus</li></ul>
<p>Attention à l'ordre des mots avec <em>je … desto</em> : la partie en <em>je</em> est une subordonnée (verbe à la fin), la partie en <em>desto</em> est suivie du verbe puis du sujet : <em>Je mehr ich lese, desto mehr <b>lerne</b> ich.</em></p>`,
      tb: `Conjonction|Sens|Exemple
zwar … aber|certes … mais|Das Hotel ist zwar teuer, aber sehr schön.
sowohl … als auch|aussi bien … que|Sie spricht sowohl Englisch als auch Russisch.
weder … noch|ni … ni|Er trinkt weder Kaffee noch Tee.
entweder … oder|soit … soit|Entweder kommst du mit, oder du bleibst hier.
nicht nur … sondern auch|non seulement … mais aussi|Sie ist nicht nur klug, sondern auch witzig.
je … desto|plus … plus|Je mehr ich lese, desto mehr lerne ich.`,
      ex: [
        ["Je früher wir losfahren, desto weniger Verkehr gibt es.", "Plus nous partons tôt, moins il y a de circulation."],
        ["Die Wohnung ist zwar klein, aber sehr hell.", "L'appartement est certes petit, mais très lumineux."],
        ["Ich habe weder Zeit noch Lust.", "Je n'ai ni le temps ni l'envie."]
      ],
      v: "klug=intelligent|witzig=drôle|hell=lumineux, clair|der Verkehr=la circulation|der Vorteil=l'avantage|der Nachteil=l'inconvénient|die Erfahrung=l'expérience|zuverlässig=fiable",
      x: [
        ["Je länger ich warte, ___ nervöser werde ich.", "desto|umso", "je + comparatif …, desto (ou umso) + comparatif."],
        ["Er spricht ___ Französisch ___ Spanisch. (ni … ni)", ["weder … noch", "entweder … oder", "sowohl … als auch"], 0, "ni … ni = weder … noch."],
        ["Das Auto ist ___ alt, ___ es fährt noch gut.", ["zwar … aber", "nicht nur … sondern", "je … desto"], 0, "Concession : zwar … aber."],
        ["Sie ist nicht nur Ärztin, ___ auch Schriftstellerin.", "sondern", "nicht nur … sondern auch."]
      ]
    },
    {
      t: "Les particules modales",
      g: `<p>Les <b>particules modales</b> (<em>doch, ja, mal, denn, eben, halt, wohl, eigentlich, schon</em>) sont typiques de l'allemand parlé. Elles ne changent pas le sens de la phrase mais expriment l'<b>attitude</b> du locuteur : surprise, insistance, évidence, résignation…</p>
<p>Elles sont non accentuées, se placent au milieu de la phrase (après le verbe conjugué et souvent après les pronoms) et ne se traduisent presque jamais mot à mot. Une même phrase peut ainsi devenir plus aimable, plus pressante ou plus agacée.</p>`,
      tb: `Particule|Effet|Exemple|Nuance en français
ja|évidence partagée, étonnement|Das ist ja interessant!|C'est vraiment intéressant !
doch|insistance, encouragement, reproche|Komm doch mit!|Allez, viens donc !
mal|adoucit une demande|Kannst du mal kurz helfen?|Tu peux m'aider deux secondes ?
denn|intérêt ou surprise dans une question|Was machst du denn hier?|Mais qu'est-ce que tu fais là ?
eben / halt|résignation : c'est comme ça|Das ist eben so.|C'est comme ça, voilà.
wohl|supposition|Er ist wohl krank.|Il est sans doute malade.
eigentlich|au fond, au fait|Wie spät ist es eigentlich?|Au fait, quelle heure est-il ?`,
      ex: [
        ["Setz dich doch!", "Assieds-toi donc !"],
        ["Du weißt ja, wie er ist.", "Tu sais bien comment il est."],
        ["Wo warst du denn so lange?", "Mais où étais-tu passé tout ce temps ?"]
      ],
      v: "doch=donc, pourtant (insistance)|ja=bien, vraiment (évidence)|mal=un peu, donc (adoucissement)|denn=donc (dans une question)|halt=voilà, c'est comme ça|wohl=sans doute|eigentlich=au fond, au fait|schon=déjà, bien (concession)",
      x: [
        ["Pour adoucir une demande : « Kannst du ___ das Fenster aufmachen? »", ["mal", "denn", "wohl"], 0, "mal rend la demande plus légère et aimable."],
        ["« Er wird wohl im Büro sein. » exprime…", ["une supposition", "une certitude absolue", "un ordre"], 0, "wohl (+ futur) = supposition."],
        ["Komm ___ mit, das wird lustig! (insistance amicale)", "doch", "doch à l'impératif encourage."],
        ["Particule typique d'une question marquant l'intérêt ou la surprise :", ["denn", "halt", "mal"], 0, "Was ist denn los? = Mais qu'est-ce qui se passe ?"]
      ]
    }
  ],
  reading: {
    title: "Die Vier-Tage-Woche",
    text: `Die Debatte um die Vier-Tage-Woche hat in Deutschland deutlich an Fahrt aufgenommen. Befürworter verweisen auf Pilotprojekte, in denen die Beschäftigten bei gleichem Lohn nur noch vier Tage arbeiteten. Die beteiligten Unternehmen berichteten, die Produktivität sei weitgehend stabil geblieben, während die Zahl der Krankheitstage gesunken sei.
Kritiker halten dagegen, die Ergebnisse ließen sich keineswegs auf alle Branchen übertragen. In der Pflege, im Handwerk oder im Einzelhandel sei eine Verkürzung der Arbeitszeit ohne zusätzliches Personal schlicht nicht umsetzbar. Angesichts des ohnehin herrschenden Fachkräftemangels drohe eine weitere Verschärfung der Lage.
Zwar bestreitet kaum jemand, dass eine bessere Vereinbarkeit von Beruf und Privatleben wünschenswert ist. Doch je genauer man hinsieht, desto deutlicher wird: Eine Lösung, die für alle passt, gibt es wohl nicht. Vielversprechender erscheinen flexible Modelle, die den unterschiedlichen Bedürfnissen von Betrieben und Beschäftigten Rechnung tragen.`,
    q: [
      ["Selon les entreprises participantes, que s'est-il passé ?", ["La productivité est restée globalement stable et les arrêts maladie ont baissé", "La productivité a fortement augmenté", "Les salaires ont baissé"], 0, "… die Produktivität sei weitgehend stabil geblieben, während die Zahl der Krankheitstage gesunken sei."],
      ["Quel est le principal argument des critiques ?", ["Le modèle n'est pas applicable partout sans personnel supplémentaire", "Les salariés travailleraient moins bien", "Le modèle coûte trop cher à l'État"], 0, "… ohne zusätzliches Personal schlicht nicht umsetzbar."],
      ["Quelle est la conclusion du texte ?", ["Des modèles flexibles semblent plus prometteurs qu'une solution unique", "La semaine de quatre jours doit être imposée partout", "Il faut abandonner le débat"], 0, "Vielversprechender erscheinen flexible Modelle …"]
    ]
  },
  writing: {
    prompt: "Rédigez une lettre de lecteur (Leserbrief) en réaction à un article affirmant que « les réseaux sociaux nuisent à la démocratie ». Nuancez votre position et appuyez-vous sur des exemples.",
    words: "170 à 220", min: 170,
    tips: ["le discours indirect pour citer l'article (Der Autor behauptet, … sei …)", "le style nominal, à bon escient", "des conjonctions doubles (zwar … aber, je … desto)", "des formules d'ouverture et de clôture adaptées"],
    model: `Sehr geehrte Damen und Herren,
mit großem Interesse habe ich Ihren Artikel „Gefahr für die Demokratie?“ gelesen. Der Autor behauptet, soziale Netzwerke spalteten die Gesellschaft und trügen maßgeblich zur Verbreitung von Falschinformationen bei. Diese Einschätzung teile ich zwar in Teilen, halte sie aber für zu einseitig.
Unbestritten ist, dass Algorithmen vor allem Inhalte belohnen, die starke Emotionen auslösen. Je empörter ein Beitrag formuliert ist, desto größer ist in der Regel seine Reichweite. Dass dadurch extreme Positionen sichtbarer werden, lässt sich kaum leugnen.
Andererseits sollte man nicht vergessen, welche Chancen diese Plattformen bieten. Bürgerinitiativen können sich mit geringem Aufwand organisieren, und Menschen, die in den traditionellen Medien kaum zu Wort kommen, erhalten eine Stimme. Nicht zuletzt haben soziale Netzwerke in mehreren Ländern dazu beigetragen, Missstände öffentlich zu machen.
Das eigentliche Problem liegt meines Erachtens weniger in der Technik selbst als in der fehlenden Medienkompetenz vieler Nutzer. Statt pauschale Verbote zu fordern, sollte die Politik daher in die Bildung investieren und die Plattformen zu mehr Transparenz verpflichten.
Mit freundlichen Grüßen
Camille Durand`
  },
  test: [
    ["Der Politiker sagte, er ___ von nichts gewusst. (style journalistique)", ["habe", "hat", "hätte gehabt"], 0],
    ["Die Firma erklärte, die Lieferung ___ sich verzögern. (style journalistique)", ["werde", "wird", "würde werden"], 0],
    ["Die Experten meinen, die Bürger ___ mehr sparen. (style soutenu ; Konj. I = indicatif)", ["müssten", "müssen", "musste"], 0],
    ["« le train qui arrive en retard » :", ["der verspätet ankommende Zug", "der verspätet angekommene Zug", "der Zug ankommend verspätet"], 0],
    ["« die gestern eröffnete Ausstellung » signifie :", ["l'exposition inaugurée hier", "l'exposition qui ouvre aujourd'hui", "l'exposition qui ouvrira demain"], 0],
    ["« obwohl er sich sehr bemühte » en style nominal :", ["trotz seiner großen Bemühungen", "wegen seiner großen Bemühungen", "bei seinen großen Bemühungen"], 0],
    ["« bevor Sie das Gerät benutzen » :", ["vor Benutzung des Geräts", "nach Benutzung des Geräts", "zur Benutzung des Geräts"], 0],
    ["Je mehr er arbeitet, ___ müder wird er.", ["desto", "als", "so"], 0],
    ["Sie spricht ___ Deutsch ___ Italienisch. (aussi bien … que)", ["sowohl … als auch", "weder … noch", "entweder … oder"], 0],
    ["Das Essen war ___ teuer, ___ sehr lecker. (certes … mais)", ["zwar … aber", "je … desto", "weder … noch"], 0],
    ["« Mach ___ endlich das Licht aus! » (insistance agacée)", ["doch", "wohl", "denn"], 0],
    ["« Sie ist wohl schon nach Hause gegangen. » signifie :", ["Elle est sans doute déjà rentrée.", "Elle est bien rentrée, heureusement.", "Elle est déjà rentrée, c'est certain."], 0]
  ]
};

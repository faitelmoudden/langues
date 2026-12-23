window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.C2 = {
  name: "Maîtrise et style",
  goals: [
    "Exprimer regrets et hypothèses irréelles dans le passé avec précision",
    "Varier l'expression du passif dans un registre soutenu",
    "Comprendre et employer les expressions idiomatiques courantes",
    "Maîtriser les verbes-supports du style formel",
    "Construire une argumentation subtile (concession, restriction, condition)"
  ],
  lessons: [
    {
      t: "Le Konjunktiv II passé et le double infinitif",
      g: `<p>L'<b>irréel du passé</b> se construit avec <em>hätte / wäre</em> + participe passé : <em>Wenn ich das gewusst hätte, wäre ich gekommen.</em></p>
<p>Avec un verbe de modalité, on emploie le <b>double infinitif</b> : <em>Ich hätte früher anrufen <b>sollen</b>.</em> (J'aurais dû appeler plus tôt.) Le participe du modal est remplacé par son infinitif.</p>
<ul><li>Dans une subordonnée, l'auxiliaire conjugué se place <b>avant</b> le double infinitif : <em>…, dass er hätte kommen müssen.</em></li>
<li>On peut supprimer <em>wenn</em> en plaçant le verbe en tête : <em>Hätte ich das gewusst, (so) wäre ich gekommen.</em></li>
<li><em>als ob / als</em> + Konjunktiv II : <em>Er tut so, als ob er nichts gehört hätte</em> = <em>…, als hätte er nichts gehört.</em></li></ul>`,
      tb: `Structure|Exemple|Traduction
hätte / wäre + participe|Ich wäre gern mitgekommen.|Je serais volontiers venu.
hätte + infinitif + modal|Du hättest mich fragen können.|Tu aurais pu me demander.
subordonnée + double infinitif|…, obwohl ich hätte bleiben sollen.|…, alors que j'aurais dû rester.
condition sans wenn|Hätte ich Zeit gehabt, wäre ich gekommen.|Si j'avais eu le temps, je serais venu.
als + Konj. II|Er tat, als hätte er nichts gesehen.|Il fit comme s'il n'avait rien vu.`,
      ex: [
        ["Hätten wir den früheren Zug genommen, wären wir jetzt schon da.", "Si nous avions pris le train précédent, nous serions déjà arrivés."],
        ["Ich weiß, dass ich mich hätte entschuldigen müssen.", "Je sais que j'aurais dû m'excuser."],
        ["Sie sprach weiter, als wäre nichts geschehen.", "Elle continua de parler comme si de rien n'était."]
      ],
      v: "bereuen=regretter|versäumen=manquer, négliger|sich entschuldigen=s'excuser|geschehen=se produire|die Gelegenheit=l'occasion|ahnen=se douter de, pressentir|der Vorwurf=le reproche|rechtzeitig=à temps",
      x: [
        ["Wenn du mich gefragt ___, hätte ich dir geholfen.", "hättest", "Irréel du passé : du hättest + participe."],
        ["« J'aurais dû le savoir. »", ["Ich hätte es wissen müssen.", "Ich hätte es gewusst müssen.", "Ich musste es gewusst haben."], 0, "Double infinitif : hätte … wissen müssen."],
        ["Ordre correct dans la subordonnée :", ["…, weil er das Buch hätte lesen sollen.", "…, weil er das Buch lesen sollen hätte.", "…, weil er hätte das Buch lesen sollen."], 0, "L'auxiliaire précède le double infinitif, mais les compléments restent devant."],
        ["___ ich das geahnt, wäre ich zu Hause geblieben. (condition sans wenn)", "Hätte", "Sans wenn, le verbe conjugué passe en tête."]
      ]
    },
    {
      t: "Les alternatives au passif",
      g: `<p>Le registre soutenu évite la répétition de <em>werden</em> grâce à plusieurs tournures de sens passif :</p>
<ul><li><em>sich lassen</em> + infinitif : <b>possibilité</b> : <em>Das Problem lässt sich lösen.</em> (peut être résolu)</li>
<li><em>sein</em> + <em>zu</em> + infinitif : <b>obligation</b> ou possibilité : <em>Die Rechnung ist sofort zu bezahlen.</em></li>
<li>adjectifs en <em>-bar</em> / <em>-lich</em> : <em>lösbar, machbar, unvermeidlich</em></li>
<li><em>bekommen</em> + participe : passif du complément au datif : <em>Er bekam einen Preis verliehen.</em></li>
<li><em>man</em> + actif : <em>Man vermutet einen technischen Defekt.</em></li></ul>`,
      tb: `Tournure|Sens|Exemple|Équivalent passif
sich lassen + infinitif|possibilité|Das Fenster lässt sich nicht öffnen.|kann nicht geöffnet werden
sein + zu + infinitif|obligation, possibilité|Die Formulare sind bis Montag abzugeben.|müssen abgegeben werden
adjectif en -bar|possibilité|Das Problem ist lösbar.|kann gelöst werden
bekommen + participe|passif du datif|Er bekam einen Preis verliehen.|Ihm wurde ein Preis verliehen.
man + actif|sujet indéfini|Man vermutet einen Defekt.|Ein Defekt wird vermutet.`,
      ex: [
        ["Dieser Fehler lässt sich leicht vermeiden.", "Cette erreur peut facilement être évitée."],
        ["Der Antrag ist schriftlich einzureichen.", "La demande doit être déposée par écrit."],
        ["Die Folgen sind kaum absehbar.", "Les conséquences sont difficilement prévisibles."]
      ],
      v: "vermeiden=éviter|der Antrag=la demande (officielle)|einreichen=déposer, soumettre|absehbar=prévisible|verleihen=décerner|vermuten=supposer|unvermeidlich=inévitable|lösbar=soluble, résoluble",
      x: [
        ["« Ce texte ne peut pas être traduit facilement. »", ["Dieser Text lässt sich nicht leicht übersetzen.", "Dieser Text lässt nicht leicht übersetzen.", "Dieser Text ist nicht leicht übersetzt worden."], 0, "Possibilité passive : sich lassen + infinitif."],
        ["Die Gebühr ist bis Ende des Monats zu ___ . (bezahlen)", "bezahlen", "sein + zu + infinitif = doit être payée."],
        ["« Das Ergebnis ist vorhersehbar. » signifie :", ["Le résultat peut être prévu.", "Le résultat a été prévu.", "Le résultat doit être prévu."], 0, "-bar exprime une possibilité."],
        ["Sie bekam die Ware nach Hause ___ . (liefern)", "geliefert", "bekommen + participe passé."]
      ]
    },
    {
      t: "Les expressions idiomatiques",
      g: `<p>Les <b>Redewendungen</b> donnent couleur et naturel à la langue. Leur sens ne se déduit pas des mots : il faut les apprendre en bloc, avec leur équivalent français, qui utilise souvent une tout autre image.</p>
<p>Attention au registre : la plupart sont familières ou courantes et conviennent à l'oral, aux e-mails personnels ou à un texte vivant, moins à un écrit très formel.</p>`,
      tb: `Expression|Sens littéral|Équivalent français
Tomaten auf den Augen haben|avoir des tomates sur les yeux|ne pas voir ce qui crève les yeux
Schwein haben|avoir du cochon|avoir de la chance
jemandem die Daumen drücken|presser les pouces à quelqu'un|croiser les doigts pour quelqu'un
um den heißen Brei herumreden|tourner autour de la bouillie chaude|tourner autour du pot
ins Fettnäpfchen treten|marcher dans le petit pot de graisse|faire une gaffe
jemandem auf den Keks gehen|aller sur le biscuit de quelqu'un|taper sur les nerfs de quelqu'un
den Nagel auf den Kopf treffen|frapper le clou sur la tête|mettre le doigt dessus
nur Bahnhof verstehen|ne comprendre que « gare »|n'y rien comprendre`,
      ex: [
        ["Ich drücke dir die Daumen für die Prüfung!", "Je croise les doigts pour ton examen !"],
        ["Hör auf, um den heißen Brei herumzureden!", "Arrête de tourner autour du pot !"],
        ["Mit dieser Bemerkung hast du den Nagel auf den Kopf getroffen.", "Avec cette remarque, tu as mis le doigt dessus."]
      ],
      v: "Schwein haben=avoir de la chance|die Daumen drücken=croiser les doigts|ins Fettnäpfchen treten=faire une gaffe|auf den Keks gehen=taper sur les nerfs|Tomaten auf den Augen haben=ne pas voir l'évidence|um den heißen Brei herumreden=tourner autour du pot|nur Bahnhof verstehen=n'y rien comprendre|den Nagel auf den Kopf treffen=mettre le doigt dessus",
      x: [
        ["« Du hast echt Schwein gehabt! » signifie :", ["Tu as vraiment eu de la chance !", "Tu as vraiment trop mangé !", "Tu as été très impoli !"], 0, "Schwein haben = avoir de la chance."],
        ["Quelqu'un a fait une gaffe. Il est…", ["ins Fettnäpfchen getreten", "auf den Keks gegangen", "um den heißen Brei herumgeredet"], 0, "ins Fettnäpfchen treten = faire une gaffe."],
        ["Ich ___ dir die Daumen! (drücken)", "drücke", "jemandem die Daumen drücken."],
        ["Das ist zu kompliziert, ich verstehe nur ___ .", "Bahnhof", "nur Bahnhof verstehen = n'y rien comprendre."]
      ]
    },
    {
      t: "Les verbes-supports (Funktionsverbgefüge)",
      g: `<p>Un <b>Funktionsverbgefüge</b> associe un nom (souvent avec préposition) à un verbe au sens affaibli (<em>stellen, bringen, nehmen, treffen, treten, kommen…</em>). L'ensemble remplace un verbe simple et donne un ton <b>formel</b>, typique de la presse, de l'administration et du droit.</p>
<p><em>etwas zur Verfügung stellen</em> = <em>bereitstellen</em> ; <em>eine Entscheidung treffen</em> = <em>entscheiden</em>.</p>
<p>Ces tournures ne sont pas toujours de simples synonymes : elles peuvent nuancer l'aspect (<em>in Bewegung kommen</em> = se mettre en mouvement) ou exprimer un sens passif (<em>zur Diskussion stehen</em> = être en discussion). Le choix du verbe est figé : on dit <em>eine Entscheidung treffen</em>, jamais « machen ».</p>`,
      tb: `Verbe-support|Verbe simple|Sens
zur Verfügung stellen|bereitstellen|mettre à disposition
in Frage stellen|bezweifeln|remettre en question
zum Ausdruck bringen|ausdrücken|exprimer
eine Entscheidung treffen|entscheiden|prendre une décision
in Kraft treten|gültig werden|entrer en vigueur
Kritik üben an|kritisieren|critiquer
Rücksicht nehmen auf|berücksichtigen|tenir compte de, ménager
in Anspruch nehmen|nutzen, beanspruchen|recourir à, prendre (du temps)`,
      ex: [
        ["Das neue Gesetz tritt am 1. Januar in Kraft.", "La nouvelle loi entre en vigueur le 1er janvier."],
        ["Die Stadt stellt den Vereinen Räume zur Verfügung.", "La ville met des locaux à la disposition des associations."],
        ["Er brachte seine Enttäuschung deutlich zum Ausdruck.", "Il a clairement exprimé sa déception."]
      ],
      v: "die Verfügung=la disposition|der Ausdruck=l'expression|die Entscheidung=la décision|das Gesetz=la loi|die Rücksicht=les égards|der Anspruch=la revendication, le droit|die Enttäuschung=la déception|der Verein=l'association",
      x: [
        ["Die Regierung muss bald eine Entscheidung ___ .", ["treffen", "machen", "stellen"], 0, "eine Entscheidung treffen (figé)."],
        ["Die Firma stellt uns einen Raum zur ___ .", "Verfügung", "zur Verfügung stellen = mettre à disposition."],
        ["« remettre en question » :", ["in Frage stellen", "in Frage nehmen", "zur Frage bringen"], 0, "in Frage stellen = bezweifeln."],
        ["Die Verordnung tritt nächste Woche in ___ .", "Kraft", "in Kraft treten = entrer en vigueur."]
      ]
    },
    {
      t: "Concession et restriction dans l'argumentation",
      g: `<p>Pour argumenter avec finesse, l'allemand soutenu dispose de nombreux connecteurs :</p>
<ul><li><em>obwohl</em> (courant), <em>obgleich, obschon, wenngleich</em> (soutenus) : bien que, verbe à la fin.</li>
<li><em>zumal</em> : d'autant plus que (verbe à la fin).</li>
<li><em>insofern … als</em> : dans la mesure où.</li>
<li><em>es sei denn</em> : à moins que ; il est suivi d'une proposition principale (verbe en 2<sup>e</sup> position).</li>
<li><em>dennoch, gleichwohl, nichtsdestotrotz</em> : néanmoins ; ce sont des adverbes, donc inversion du sujet.</li>
<li><em>so</em> + adjectif + <em>auch</em> : si … que : <em>So schwer es auch ist, wir geben nicht auf.</em> Le <em>mögen</em> concessif renforce la nuance : <em>so verlockend es auch sein mag</em>.</li></ul>`,
      tb: `Connecteur|Sens|Construction|Exemple
wenngleich|bien que (soutenu)|verbe final|Wenngleich die Kosten hoch sind, lohnt sich das Projekt.
zumal|d'autant plus que|verbe final|Ich bleibe zu Hause, zumal es regnet.
insofern … als|dans la mesure où|verbe final|Das Ergebnis ist insofern überraschend, als niemand damit gerechnet hatte.
es sei denn|à moins que|verbe en 2e position|Wir fahren morgen, es sei denn, es schneit.
gleichwohl / dennoch|néanmoins|inversion|Die Lage ist ernst; gleichwohl besteht kein Grund zur Panik.
so … auch|si … que|verbe final, puis inversion|So schwer es auch ist, wir dürfen nicht aufgeben.`,
      ex: [
        ["Wenngleich die Studie Schwächen aufweist, liefert sie wertvolle Erkenntnisse.", "Bien que l'étude présente des faiblesses, elle apporte des enseignements précieux."],
        ["Wir sollten das Angebot annehmen, zumal der Preis günstig ist.", "Nous devrions accepter l'offre, d'autant plus que le prix est avantageux."],
        ["So verlockend das Angebot auch sein mag, ich lehne ab.", "Aussi alléchante que soit l'offre, je refuse."]
      ],
      v: "die Erkenntnis=la connaissance, l'enseignement|aufweisen=présenter (une caractéristique)|verlockend=alléchant, tentant|ablehnen=refuser|annehmen=accepter, supposer|rechnen mit=s'attendre à|aufgeben=abandonner|die Schwäche=la faiblesse",
      x: [
        ["« d'autant plus que » :", ["zumal", "sofern", "obgleich"], 0, "zumal = d'autant plus que."],
        ["Wir gehen wandern, es sei denn, es ___ .", ["regnet", "regne", "regnen würde"], 0, "es sei denn est suivi d'une principale à l'indicatif."],
        ["___ die Aufgabe schwierig war, hat er sie gelöst. (bien que, registre soutenu)", "Wenngleich|Obgleich|Obschon", "Concession soutenue : wenngleich, obgleich ou obschon."],
        ["« Néanmoins » se dit en allemand soutenu :", ["gleichwohl", "zumal", "insofern"], 0, "gleichwohl = dennoch = néanmoins."]
      ]
    }
  ],
  reading: {
    title: "Sprache im Wandel",
    text: `Kaum ein Thema erhitzt die Gemüter so zuverlässig wie der vermeintliche Verfall der Sprache. Seit jeher beklagen Kulturkritiker, die Jugend beherrsche ihre Muttersprache nicht mehr, Anglizismen verdrängten heimische Wörter und der Genitiv liege im Sterben. Bemerkenswert ist dabei weniger der Inhalt dieser Klagen als ihre erstaunliche Beständigkeit: Ähnliche Befürchtungen lassen sich bereits in Texten aus dem 18. Jahrhundert nachweisen.
Sprachwissenschaftler sehen die Entwicklung gelassener. Sprache, so ihr Einwand, sei kein Museumsstück, das es vor jeder Berührung zu schützen gelte, sondern ein lebendiges System, das sich den Bedürfnissen seiner Sprecher anpasse. Was heute als Fehler gebrandmarkt werde, könne morgen schon zur Norm gehören – man denke nur an die zahllosen Lehnwörter aus dem Französischen, die längst niemand mehr als fremd empfindet.
Das heißt freilich nicht, dass jede Neuerung zu begrüßen wäre. Wer jedoch den Wandel an sich zum Übel erklärt, verkennt, dass ebenjene Sprache, die er zu verteidigen glaubt, selbst das Ergebnis jahrhundertelanger Veränderungen ist.`,
    q: [
      ["Qu'est-ce qui est remarquable, selon l'auteur, dans les plaintes sur le déclin de la langue ?", ["Leur constance à travers les siècles", "Leur exactitude scientifique", "Leur origine récente, liée à Internet"], 0, "… ihre erstaunliche Beständigkeit … bereits in Texten aus dem 18. Jahrhundert."],
      ["Comment les linguistes considèrent-ils la langue ?", ["Comme un système vivant qui s'adapte à ses locuteurs", "Comme un patrimoine à protéger de tout changement", "Comme une norme fixée au XVIIIe siècle"], 0, "… ein lebendiges System, das sich den Bedürfnissen seiner Sprecher anpasse."],
      ["Que reproche l'auteur à ceux qui condamnent tout changement ?", ["Ils oublient que leur langue est elle-même le fruit de changements", "Ils emploient trop d'anglicismes", "Ils refusent d'apprendre des langues étrangères"], 0, "… selbst das Ergebnis jahrhundertelanger Veränderungen ist."]
    ]
  },
  writing: {
    prompt: "Rédigez un essai sur le thème : « La traduction automatique rend-elle l'apprentissage des langues superflu ? » Développez une réflexion nuancée et personnelle.",
    words: "220 à 270", min: 220,
    tips: ["des tournures concessives soutenues (wenngleich, so … auch, gleichwohl)", "des alternatives au passif (lässt sich …, ist zu …)", "des verbes-supports et un style nominal maîtrisé", "une conclusion qui ouvre la réflexion"],
    model: `Übersetzungsmaschinen – das Ende des Sprachenlernens?
Noch vor wenigen Jahren hätte man über die Vorstellung gelacht, eine Software könne komplexe Texte in Sekundenschnelle zuverlässig übersetzen. Heute ist genau das Alltag. Es liegt daher nahe, die Frage zu stellen, ob sich die mühsame Arbeit des Sprachenlernens überhaupt noch lohnt.
Unbestreitbar ist, dass maschinelle Übersetzung vieles erleichtert. Wer im Urlaub eine Speisekarte entziffern oder eine Gebrauchsanweisung verstehen will, ist auf Fremdsprachenkenntnisse kaum noch angewiesen. Auch in der Wirtschaft lassen sich Routinetexte inzwischen weitgehend automatisiert bearbeiten.
So beeindruckend diese Fortschritte auch sein mögen, sie verdecken einen wesentlichen Punkt: Eine Sprache zu lernen heißt weit mehr, als Wörter zu ersetzen. Wer sich eine Sprache aneignet, erschließt sich zugleich eine andere Denkweise, einen anderen Humor, andere Formen der Höflichkeit. Gerade diese Zwischentöne, die ein Gespräch erst menschlich machen, sind maschinell nur schwer zu erfassen. Hinzu kommt, dass man einer Übersetzung nur dann wirklich vertrauen kann, wenn man ihre Qualität selbst zu beurteilen vermag.
Gleichwohl wäre es kurzsichtig, die neuen Werkzeuge pauschal abzulehnen. Sinnvoll eingesetzt, können sie Lernenden sogar helfen, etwa indem sie Vokabeln erklären oder Texte zugänglich machen, die sonst zu schwierig wären.
Das Sprachenlernen wird also keineswegs überflüssig; es verändert lediglich seine Funktion. Es dient künftig weniger dem bloßen Informationsaustausch als der echten Begegnung – und die lässt sich, zumindest bislang, nicht an eine Maschine delegieren.`
  },
  test: [
    ["Wenn ich das gewusst ___, wäre ich nicht gekommen.", ["hätte", "wäre", "würde"], 0],
    ["« Tu aurais pu m'appeler. »", ["Du hättest mich anrufen können.", "Du hättest mich angerufen können.", "Du konntest mich anrufen haben."], 0],
    ["Er bedauert, dass er nicht früher ___ .", ["hat reagieren können", "reagieren können hat", "können reagieren hat"], 0],
    ["Er tat so, als ___ er nichts gehört.", ["hätte", "hat", "wird"], 0],
    ["Das Problem lässt sich nicht so leicht ___ .", ["lösen", "gelöst", "zu lösen"], 0],
    ["Die Unterlagen sind bis Freitag ___ .", ["einzureichen", "eingereicht zu", "zu einreichen"], 0],
    ["« Er ist ins Fettnäpfchen getreten. » signifie :", ["Il a fait une gaffe.", "Il a eu de la chance.", "Il a tourné autour du pot."], 0],
    ["« Je croise les doigts pour toi. »", ["Ich drücke dir die Daumen.", "Ich kreuze dir die Finger.", "Ich halte dir die Hand."], 0],
    ["Das Gesetz tritt im Januar in ___ .", ["Kraft", "Macht", "Stärke"], 0],
    ["Er hat seine Dankbarkeit deutlich zum ___ gebracht.", ["Ausdruck", "Ausdrücken", "Sprechen"], 0],
    ["Ich nehme das Angebot an, ___ es sehr günstig ist.", ["zumal", "es sei denn", "gleichwohl"], 0],
    ["So schwierig die Lage auch ___, wir geben nicht auf.", ["sein mag", "mag sein", "ist sein"], 0]
  ]
};

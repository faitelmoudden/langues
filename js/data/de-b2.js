window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.B2 = {
  name: "Argumenter",
  goals: [
    "Décrire des processus et des faits avec le passif",
    "Construire des phrases complexes avec des relatives",
    "Utiliser le génitif et le registre écrit soutenu",
    "Exprimer le but, la manière et l'alternative avec les infinitives",
    "Organiser un récit grâce à l'antériorité et aux connecteurs temporels"
  ],
  lessons: [
    {
      t: "Le passif",
      g: `<p>Le <b>passif processus</b> se forme avec <em>werden</em> + participe passé. Il met l'accent sur l'action plutôt que sur son auteur : <em>Das Haus wird gebaut.</em></p>
<p>L'agent est introduit par <em>von</em> + datif (personne) ou <em>durch</em> + accusatif (moyen, intermédiaire) : <em>Das Bild wurde von Picasso gemalt.</em></p>
<ul><li>Au Perfekt, le participe de <em>werden</em> devient <b>worden</b> (et non <em>geworden</em>) : <em>Das Haus ist gebaut worden.</em></li>
<li>Avec un modal : modal + participe + <em>werden</em> : <em>Das Haus muss renoviert werden.</em></li>
<li>Passif impersonnel : <em>Hier wird nicht geraucht.</em> (Ici, on ne fume pas.)</li>
<li>Le <b>passif d'état</b> (<em>sein</em> + participe) décrit un résultat : <em>Das Fenster ist geöffnet.</em></li></ul>`,
      tb: `Temps|Forme|Exemple
Präsens|wird + participe|Der Brief wird geschrieben.
Präteritum|wurde + participe|Der Brief wurde geschrieben.
Perfekt|ist + participe + worden|Der Brief ist geschrieben worden.
Plusquamperfekt|war + participe + worden|Der Brief war geschrieben worden.
Avec modal|modal + participe + werden|Der Brief muss geschrieben werden.
Passif d'état|ist + participe|Der Brief ist geschrieben.`,
      ex: [
        ["Die Brücke wurde 1890 gebaut.", "Le pont a été construit en 1890."],
        ["Das Paket ist gestern geliefert worden.", "Le colis a été livré hier."],
        ["Die Rechnung muss bis Freitag bezahlt werden.", "La facture doit être payée d'ici vendredi."]
      ],
      v: "bauen=construire|liefern=livrer|bezahlen=payer|die Rechnung=la facture|die Brücke=le pont|erfinden=inventer|veröffentlichen=publier|renovieren=rénover",
      x: [
        ["Das Auto ___ gerade repariert. (passif présent)", "wird", "Passif présent : wird + participe."],
        ["Amerika ___ 1492 von Kolumbus entdeckt.", ["wurde", "wird", "ist worden"], 0, "Fait historique : passif au prétérit, wurde."],
        ["Das Museum ist letztes Jahr renoviert ___ . (Perfekt passif)", "worden", "Au passif, le participe de werden est worden."],
        ["Die Arbeit muss heute ___ .", ["erledigt werden", "erledigt worden", "werden erledigt"], 0, "Modal + participe + werden."]
      ]
    },
    {
      t: "Les propositions relatives",
      g: `<p>Le pronom relatif ressemble à l'article défini, sauf au <b>datif pluriel</b> (<em>denen</em>) et au <b>génitif</b> (<em>dessen, deren</em>).</p>
<ul><li>Son <b>genre et son nombre</b> viennent de l'antécédent.</li>
<li>Son <b>cas</b> dépend de sa fonction dans la relative.</li>
<li>Le verbe conjugué va <b>à la fin</b>, et la relative est encadrée par des virgules.</li></ul>
<p>Une préposition se place devant le pronom : <em>der Freund, <b>mit dem</b> ich spiele</em>. Pour un lieu, on peut utiliser <em>wo</em>. Après <em>alles, etwas, nichts, das</em> ou un superlatif neutre, on emploie <em>was</em> : <em>Das ist alles, was ich weiß.</em></p>`,
      tb: `|Masculin|Féminin|Neutre|Pluriel
Nominatif|der|die|das|die
Accusatif|den|die|das|die
Datif|dem|der|dem|<b>denen</b>
Génitif|<b>dessen</b>|<b>deren</b>|<b>dessen</b>|<b>deren</b>`,
      ex: [
        ["Der Mann, der dort steht, ist mein Chef.", "L'homme qui se tient là-bas est mon chef."],
        ["Die Kollegin, mit der ich arbeite, kommt aus Wien.", "La collègue avec qui je travaille vient de Vienne."],
        ["Das ist alles, was ich weiß.", "C'est tout ce que je sais."]
      ],
      v: "der Chef=le chef, le patron|die Kollegin=la collègue|die Nachbarin=la voisine|der Roman=le roman|das Viertel=le quartier|empfehlen=recommander|leihen=prêter|vertrauen=faire confiance",
      x: [
        ["Das ist der Film, ___ ich dir empfohlen habe.", ["den", "der", "dem"], 0, "der Film, COD dans la relative → accusatif : den."],
        ["Die Leute, ___ ich geholfen habe, waren dankbar.", ["denen", "die", "den"], 0, "helfen + datif ; pluriel → denen."],
        ["Die Autorin, ___ Roman ich lese, wohnt in Zürich. (génitif)", "deren", "Antécédent féminin, génitif : deren."],
        ["Er hat nichts gesagt, ___ ich nicht schon wusste.", "was", "Après nichts, on emploie was."]
      ]
    },
    {
      t: "Le génitif et ses prépositions",
      g: `<p>Le <b>génitif</b> exprime l'appartenance : <em>das Auto meines Vaters</em> (la voiture de mon père). Avec les noms propres : <em>Annas Buch</em>.</p>
<p>Au masculin et au neutre, l'article devient <em>des / eines</em> et le nom prend <b>-s</b> ou <b>-es</b> (surtout pour les mots d'une syllabe) : <em>des Mannes, des Kindes, des Autos</em>.</p>
<p>Prépositions suivies du génitif : <em>wegen</em> (à cause de), <em>trotz</em> (malgré), <em>während</em> (pendant), <em>statt / anstatt</em> (au lieu de), <em>innerhalb / außerhalb</em> (à l'intérieur / à l'extérieur de), <em>aufgrund</em> (en raison de).</p>
<p>À l'oral, on entend souvent <em>von</em> + datif ou <em>wegen</em> + datif, mais l'écrit soutenu exige le génitif.</p>`,
      tb: [`|Masculin|Féminin|Neutre|Pluriel
Défini|des Mannes|der Frau|des Kindes|der Kinder
Indéfini|eines Mannes|einer Frau|eines Kindes|–
Possessif|meines Vaters|meiner Mutter|meines Hauses|meiner Eltern`,
`Préposition|Sens|Exemple
wegen|à cause de|wegen des Regens
trotz|malgré|trotz der Kälte
während|pendant|während des Urlaubs
statt|au lieu de|statt eines Briefes
innerhalb|en l'espace de, à l'intérieur de|innerhalb einer Woche`],
      ex: [
        ["Wegen des Streiks fahren heute keine Züge.", "À cause de la grève, aucun train ne circule aujourd'hui."],
        ["Trotz des schlechten Wetters haben wir gegrillt.", "Malgré le mauvais temps, nous avons fait un barbecue."],
        ["Das ist das Haus meiner Großeltern.", "C'est la maison de mes grands-parents."]
      ],
      v: "der Streik=la grève|der Regen=la pluie|die Kälte=le froid|die Großeltern=les grands-parents|die Verspätung=le retard|die Sitzung=la réunion|trotz=malgré|wegen=à cause de",
      x: [
        ["Wegen ___ Verspätung haben wir den Anschluss verpasst.", ["der", "die", "des"], 0, "die Verspätung → génitif féminin : der."],
        ["Während ___ Sitzung darf man nicht telefonieren. (article défini)", "der", "die Sitzung → génitif : der Sitzung."],
        ["Trotz ___ Regens gingen sie spazieren.", ["des", "dem", "den"], 0, "der Regen → génitif : des Regens."],
        ["Das ist das Fahrrad ___ Bruders. (mon)", "meines", "der Bruder → génitif : meines Bruders."]
      ]
    },
    {
      t: "L'infinitive : zu, um … zu, ohne … zu, statt … zu",
      g: `<p>Après de nombreux verbes, adjectifs et noms, on emploie <em>zu</em> + infinitif en fin de phrase : <em>Ich habe vergessen, dich <b>anzurufen</b>. Es ist wichtig, pünktlich <b>zu sein</b>.</em></p>
<ul><li>Avec un verbe séparable, <em>zu</em> s'intercale : <em>anzurufen, aufzustehen</em>.</li>
<li>Pas de <em>zu</em> après les modaux, <em>werden, lassen</em>, ni après <em>sehen</em> et <em>hören</em>.</li></ul>
<p><em>um … zu</em> exprime le <b>but</b> quand le sujet est le même ; si les sujets sont différents, on utilise <em>damit</em> + verbe à la fin. <em>ohne … zu</em> = sans ; <em>(an)statt … zu</em> = au lieu de.</p>`,
      tb: `Construction|Sens|Exemple
zu + infinitif|de + infinitif|Ich versuche, ruhig zu bleiben.
um … zu|pour (même sujet)|Ich spare, um ein Auto zu kaufen.
damit + verbe final|pour que (sujets différents)|Ich spreche langsam, damit du mich verstehst.
ohne … zu|sans + infinitif|Er ging, ohne sich zu verabschieden.
statt … zu|au lieu de|Statt zu lernen, spielt er.`,
      ex: [
        ["Ich habe keine Lust, heute zu kochen.", "Je n'ai pas envie de cuisiner aujourd'hui."],
        ["Sie lernt Deutsch, um in Wien zu studieren.", "Elle apprend l'allemand pour étudier à Vienne."],
        ["Er ist gegangen, ohne die Rechnung zu bezahlen.", "Il est parti sans payer l'addition."]
      ],
      v: "versuchen=essayer|vergessen=oublier|vorhaben=avoir l'intention de, prévoir|sparen=économiser|sich verabschieden=prendre congé|die Lust=l'envie|erlauben=permettre|beschließen=décider",
      x: [
        ["Vergiss nicht, mich ___ ! (anrufen)", "anzurufen", "Verbe séparable : zu s'intercale → anzurufen."],
        ["Ich gehe in die Bibliothek, ___ in Ruhe zu arbeiten.", ["um", "damit", "ohne"], 0, "But, même sujet : um … zu."],
        ["Ich erkläre es dir noch einmal, ___ du es verstehst.", ["damit", "um", "statt"], 0, "Sujets différents (ich / du) : damit."],
        ["Ich habe vor, nächstes Jahr nach Kanada ___ . (auswandern)", "auszuwandern", "vorhaben + zu ; verbe séparable → auszuwandern."]
      ]
    },
    {
      t: "Le plus-que-parfait et les connecteurs temporels",
      g: `<p>Le <b>Plusquamperfekt</b> (<em>hatte / war</em> + participe) exprime une action <b>antérieure</b> à une autre action passée : <em>Als wir ankamen, war der Zug schon abgefahren.</em></p>
<p>Après <em>nachdem</em> (après que), on met le plus-que-parfait dans la subordonnée et le prétérit (ou le Perfekt) dans la principale : <em>Nachdem er gegessen hatte, ging er spazieren.</em></p>
<p>Autres connecteurs (verbe à la fin) : <em>bevor</em> (avant que / de), <em>während</em> (pendant que), <em>seitdem</em> (depuis que), <em>sobald</em> (dès que), <em>bis</em> (jusqu'à ce que).</p>`,
      tb: `Connecteur|Sens|Exemple
nachdem|après que|Nachdem er gegessen hatte, ging er spazieren.
bevor|avant que, avant de|Bevor ich ins Bett gehe, lese ich.
während|pendant que|Während ich koche, hört sie Musik.
seitdem|depuis que|Seitdem sie in Berlin wohnt, ist sie glücklicher.
sobald|dès que|Sobald ich Zeit habe, rufe ich dich an.
bis|jusqu'à ce que|Warte, bis ich zurückkomme.`,
      ex: [
        ["Als wir am Bahnhof ankamen, war der Zug schon abgefahren.", "Quand nous sommes arrivés à la gare, le train était déjà parti."],
        ["Nachdem sie das Studium beendet hatte, zog sie nach Hamburg.", "Après avoir terminé ses études, elle a déménagé à Hambourg."],
        ["Sobald es aufhört zu regnen, gehen wir los.", "Dès qu'il arrête de pleuvoir, nous partons."]
      ],
      v: "ankommen=arriver|beenden=terminer|das Studium=les études|umziehen=déménager|der Bahnhof=la gare|losgehen=partir, se mettre en route|aufhören=arrêter, cesser|vorher=auparavant",
      x: [
        ["Nachdem er den Brief geschrieben ___, brachte er ihn zur Post.", ["hatte", "hat", "war"], 0, "Antériorité : plus-que-parfait ; schreiben se construit avec haben."],
        ["Als ich ankam, ___ der Film schon begonnen. (Plusquamperfekt)", "hatte", "beginnen se construit avec haben → hatte begonnen."],
        ["(Avant de prendre le petit-déjeuner, je me douche.) ___ ich frühstücke, dusche ich.", ["Bevor", "Nachdem", "Seitdem"], 0, "bevor = avant que / avant de."],
        ["Wir waren schon nach Hause ___, als es zu regnen begann. (gehen)", "gegangen", "gehen → sein + gegangen."]
      ]
    }
  ],
  reading: {
    title: "Homeoffice: Fluch oder Segen?",
    text: `Seit der Pandemie arbeiten Millionen Deutsche zumindest teilweise von zu Hause aus. Was zunächst als Notlösung eingeführt wurde, ist für viele inzwischen zur Normalität geworden. Laut Umfragen möchten die meisten Beschäftigten nicht mehr vollständig ins Büro zurückkehren.
Die Vorteile liegen auf der Hand: Der lange Arbeitsweg entfällt, man spart Zeit und Geld und kann Beruf und Familie leichter miteinander verbinden. Viele berichten außerdem, dass sie sich zu Hause besser konzentrieren können, weil sie nicht ständig von Kollegen unterbrochen werden.
Trotz dieser Vorteile gibt es auch Kritik. Wer allein in seiner Wohnung arbeitet, fühlt sich schneller isoliert, und die Grenze zwischen Arbeit und Freizeit verschwimmt. Experten empfehlen daher, feste Arbeitszeiten einzuhalten und einen eigenen Arbeitsplatz einzurichten, um abends wirklich abschalten zu können.`,
    q: [
      ["Selon le texte, que souhaitent la plupart des salariés ?", ["Ne plus revenir au bureau à temps plein", "Travailler uniquement au bureau", "Travailler moins d'heures"], 0, "… möchten die meisten Beschäftigten nicht mehr vollständig ins Büro zurückkehren."],
      ["Pourquoi certains se concentrent-ils mieux chez eux ?", ["Ils ne sont pas sans cesse interrompus par leurs collègues", "Leur logement est plus calme que la ville", "Ils travaillent la nuit"], 0, "… weil sie nicht ständig von Kollegen unterbrochen werden."],
      ["Que recommandent les experts ?", ["Des horaires fixes et un espace de travail dédié", "Revenir au bureau deux jours par semaine", "Faire des pauses toutes les heures"], 0, "… feste Arbeitszeiten einzuhalten und einen eigenen Arbeitsplatz einzurichten."]
    ]
  },
  writing: {
    prompt: "Rédigez une contribution argumentée pour un forum en ligne : « Faut-il interdire les voitures dans le centre-ville ? » Présentez des arguments pour et contre, puis donnez votre avis.",
    words: "130 à 160", min: 130,
    tips: ["des connecteurs : einerseits … andererseits, außerdem, trotzdem, deshalb", "le passif (Es wird oft diskutiert, ob …)", "des relatives et des infinitives (um … zu)", "une conclusion claire : Meiner Meinung nach …"],
    model: `Autofreie Innenstädte – eine gute Idee?
In vielen europäischen Städten wird darüber diskutiert, ob Autos aus dem Zentrum verbannt werden sollten. Diese Frage betrifft nicht nur Autofahrer, sondern alle Bewohner.
Einerseits sprechen viele Argumente für ein Verbot. Die Luft wäre sauberer, es gäbe weniger Lärm, und die Straßen könnten in Fußgängerzonen, Radwege oder Grünflächen umgewandelt werden. Außerdem würden die Menschen, die im Zentrum wohnen, deutlich ruhiger leben.
Andererseits darf man die Nachteile nicht vergessen. Ältere oder behinderte Menschen, die auf das Auto angewiesen sind, hätten es schwerer, und viele Geschäfte befürchten, Kunden zu verlieren. Ein Verbot ist außerdem nur sinnvoll, wenn der öffentliche Nahverkehr gut ausgebaut ist.
Meiner Meinung nach sollte man die Autos schrittweise aus der Innenstadt verdrängen. Gleichzeitig müssen Busse und Bahnen günstiger und zuverlässiger werden, damit niemand benachteiligt wird.`
  },
  test: [
    ["Das Rathaus ___ im 16. Jahrhundert gebaut.", ["wurde", "wird worden", "hat"], 0],
    ["Die Fenster sind gestern geputzt ___ .", ["worden", "geworden", "werden"], 0],
    ["Das Formular muss bis Montag ausgefüllt ___ .", ["werden", "worden", "wird"], 0],
    ["Die Kinder, ___ wir das Spiel geschenkt haben, freuen sich.", ["denen", "die", "deren"], 0],
    ["Der Kollege, ___ Frau Ärztin ist, heißt Ben.", ["dessen", "deren", "dem"], 0],
    ["Das ist das Beste, ___ ich je gegessen habe.", ["was", "das", "dem"], 0],
    ["(Malgré la pluie, le concert a eu lieu.) ___ des Regens fand das Konzert statt.", ["Trotz", "Wegen", "Statt"], 0],
    ["Während ___ Ferien arbeitet sie in einem Hotel. (die Ferien, pluriel)", ["der", "den", "die"], 0],
    ["Ich habe vergessen, die Tür ___ .", ["abzuschließen", "zu abschließen", "abschließen zu"], 0],
    ["Er spart Geld, ___ eine Reise zu machen.", ["um", "damit", "ohne"], 0],
    ["Nachdem sie gegessen ___, gingen sie ins Kino.", ["hatten", "haben", "waren"], 0],
    ["Als wir ankamen, ___ die Vorstellung schon angefangen.", ["hatte", "war", "hat"], 0]
  ]
};

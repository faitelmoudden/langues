window.COURSE = window.COURSE || { de: {}, es: {} };
COURSE.de.B1 = {
  name: "Raconter et expliquer",
  goals: [
    "Expliquer, justifier et donner son opinion avec des subordonnées",
    "Raconter une histoire au prétérit",
    "Décrire précisément personnes et objets (déclinaison de l'adjectif)",
    "Situer et déplacer des objets dans l'espace",
    "Formuler hypothèses, souhaits, conseils et demandes polies"
  ],
  lessons: [
    {
      t: "Les subordonnées : weil, dass, wenn, ob, als",
      g: `<p>Dans une proposition subordonnée, le <b>verbe conjugué se place à la fin</b>. Une virgule sépare toujours la principale de la subordonnée.</p>
<p><em>Ich bleibe zu Hause, weil ich krank <b>bin</b>.</em></p>
<ul><li>Verbe séparable : il se « ressoude » à la fin : <em>…, weil ich früh <b>aufstehe</b>.</em></li>
<li>Modal + infinitif : le modal conjugué est tout à la fin : <em>…, dass er morgen kommen <b>kann</b>.</em></li>
<li>Si la subordonnée est en tête, la principale commence par le verbe : <em>Wenn es regnet, <b>bleibe</b> ich zu Hause.</em></li></ul>
<p><em>wenn</em> s'utilise pour une condition, une habitude ou le futur ; <em>als</em> pour un fait unique dans le passé. Ne confondez pas <em>weil</em> (verbe à la fin) et <em>denn</em> (coordination, verbe en 2<sup>e</sup> position) : <em>…, denn ich bin krank.</em></p>`,
      tb: `Conjonction|Sens|Exemple
weil|parce que|Ich bleibe zu Hause, weil ich krank bin.
dass|que|Ich glaube, dass er recht hat.
wenn|si, quand (habitude, futur)|Wenn ich Zeit habe, lese ich.
ob|si (question indirecte)|Weißt du, ob sie kommt?
als|quand (fait unique passé)|Als ich klein war, wohnte ich in Bonn.`,
      ex: [
        ["Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.", "J'apprends l'allemand parce que je voudrais travailler à Berlin."],
        ["Wenn das Wetter schön ist, gehen wir spazieren.", "S'il fait beau, nous allons nous promener."],
        ["Ich weiß nicht, ob der Laden heute geöffnet ist.", "Je ne sais pas si le magasin est ouvert aujourd'hui."]
      ],
      v: "glauben=croire|wissen=savoir|hoffen=espérer|krank=malade|der Grund=la raison|recht haben=avoir raison|spazieren gehen=se promener|geöffnet=ouvert",
      x: [
        ["Quelle phrase est correcte ?", ["Er sagt, dass er morgen kommt.", "Er sagt, dass er kommt morgen.", "Er sagt, dass kommt er morgen."], 0, "Dans la subordonnée, le verbe conjugué est à la fin."],
        ["Ich frage mich, ___ er die Wahrheit sagt. (si)", "ob", "Question indirecte : ob."],
        ["___ ich ein Kind war, habe ich in Hamburg gewohnt.", ["Als", "Wenn", "Ob"], 0, "Période unique dans le passé : als."],
        ["Wenn ich Zeit habe, ___ ich ins Kino. (gehen)", "gehe", "Après la subordonnée, la principale commence par le verbe."]
      ]
    },
    {
      t: "Le prétérit (Präteritum)",
      g: `<p>Le <b>Präteritum</b> est le temps du récit écrit (romans, contes, articles). À l'oral, on l'emploie surtout pour <em>sein, haben</em>, les verbes de modalité et <em>es gibt</em> (<em>es gab</em>).</p>
<ul><li>Verbes faibles : radical + <em>-te</em> + terminaison : <em>ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten</em>.</li>
<li>Verbes forts : changement de voyelle, <b>sans terminaison</b> à <em>ich</em> et <em>er</em> : <em>ich ging, er kam, sie sah</em>.</li>
<li>Verbes mixtes : changement de voyelle + <em>-te</em> : <em>denken → dachte, bringen → brachte, wissen → wusste, kennen → kannte</em>.</li></ul>
<p>Au prétérit, <em>ich</em> et <em>er/sie/es</em> ont toujours la même forme.</p>`,
      tb: `Infinitif|ich / er|wir / sie|Perfekt
sein|war|waren|ist gewesen
haben|hatte|hatten|hat gehabt
machen|machte|machten|hat gemacht
gehen|ging|gingen|ist gegangen
kommen|kam|kamen|ist gekommen
sehen|sah|sahen|hat gesehen
können|konnte|konnten|hat gekonnt
denken|dachte|dachten|hat gedacht`,
      ex: [
        ["Es war einmal ein armer Müller.", "Il était une fois un pauvre meunier."],
        ["Gestern hatte ich keine Zeit.", "Hier, je n'avais pas le temps."],
        ["Sie kam spät nach Hause und ging sofort ins Bett.", "Elle rentra tard et alla aussitôt se coucher."]
      ],
      v: "einmal=une fois, autrefois|plötzlich=soudain|sofort=immédiatement|damals=à l'époque|die Geschichte=l'histoire|erzählen=raconter|der König=le roi|das Märchen=le conte",
      x: [
        ["Als Kind ___ ich oft krank. (sein, prétérit)", "war", "sein → ich war."],
        ["Prétérit de « gehen » (er) :", ["ging", "gehte", "gang"], 0, "gehen est fort : er ging."],
        ["Wir ___ keine Zeit. (haben, prétérit)", "hatten", "haben → wir hatten."],
        ["Prétérit de « denken » (ich) :", ["dachte", "denkte", "dankte"], 0, "Verbe mixte : denken → dachte."]
      ]
    },
    {
      t: "La déclinaison de l'adjectif épithète",
      g: `<p>Placé devant un nom, l'adjectif prend une terminaison qui dépend de l'article, du genre, du nombre et du cas.</p>
<ul><li><b>Après l'article défini</b> (<em>der, die, das, dieser…</em>) : <em>-e</em> au nominatif singulier et à l'accusatif féminin et neutre ; <em>-en</em> partout ailleurs.</li>
<li><b>Après ein, kein, mein…</b> : quand l'article ne montre pas le genre, c'est l'adjectif qui le montre : <em>ein großer Mann, ein kleines Kind</em>.</li>
<li><b>Sans article</b> : l'adjectif prend les terminaisons de l'article défini : <em>kalter Kaffee, frische Milch, kaltes Wasser</em>.</li></ul>`,
      tb: [`Après der / die / das|Masculin|Féminin|Neutre|Pluriel
Nominatif|der alte Mann|die alte Frau|das alte Haus|die alten Häuser
Accusatif|den alten Mann|die alte Frau|das alte Haus|die alten Häuser
Datif|dem alten Mann|der alten Frau|dem alten Haus|den alten Häusern`,
`Après ein / kein|Masculin|Féminin|Neutre|Pluriel (keine)
Nominatif|ein alter Mann|eine alte Frau|ein altes Haus|keine alten Häuser
Accusatif|einen alten Mann|eine alte Frau|ein altes Haus|keine alten Häuser
Datif|einem alten Mann|einer alten Frau|einem alten Haus|keinen alten Häusern`],
      ex: [
        ["Ich habe einen neuen Job.", "J'ai un nouveau travail."],
        ["Die kleine Katze schläft auf dem roten Sofa.", "Le petit chat dort sur le canapé rouge."],
        ["Wir trinken gern kalten Orangensaft.", "Nous aimons boire du jus d'orange froid."]
      ],
      v: "neu=nouveau, neuf|rot=rouge|schön=beau|frisch=frais|kalt=froid|warm=chaud|bequem=confortable|das Sofa=le canapé",
      x: [
        ["Das ist ein ___ Auto. (neu)", "neues", "ein (neutre, nominatif) ne montre pas le genre → neues."],
        ["Ich sehe den ___ Hund.", ["kleinen", "kleine", "kleiner"], 0, "Après den (accusatif masculin) : -en."],
        ["Sie wohnt in einer ___ Wohnung. (schön)", "schönen", "Datif féminin après einer : -en."],
        ["Ich trinke gern ___ Kaffee.", ["heißen", "heiße", "heißes"], 0, "Sans article, accusatif masculin : -en (comme den)."]
      ]
    },
    {
      t: "Les prépositions mixtes (Wechselpräpositionen)",
      g: `<p>Neuf prépositions se construisent avec l'accusatif <b>ou</b> le datif : <em>in, an, auf, über, unter, vor, hinter, neben, zwischen</em>.</p>
<ul><li><b>Wohin ?</b> (où va-t-on ? changement de lieu) → <b>accusatif</b> : <em>Ich lege das Buch auf den Tisch.</em></li>
<li><b>Wo ?</b> (où est-on ? position) → <b>datif</b> : <em>Das Buch liegt auf dem Tisch.</em></li></ul>
<p>Des couples de verbes vont avec cette distinction : <em>legen / liegen</em> (poser à plat / être posé), <em>stellen / stehen</em> (poser debout / être debout), <em>setzen / sitzen</em>, <em>hängen</em> (prétérit <em>hängte</em> = accrocher ; <em>hing</em> = être accroché).</p>
<p>Contractions : <em>in dem → im, in das → ins, an dem → am, an das → ans</em>.</p>`,
      tb: `Question|Cas|Verbes|Exemple
Wohin ? (direction)|accusatif|stellen, legen, setzen, hängen (hängte)|Ich lege das Buch auf den Tisch.
Wo ? (position)|datif|stehen, liegen, sitzen, hängen (hing)|Das Buch liegt auf dem Tisch.
Wohin ?|accusatif|gehen, fahren|Wir gehen ins Kino.
Wo ?|datif|sein, bleiben|Wir sind im Kino.`,
      ex: [
        ["Ich hänge das Bild an die Wand.", "J'accroche le tableau au mur."],
        ["Das Bild hängt an der Wand.", "Le tableau est accroché au mur."],
        ["Die Katze springt auf das Sofa.", "Le chat saute sur le canapé."]
      ],
      v: "legen=poser (à plat)|liegen=être posé (à plat)|stellen=poser (debout)|stehen=être debout, se trouver|hängen=accrocher, être accroché|die Wand=le mur|das Regal=l'étagère|zwischen=entre",
      x: [
        ["Ich stelle die Vase auf ___ Tisch.", ["den", "dem", "der"], 0, "Wohin ? → accusatif : auf den Tisch."],
        ["Die Vase steht auf ___ Tisch.", ["dem", "den", "das"], 0, "Wo ? → datif : auf dem Tisch."],
        ["Wir gehen heute Abend ___ Theater. (in + das)", "ins", "Direction : in das = ins."],
        ["Der Schlüssel ___ unter der Zeitung. (liegen)", "liegt", "Position : liegen + datif."]
      ]
    },
    {
      t: "Le subjonctif II (Konjunktiv II) présent",
      g: `<p>Le <b>Konjunktiv II</b> exprime l'hypothèse, le souhait irréel, la politesse et le conseil. Il correspond souvent au conditionnel français.</p>
<p>Forme la plus courante : <em>würde</em> + infinitif : <em>Ich würde gern reisen.</em></p>
<p>Formes propres très fréquentes : <em>wäre</em> (sein), <em>hätte</em> (haben), <em>könnte, müsste, dürfte</em> et <em>sollte</em> (sans Umlaut).</p>
<ul><li>Hypothèse : <em>Wenn ich Zeit hätte, würde ich mehr Sport machen.</em></li>
<li>Politesse : <em>Könnten Sie mir helfen?</em></li>
<li>Conseil : <em>Du solltest mehr schlafen.</em></li>
<li>Souhait : <em>Wenn ich doch reich wäre!</em></li></ul>`,
      tb: `Pronom|sein|haben|können|werden → würde
ich|wäre|hätte|könnte|würde
du|wärst|hättest|könntest|würdest
er / sie / es|wäre|hätte|könnte|würde
wir|wären|hätten|könnten|würden
ihr|wärt|hättet|könntet|würdet
sie / Sie|wären|hätten|könnten|würden`,
      ex: [
        ["Wenn ich mehr Geld hätte, würde ich eine Weltreise machen.", "Si j'avais plus d'argent, je ferais le tour du monde."],
        ["Könnten Sie bitte das Fenster schließen?", "Pourriez-vous fermer la fenêtre, s'il vous plaît ?"],
        ["Du solltest mehr Wasser trinken.", "Tu devrais boire plus d'eau."]
      ],
      v: "das Geld=l'argent|reich=riche|die Weltreise=le tour du monde|schließen=fermer|der Rat=le conseil|der Wunsch=le souhait|gern=volontiers|vielleicht=peut-être",
      x: [
        ["Wenn ich Zeit ___, würde ich dich besuchen. (haben)", "hätte", "haben → Konjunktiv II : ich hätte."],
        ["___ Sie mir bitte helfen?", ["Könnten", "Konnten", "Können würden"], 0, "Demande polie : Könnten Sie … ?"],
        ["Wenn ich du ___, würde ich das nicht machen. (sein)", "wäre", "sein → ich wäre."],
        ["Conseil : « Tu devrais dormir plus. »", ["Du solltest mehr schlafen.", "Du sollst mehr schlafen.", "Du würdest mehr schlafen."], 0, "Conseil : sollte au Konjunktiv II ; du sollst exprime un ordre."]
      ]
    }
  ],
  reading: {
    title: "Mein Umzug nach Leipzig",
    text: `Vor zwei Jahren bin ich von Lyon nach Leipzig gezogen, weil ich dort eine Stelle als Ingenieurin bekommen habe. Am Anfang war alles schwierig: Ich verstand die Leute kaum, wenn sie schnell sprachen, und die Bürokratie war kompliziert.
Zum Glück hatte ich eine sehr nette Kollegin, Anke. Sie half mir, eine kleine Wohnung in einem ruhigen Viertel zu finden, und zeigte mir die schönsten Ecken der Stadt. Außerdem besuchte ich jeden Abend einen Deutschkurs.
Heute fühle ich mich in Leipzig zu Hause. Wenn ich an meine ersten Wochen denke, muss ich lachen. Trotzdem vermisse ich manchmal das französische Brot. Wenn ich könnte, würde ich eine Bäckerei aus Lyon mitbringen!`,
    q: [
      ["Pourquoi l'autrice a-t-elle déménagé à Leipzig ?", ["Pour un poste d'ingénieure", "Pour ses études", "Pour rejoindre sa famille"], 0, "… weil ich dort eine Stelle als Ingenieurin bekommen habe."],
      ["Comment Anke l'a-t-elle aidée ?", ["Elle l'a aidée à trouver un appartement", "Elle lui a donné des cours d'allemand", "Elle lui a prêté de l'argent"], 0, "Sie half mir, eine kleine Wohnung … zu finden."],
      ["Que lui manque-t-il parfois ?", ["Le pain français", "Ses collègues lyonnais", "Le calme de Lyon"], 0, "Trotzdem vermisse ich manchmal das französische Brot."]
    ]
  },
  writing: {
    prompt: "Écrivez un e-mail à un ami germanophone : vous lui donnez des conseils pour apprendre une langue étrangère et vous racontez votre propre expérience.",
    words: "100 à 120", min: 100,
    tips: ["des subordonnées avec weil, dass, wenn", "le Konjunktiv II pour conseiller (du solltest …, an deiner Stelle würde ich …)", "le prétérit ou le Perfekt pour raconter", "des adjectifs bien déclinés"],
    model: `Lieber Max,
danke für deine Mail! Du schreibst, dass du Spanisch lernen möchtest – super Idee! Ich gebe dir gern ein paar Tipps.
An deiner Stelle würde ich jeden Tag ein bisschen lernen, auch wenn es nur zehn Minuten sind. Du solltest außerdem spanische Serien mit Untertiteln anschauen, weil man so die Aussprache gut lernt. Wenn du die Möglichkeit hast, such dir einen Tandempartner.
Als ich Deutsch gelernt habe, war ich am Anfang sehr frustriert, weil ich fast nichts verstand. Aber nach ein paar Monaten konnte ich schon einfache Gespräche führen. Das Wichtigste ist, keine Angst vor Fehlern zu haben!
Viel Erfolg und liebe Grüße
Sophie`
  },
  test: [
    ["Ich bleibe zu Hause, weil ich krank ___ .", ["bin", "sein", "ist"], 0],
    ["Weißt du, ___ der Zug pünktlich ist?", ["ob", "wenn", "als"], 0],
    ["___ ich jung war, spielte ich Klavier.", ["Als", "Wenn", "Ob"], 0],
    ["Prétérit de « kommen » (sie, singulier) :", ["kam", "kommte", "kamte"], 0],
    ["Gestern ___ ich keine Lust auszugehen.", ["hatte", "habte", "hätte gehabt"], 0],
    ["Er trägt einen ___ Mantel.", ["schwarzen", "schwarze", "schwarzer"], 0],
    ["Das ist ein ___ Problem.", ["großes", "großer", "großen"], 0],
    ["Ich hänge die Jacke in ___ Schrank.", ["den", "dem", "der"], 0],
    ["Die Kinder spielen in ___ Garten.", ["dem", "den", "das"], 0],
    ["Wenn ich reich ___, würde ich ein Haus kaufen.", ["wäre", "war", "bin"], 0],
    ["Choisissez la formule la plus polie :", ["Könnten Sie mir bitte helfen?", "Helfen Sie mir!", "Sie können mir helfen."], 0],
    ["Ich hoffe, dass er mich bald ___ . (anrufen)", ["anruft", "ruft an", "anrufen"], 0]
  ]
};

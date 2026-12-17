// Among Words – Inhalte: Stilmittel, Aufgaben-Daten, Schul-Map
// d=Definition, w=Wirkung, s=wo begegnet's dir, t=Satzhilfe, c=Kategorie, l=Level (1 leicht, 2 mittel, 3 schwer), ex=Beispiele
const SM={
// ---------- Bildliche Sprache ----------
Metapher:{l:1,c:"Bildliche Sprache",d:"Ein Wort wird bildhaft in einem anderen Zusammenhang verwendet – wie ein Vergleich, aber ohne „wie“.",w:"anschaulich, bildhaft, regt die Fantasie an",s:"Songtexte, Gedichte, Alltagssprache („Rabeneltern“, „Flaschenhals“).",t:"„[Ding] ist ein [Bild]“ – z. B. „Die Schule ist ein …“",ex:["Mein Zimmer ist ein Schlachtfeld.","Er hat ein Herz aus Stein.","Die Kantine ist ein Ameisenhaufen.","Unser Lehrer ist ein wandelndes Lexikon.","Sie ist der Fels in unserer Mannschaft."]},
Vergleich:{l:1,c:"Bildliche Sprache",d:"Zwei Dinge werden über eine Gemeinsamkeit verbunden – mit „wie“ oder „als“.",w:"veranschaulicht, macht Unbekanntes verständlich",s:"Erzählungen und Sportkommentare.",t:"„… wie ein …“ oder „… als …“",ex:["Er schläft wie ein Murmeltier.","Mein Handy ist langsam wie eine Schnecke.","Sie ist schneller als der Wind.","Der Kuchen ist hart wie Beton.","Er grinst wie ein Honigkuchenpferd."]},
Personifikation:{l:1,c:"Bildliche Sprache",d:"Dinge, Tiere oder Begriffe bekommen menschliche Eigenschaften oder Handlungen.",w:"lebendig, anschaulich, emotional",s:"Kindergeschichten, Gedichte, Werbung („das Auto, das mitdenkt“).",t:"Ein Ding tut etwas Menschliches: „Mein Wecker …“",ex:["Mein Wecker schreit mich an.","Die Zeit rennt davon.","Der Computer hat heute keine Lust.","Der Wind heult ums Schulhaus.","Das Handy ruft nach mir."]},
Metonymie:{l:3,c:"Bildliche Sprache",d:"Ein Wort wird durch ein anderes ersetzt, das sachlich dazugehört – z. B. der Ort für die Menschen dort oder das Gefäß für den Inhalt.",w:"kürzer, lebendiger, oft umgangssprachlich",s:"Nachrichten („Wien beschließt …“), Alltagssprache.",t:"Ort statt Leute, Gefäß statt Inhalt, Autor statt Buch",ex:["Ganz Wien feiert den Sieg.","Das ganze Klassenzimmer lacht.","Ich lese gerade Kafka.","Er hat den ganzen Teller aufgegessen.","Die Direktion hat entschieden."]},
Symbol:{l:3,c:"Bildliche Sprache",d:"Ein Ding oder eine Farbe steht als Sinnbild für eine allgemeine Idee.",w:"verdichtet eine große Idee in ein einfaches Bild",s:"Flaggen, Logos, Gedichte, Filme.",t:"„[Ding] steht für [Idee]“",ex:["Das Herz steht für Liebe.","Ein Kleeblatt steht für Glück.","Eine weiße Fahne steht für Aufgeben.","Eine Krone steht für Macht.","Grün steht für Hoffnung."]},
// ---------- Wiederholung & Klang ----------
Alliteration:{l:1,c:"Wiederholung & Klang",d:"Mehrere Wörter hintereinander beginnen mit dem gleichen Anfangslaut.",w:"klingt gut, ist einprägsam",s:"Werbeslogans, Markennamen, Redewendungen.",t:"Wörter mit gleichem Anfangslaut: „P…, P…, P…“",ex:["Pizza, Pasta, Partyspaß!","Bunte Bälle bringen Begeisterung.","Wilde Wellen werfen Wasser.","Kalter Kakao, knusprige Kekse.","Super Sonntag, sonnige Stimmung."]},
Anapher:{l:1,c:"Wiederholung & Klang",d:"Dasselbe Wort steht am Anfang mehrerer Sätze oder Satzteile.",w:"eindringlich, verstärkend, gibt Rhythmus",s:"Reden, z. B. die Wahlrede für den Klassensprecher.",t:"„Ich will …, ich will …, ich will …“",ex:["Ich will schlafen. Ich will essen. Ich will Ferien.","Ohne Handy kein Chat, ohne Handy keine Musik, ohne Handy kein Leben.","Jeder kann es, jeder schafft es.","Nie wieder Montag, nie wieder Mathe-Test!","Wir kämpfen, wir laufen, wir gewinnen."]},
Epipher:{l:2,c:"Wiederholung & Klang",d:"Dasselbe Wort steht am Ende mehrerer Sätze oder Satzteile.",w:"betont das Schlusswort, bleibt im Kopf",s:"Reden und Liedrefrains.",t:"„… will Pizza, … will Pizza, alle wollen Pizza.“",ex:["Ich esse Pizza, du isst Pizza, wir alle essen Pizza.","Er wartet auf Ferien, sie wartet auf Ferien, die ganze Klasse wartet auf Ferien.","Das Handy ist weg, der Akku ist weg, meine Laune ist weg.","Was du willst, ist Ruhe. Was ich brauche, ist Ruhe.","Draußen ist Chaos, drinnen ist Chaos, überall ist Chaos."]},
Repetitio:{l:1,c:"Wiederholung & Klang",d:"Ein Wort oder eine Wortgruppe wird wiederholt – oft direkt hintereinander.",w:"drückt starke Gefühle aus, verstärkt",s:"Ausrufe, Sportkommentare, Gefühlsausbrüche.",t:"Ein Wort mehrmals: „Nein, nein, nein!“",ex:["Nein, nein, nein, das darf nicht wahr sein!","Lauf, lauf, lauf!","Tor! Tor! Tor!","Schnell, schnell, der Bus fährt gleich!","Warum nur, warum nur ich?"]},
Onomatopoesie:{l:1,c:"Wiederholung & Klang",d:"Lautmalerei: Wörter ahmen Geräusche nach.",w:"macht Geräusche hörbar, lebendig",s:"Comics, Kinderbücher, Chats.",t:"Geräuschwörter: „knarr“, „platsch“, „brumm“",ex:["Der Wecker macht ring, ring, ring.","Die Tür knarrt und quietscht.","Platsch – der Ball landet im Pool.","Das Handy summt und brummt.","Bumm! Krach! Die Vase ist hin."]},
// ---------- Über- & Untertreiben ----------
Hyperbel:{l:1,c:"Über- & Untertreiben",d:"Eine starke, unrealistische Übertreibung.",w:"dramatisiert, verstärkt, oft lustig",s:"Gespräche mit Freunden, Werbung („das beste Eis der Welt“).",t:"„… schon tausendmal“, „… eine Ewigkeit“, „Millionen …“",ex:["Ich hab dir das schon tausendmal gesagt.","Die Hausübung dauert eine Ewigkeit.","Mein Rucksack wiegt eine Tonne.","Ich sterbe vor Hunger.","Da waren Millionen Leute in der Kantine."]},
Litotes:{l:2,c:"Über- & Untertreiben",d:"Untertreibung durch Verneinung des Gegenteils – gemeint ist oft mehr.",w:"vorsichtig, bescheiden, manchmal ironisch",s:"Höfliche Kritik, Feedback.",t:"„nicht ohne“, „nicht gerade …“, „nicht übel“",ex:["Die Prüfung war nicht ohne.","Er ist nicht gerade der Schnellste.","Das Essen war nicht übel.","Sie ist nicht unbegabt.","Das ist kein kleines Problem."]},
Euphemismus:{l:2,c:"Über- & Untertreiben",d:"Etwas Unangenehmes wird mit einem schöneren, harmloseren Ausdruck umschrieben.",w:"mildert, beschönigt, verschleiert",s:"Firmen, Politik, höfliche Gespräche.",t:"Sag's netter: „etwas knapp bei Kasse“ statt „pleite“",ex:["Ich bin gerade etwas knapp bei Kasse.","Er ist ein bisserl kreativ mit der Wahrheit.","Die Firma hat Mitarbeiter freigesetzt.","Er ist von uns gegangen.","Mein Zimmer ist leicht unaufgeräumt."]},
// ---------- Gegensätze ----------
Antithese:{l:2,c:"Gegensätze",d:"Gegensätzliche Begriffe oder Gedanken werden einander gegenübergestellt.",w:"zeigt Spannung und Gegensätze, regt zum Nachdenken an",s:"Sprichwörter, Werbung, Reden.",t:"„Der eine …, der andere …“, „außen …, innen …“",ex:["Heute top, morgen Flop.","Der eine lernt, der andere zockt.","Außen hart, innen weich.","Im Sommer heiß, im Winter eisig.","Die Schule ist aus, der Stress fängt an."]},
Oxymoron:{l:2,c:"Gegensätze",d:"Zwei Begriffe mit gegensätzlicher Bedeutung werden direkt verbunden.",w:"überrascht, macht neugierig",s:"Gedichte, Buch- und Filmtitel, Werbung.",t:"Zwei Gegensätze in einem Ausdruck: „laute Stille“",ex:["eisige Hitze","laute Stille","offenes Geheimnis","bittersüß","alter Knabe"]},
Paradoxon:{l:3,c:"Gegensätze",d:"Eine Aussage, die sich scheinbar widerspricht, aber trotzdem einen wahren Kern hat.",w:"verblüfft, regt zum Nachdenken an",s:"Sprichwörter, Philosophie, Werbung.",t:"„Je mehr …, desto weniger …“",ex:["Je mehr ich lerne, desto weniger weiß ich.","Ich bin so müde, dass ich nicht schlafen kann.","Wer langsam geht, kommt schneller an.","Nichts tun ist ganz schön anstrengend.","Das einzig Beständige ist die Veränderung."]},
Ironie:{l:1,c:"Gegensätze",d:"Man sagt etwas offensichtlich Falsches und meint damit das Gegenteil.",w:"spöttisch, kritisch, humorvoll",s:"Alltag, Satire, Kommentare im Internet.",t:"Sag das Gegenteil: „Na super, …“, „Toll, …“",ex:["Toll, schon wieder Regen.","Du bist ja super pünktlich! (zu jemandem, der zu spät kommt)","Danke für deine Hilfe! (wenn keiner geholfen hat)","Na super, der Akku ist leer.","Wie schön, noch ein Test!"]},
// ---------- Doppelt gemoppelt ----------
Pleonasmus:{l:2,c:"Doppelt gemoppelt",d:"Eine Eigenschaft wird dazugesagt, obwohl sie schon im Wort steckt.",w:"betont – oder ist einfach überflüssig",s:"Alltagssprache, oft ungewollt.",t:"Doppelt gesagt: „runde Kugel“",ex:["eine runde Kugel","ein alter Greis","nasses Wasser","weißer Schnee","eine tote Leiche"]},
Tautologie:{l:2,c:"Doppelt gemoppelt",d:"Dasselbe wird mit gleichen oder gleichbedeutenden Wörtern noch einmal gesagt.",w:"verstärkt, gibt Nachdruck",s:"Redewendungen, Reden, Verträge.",t:"„einzig und allein“, „Regeln sind Regeln“",ex:["einzig und allein","Hilfe und Beistand","angst und bange","Schluss ist Schluss.","Regeln sind Regeln."]},
// ---------- Satzbau ----------
Parallelismus:{l:2,c:"Satzbau",d:"Mehrere Sätze oder Satzteile haben denselben Aufbau.",w:"ordnet, gibt Rhythmus, leicht zu merken",s:"Werbeslogans, Gedichte, Reden.",t:"Zweimal gleich gebaut: „Am Morgen …, am Abend …“",ex:["Der Himmel ist blau, die Wiese ist grün.","Am Morgen Schule, am Abend Training.","Heiß ist der Tee, kalt ist der Kaffee.","Er spielt Gitarre, sie spielt Klavier.","Schnell lief der Hund, langsam folgte die Katze."]},
Chiasmus:{l:3,c:"Satzbau",d:"Zwei ähnliche Satzteile werden über Kreuz gestellt (A-B / B-A).",w:"hebt Gegensätze kunstvoll hervor",s:"Gedichte, berühmte Zitate.",t:"Spiegeln: „Groß war …, … war klein.“",ex:["Groß war der Hunger, die Portion war klein.","Die Nacht ist kalt, warm ist mein Bett.","Ich esse, um zu leben, und lebe nicht, um zu essen.","Laut ist die Pause, die Stunde ist leise.","Hart ist das Training, das Spiel ist leicht."]},
Inversion:{l:2,c:"Satzbau",d:"Die übliche Wortstellung wird umgedreht, damit ein Wort betont wird.",w:"betont das vorgezogene Wort, klingt feierlich",s:"Gedichte, Liedtexte, Werbung.",t:"Das wichtige Wort nach vorne: „Laut war …“",ex:["Laut war die Musik.","Müde bin ich heute.","Groß ist die Freude.","Spannend war das Spiel.","Kalt ist es draußen."]},
Ellipse:{l:1,c:"Satzbau",d:"Ein Satzteil oder Wort wird weggelassen – der Satz bleibt trotzdem verständlich.",w:"knapp, schnell, umgangssprachlich",s:"Chat-Nachrichten, Schlagzeilen, Umgangssprache.",t:"Kurz, ohne ganzen Satz: „Kein Wunder.“",ex:["Ende gut, alles gut.","Kein Wunder.","Was nun?","Ich rein, er raus.","Je früher, desto besser."]},
Parenthese:{l:2,c:"Satzbau",d:"Ein Einschub mitten im Satz, meist mit Gedankenstrichen, Klammern oder Kommas.",w:"ergänzt eine Info, wirkt wie ein Nebenbei-Kommentar",s:"Erzählungen, Zeitungsartikel, Briefe.",t:"„… – das weißt du ja – …“",ex:["Mein Bruder – das weißt du ja – hat ein neues Handy.","Der Test (zum Glück!) war leicht.","Gestern habe ich, glaub mir, nichts gelernt.","Die Pause – endlich! – beginnt jetzt.","Unser Lehrer, ein echter Fußballfan, kam im Trikot."]},
Hypotaxe:{l:3,c:"Satzbau",d:"Hauptsätze mit untergeordneten Nebensätzen (weil, obwohl, als, wenn, der/die/das …).",w:"liefert Zusatzinfos und Begründungen, wirkt genau",s:"Sachtexte, Erörterungen, Romane.",t:"Hauptsatz + Nebensatz: „…, weil …“",ex:["Ich bleibe zu Hause, weil ich krank bin.","Als die Glocke läutete, rannten alle hinaus.","Obwohl es regnet, spielen wir Fußball, weil wir es versprochen haben.","Wenn ich Zeit habe, rufe ich dich an.","Der Lehrer, der uns Deutsch unterrichtet, ist nett."]},
Parataxe:{l:3,c:"Satzbau",d:"Hauptsätze werden einfach aneinandergereiht – ohne Nebensätze.",w:"einfach, schnell, oft spannend",s:"Actionszenen, Kinderbücher, Nachrichten.",t:"Nur Hauptsätze: „… . … .“ oder „…, …“",ex:["Die Glocke läutet. Alle rennen hinaus.","Ich bin müde, ich gehe schlafen.","Es regnet, wir bleiben drinnen.","Er lernt. Sie zockt. Ich schlafe.","Die Pause ist kurz und der Hunger ist groß."]},
// ---------- Fragen & Steigern ----------
"Rhetorische Frage":{l:1,c:"Fragen & Steigern",d:"Eine Frage, deren Antwort schon klar ist – niemand erwartet eine Antwort.",w:"bezieht die Zuhörer ein, betont die Aussage",s:"Diskussionen, Streit, Reden.",t:"„Wer will schon …?“, „Bin ich …?“",ex:["Bin ich dein Diener?","Wie oft soll ich das noch sagen?","Ist das dein Ernst?","Wer hat schon gern Montag?","Wer will schon verlieren?"]},
Klimax:{l:1,c:"Fragen & Steigern",d:"Eine Steigerung: Mehrere Wörter oder Satzteile werden immer stärker.",w:"baut Spannung auf, Höhepunkt am Schluss",s:"Reden, spannende Geschichten.",t:"„erst …, dann …, dann sogar …“",ex:["Ich war müde, erschöpft, total am Ende.","Er flüsterte, sprach, schrie.","Erst ein Tropfen, dann ein Regen, dann eine Sintflut.","Gut, besser, am besten.","Sie lächelte, lachte, kugelte sich vor Lachen."]},
Correctio:{l:3,c:"Fragen & Steigern",d:"Ein Ausdruck wird sofort berichtigt, weil er zu schwach oder unpassend war.",w:"verstärkt, wirkt spontan und ehrlich",s:"Gespräche, Reden, Erzählungen.",t:"„…, nein, sogar …“, „…, besser gesagt …“",ex:["Das war gut, nein, sogar genial!","Ich bin müde – nein, total erschöpft.","Er ist ein Freund, besser gesagt mein bester Freund.","Es regnet, oder eher: es schüttet.","Das kostet viel, ich meine: ein Vermögen."]},
Neologismus:{l:2,c:"Fragen & Steigern",d:"Ein neu erfundenes Wort (Wortneuschöpfung).",w:"wirkt modern, witzig, genau passend",s:"Jugendsprache, Werbung, Medien.",t:"Ein neues Wort zusammenbauen: „Handyzombie“",ex:["Er ist im Handyzombie-Modus.","Ich habe akuten Hausübungsfrust.","Das ist voll der Pausenbrotneid.","Heute ist WLAN-Panik im Klassenzimmer.","Unser Busfahrer ist ein echter Kurvenkünstler."]}
};

const LV=["","Leicht","Mittel","Schwer"];
const COLORS=["#46d5e6","#ff8a3d","#ffd23f","#7cdb6b","#ff5fa2","#a78bfa","#3d8bff","#2ec4a6","#c0794f","#e0a8ff","#b4e04a","#f2f2f2","#2d3a8c","#4a4f5c","#8e2c48","#1f7a7a","#ffb38a","#c9a227","#9ad8ff","#6f8f3a"];
const COLOR_NAMES=["Türkis","Orange","Gelb","Grün","Pink","Lila","Blau","Mint","Braun","Flieder","Limette","Weiß","Marine","Schwarz","Weinrot","Petrol","Pfirsich","Gold","Himmelblau","Oliv"];
// Klimax-Treppe: Wörter in richtiger Reihenfolge (schwach -> stark)
const KLIMAX=[["flüstern","sprechen","schreien"],["Tropfen","Regen","Sintflut"],["gut","besser","am besten"],["Hügel","Berg","Gebirge"],["Funke","Feuer","Flächenbrand"],["kichern","lachen","sich kaputtlachen"],["müde","erschöpft","total am Ende"],["Dorf","Stadt","Weltstadt"],["Bach","Fluss","Ozean"],["Sekunde","Stunde","Ewigkeit"],["mögen","lieben","vergöttern"],["Brise","Sturm","Orkan"],["Kratzer","Wunde","Knochenbruch"],["warm","heiß","glühend"]];
// Verwechslungs-Paare (für die Sortiermaschine) mit Erklärung des Unterschieds
const PAIRS=[
["Metapher","Vergleich","Der Vergleich verbindet mit „wie“ oder „als“. Die Metapher setzt direkt gleich."],
["Anapher","Epipher","Anapher wiederholt am Anfang, Epipher am Ende."],
["Hyperbel","Litotes","Hyperbel übertreibt, Litotes untertreibt durch Verneinung des Gegenteils."],
["Litotes","Euphemismus","Litotes verneint das Gegenteil. Euphemismus ersetzt etwas Unangenehmes durch ein schöneres Wort."],
["Antithese","Oxymoron","Antithese stellt Gegensätze in zwei Satzteilen gegenüber, das Oxymoron verschmilzt sie in einem Ausdruck."],
["Oxymoron","Paradoxon","Oxymoron: zwei widersprüchliche Wörter. Paradoxon: eine ganze Aussage, die sich scheinbar widerspricht."],
["Parallelismus","Chiasmus","Parallelismus: gleiche Reihenfolge. Chiasmus: gespiegelt (A-B, B-A)."],
["Personifikation","Metapher","Personifikation gibt Dingen menschliche Eigenschaften – eine besondere Art der Metapher."],
["Metapher","Metonymie","Metapher überträgt ein Bild. Metonymie ersetzt ein Wort durch etwas, das sachlich dazugehört (Ort für Leute, Gefäß für Inhalt)."],
["Metapher","Symbol","Ein Symbol steht allgemein für eine Idee. Eine Metapher ist ein Bild für etwas Bestimmtes."],
["Pleonasmus","Tautologie","Pleonasmus: Die Eigenschaft steckt schon im Wort. Tautologie: Dasselbe wird mit gleichbedeutenden Wörtern noch einmal gesagt."],
["Hypotaxe","Parataxe","Hypotaxe: Haupt- und Nebensätze (weil, obwohl, als). Parataxe: nur Hauptsätze nebeneinander."],
["Ellipse","Parataxe","Ellipse lässt Satzteile weg. Parataxe reiht vollständige Hauptsätze aneinander."],
["Parenthese","Ellipse","Parenthese schiebt etwas ein, Ellipse lässt etwas weg."],
["Ironie","Hyperbel","Ironie meint das Gegenteil, Hyperbel übertreibt nur."],
["Correctio","Klimax","Correctio verbessert einen Ausdruck („nein, sogar …“). Klimax steigert in mehreren Schritten."],
["Inversion","Chiasmus","Inversion verdreht die Wortstellung in einem Satz. Chiasmus spiegelt zwei Satzteile."],
["Alliteration","Onomatopoesie","Alliteration: gleiche Anfangslaute. Onomatopoesie: Wörter, die Geräusche nachmachen."],
["Neologismus","Metapher","Ein Neologismus ist ein neu erfundenes Wort. Eine Metapher verwendet ein bekanntes Wort bildlich."],
["Rhetorische Frage","Ironie","Die rhetorische Frage erwartet keine Antwort. Ironie meint das Gegenteil des Gesagten."]];
// Lückensätze: [Satz mit ___, richtige Lösung, falsche Lösungen, Stilmittel]
const GAPS=[
["Er ist stark ___ ein Bär.","wie",["und","weil"],"Vergleich"],
["Sie rennt schneller ___ der Wind.","als",["wie ob","mit"],"Vergleich"],
["Ich hab dir das schon ___ gesagt.","tausendmal",["zweimal","gestern"],"Hyperbel"],
["Mein Rucksack wiegt ___.","eine Tonne",["drei Kilo","nicht viel"],"Hyperbel"],
["Mein Wecker ___ mich an.","schreit",["klingelt","piepst"],"Personifikation"],
["Die Zeit ___ davon.","rennt",["vergeht","ist"],"Personifikation"],
["Wir wollen Pizza. ___ wollen Pommes.","Wir",["Sie","Alle"],"Anapher"],
["Mein Zimmer ist ein ___.","Schlachtfeld",["Raum","Zimmer"],"Metapher"],
["Pizza, Pasta, ___!","Party",["Feier","Abend"],"Alliteration"],
["Bunte Bälle bringen ___.","Begeisterung",["Spaß","Freude"],"Alliteration"],
["Wer hat schon gern ___?","Montag",["Hunger","recht"],"Rhetorische Frage"],
["Er flüsterte, sprach, ___.","schrie",["schwieg","nickte"],"Klimax"],
["Ende gut, ___ gut.","alles",["nichts","war"],"Ellipse"],
["Na super, ___ Wetter! (bei Sturm)","herrliches",["schlechtes","nasses"],"Ironie"],
["Ich esse Pizza, du isst ___.","Pizza",["Pasta","Salat"],"Epipher"],
["Die Prüfung war nicht ___.","ohne",["leicht","lang"],"Litotes"],
["Ich bin gerade etwas ___ bei Kasse.","knapp",["pleite","arm"],"Euphemismus"],
["Außen hart, innen ___.","weich",["hart","warm"],"Antithese"],
["Es herrschte eine ___ Stille.","laute",["ruhige","kurze"],"Oxymoron"],
["Das ist ein offenes ___.","Geheimnis",["Fenster","Buch"],"Oxymoron"],
["Am Morgen Schule, am Abend ___.","Training",["müde","schlafen gehen"],"Parallelismus"],
["Die Nacht ist kalt, ___ ist mein Bett.","warm",["kalt","weich"],"Chiasmus"],
["eine runde ___","Kugel",["Ecke","Kiste"],"Pleonasmus"],
["einzig und ___","allein",["zusammen","dabei"],"Tautologie"],
["Das war gut, ___, sogar genial!","nein",["und","weil"],"Correctio"],
["___ war die Musik.","Laut",["Die","Es"],"Inversion"],
["Ganz ___ feiert den Sieg.","Wien",["schnell","froh"],"Metonymie"],
["Ein ___ steht für Glück.","Kleeblatt",["Stein","Bleistift"],"Symbol"],
["Die Tür ___ und quietscht.","knarrt",["geht","bleibt"],"Onomatopoesie"],
["Tor! Tor! ___!","Tor",["Super","Endlich"],"Repetitio"],
["Je mehr ich lerne, desto ___ weiß ich.","weniger",["mehr","besser"],"Paradoxon"],
["Mein Bruder – das weißt du ___ – hat ein neues Handy.","ja",["nicht","gut"],"Parenthese"],
["Ich bleibe zu Hause, ___ ich krank bin.","weil",["und","aber"],"Hypotaxe"],
["Die Glocke läutet. ___ rennen hinaus.","Alle",["Weil alle","Obwohl alle"],"Parataxe"],
["Er ist schon wieder im ___-Modus.","Handyzombie",["Schlaf","Lern"],"Neologismus"]];
// Wortkiste für den Alliterations-Automaten
const ALLIT={M:["Mathe","Montag","Mama","Maus","Mango","Muffins","meckern"],P:["Pizza","Pasta","Party","Papa","Pause","Pommes","packt"],K:["Kinder","kaufen","Kekse","Kakao","Katzen","kalt"],B:["Bücher","Bananen","bunte","Bären","Ball","Bus"],F:["Fußball","Freitag","Ferien","frech","Fische","fliegen"],T:["Tante","trinkt","Tee","Torte","tanzen","Tisch"],L:["Lehrer","lachen","laut","Lampe","Limo","lesen"],G:["Gurken","gut","Garten","Gänse","gähnen","Gold"],S:["Sonne","Sand","Sommer","super","singen","Salat"],H:["Hunde","hüpfen","Heu","Haus","heiß","Hose"]};

// ---------- Schul-Map ----------
// Begehbar = Räume + Gänge + Türen. obst = Möbel mit Kollision. deco = Möbel ohne Kollision.
const MAP={W:3500,H:1900,WALL:44,
rooms:[
{id:"edv",n:"EDV-Saal",x:80,y:80,w:480,h:360,fl:"tile",f:"#5d6b80"},
{id:"bib",n:"Bibliothek",x:680,y:80,w:520,h:360,fl:"wood",f:"#8a6240"},
{id:"dir",n:"Direktion",x:1320,y:80,w:400,h:360,fl:"carpet",f:"#6e3f4f"},
{id:"mus",n:"Konferenzzimmer",x:1840,y:80,w:440,h:360,fl:"wood",f:"#7a5a3a"},
{id:"chem",n:"Chemielabor",x:80,y:740,w:480,h:380,fl:"tile",f:"#cfd8d6"},
{id:"aula",n:"Aula",x:680,y:740,w:640,h:440,fl:"wood",f:"#9a6a3e"},
{id:"kan",n:"Buffet",x:1440,y:740,w:400,h:380,fl:"check",f:"#d9d2c0"},
{id:"turn",n:"Turnsaal",x:1960,y:740,w:560,h:520,fl:"gym",f:"#c9934f"},
{id:"kla",n:"Klasse 3AHITS",x:80,y:1460,w:520,h:360,fl:"wood",f:"#a07a52"},
{id:"haus",n:"Schulwart",x:720,y:1460,w:360,h:300,fl:"concrete",f:"#6f7377"},
{id:"srv",n:"Serverraum",x:1200,y:1460,w:360,h:300,fl:"tile",f:"#3a4656"},
{id:"elab",n:"Elektroniklabor",x:1680,y:1460,w:400,h:330,fl:"tile",f:"#3c5450"},
{id:"pruef",n:"Prüfungsraum",x:2180,y:1460,w:380,h:330,fl:"wood",f:"#8f6c48"},
{id:"kunst",n:"Netzwerklabor",x:2400,y:80,w:440,h:360,fl:"concrete",f:"#b9a58c"},
{id:"sprach",n:"Cyber-Labor",x:2960,y:80,w:440,h:360,fl:"carpet",f:"#3f566e"},
{id:"phys",n:"Physiksaal",x:2640,y:740,w:440,h:440,fl:"tile",f:"#9aa7b4"},
{id:"gard",n:"Relikammerl",x:3180,y:740,w:240,h:400,fl:"check",f:"#8c8478"},
{id:"werk",n:"Werkstätte",x:2680,y:1460,w:420,h:330,fl:"concrete",f:"#7b6a55"}],
halls:[{x:80,y:520,w:3340,h:140,n:"Gang Nord"},{x:80,y:1260,w:3340,h:120,n:"Gang Süd"}],
doors:[{x:250,y:430,w:140,h:100},{x:870,y:430,w:140,h:100},{x:1450,y:430,w:140,h:100},{x:1990,y:430,w:140,h:100},
{x:250,y:650,w:140,h:100},{x:930,y:650,w:140,h:100},{x:1570,y:650,w:140,h:100},{x:2090,y:650,w:140,h:100},
{x:250,y:1110,w:140,h:160},{x:930,y:1170,w:140,h:100},{x:1570,y:1110,w:140,h:160},{x:2020,y:1240,w:140,h:40},
{x:270,y:1370,w:140,h:100},{x:830,y:1370,w:140,h:100},{x:1310,y:1370,w:140,h:100},{x:1810,y:1370,w:140,h:100},{x:2400,y:1370,w:140,h:100},
{x:2550,y:430,w:140,h:100},{x:3110,y:430,w:140,h:100},{x:2790,y:650,w:140,h:100},{x:2790,y:1170,w:140,h:100},{x:3230,y:650,w:140,h:100},{x:3230,y:1130,w:140,h:140},{x:2820,y:1370,w:140,h:100}],
obst:[
{x:150,y:240,w:190,h:36,k:"pcdesk"},{x:150,y:330,w:190,h:36,k:"pcdesk"},
{x:700,y:250,w:150,h:38,k:"shelf"},{x:1010,y:250,w:170,h:38,k:"shelf"},
{x:1470,y:230,w:130,h:52,k:"bossdesk"},
{x:1860,y:250,w:170,h:48,k:"table"},{x:2200,y:170,w:40,h:110,k:"cabinet"},
{x:190,y:900,w:260,h:46,k:"bench"},{x:90,y:960,w:40,h:120,k:"cabinet"},
{x:1480,y:880,w:110,h:40,k:"table"},{x:1720,y:880,w:110,h:40,k:"table"},{x:1480,y:990,w:110,h:40,k:"table"},{x:1720,y:990,w:110,h:40,k:"table"},
{x:150,y:1600,w:290,h:30,k:"desk"},{x:150,y:1690,w:290,h:30,k:"desk"},{x:480,y:1730,w:100,h:44,k:"tdesk"},
{x:1010,y:1500,w:52,h:110,k:"rack2"},
{x:1230,y:1580,w:36,h:140,k:"rack"},{x:1290,y:1580,w:36,h:140,k:"rack"},
{x:1730,y:1610,w:200,h:44,k:"elbench"},{x:2010,y:1540,w:44,h:130,k:"parts"},
{x:2215,y:1600,w:54,h:32,k:"exdesk"},{x:2325,y:1600,w:54,h:32,k:"exdesk"},{x:2435,y:1600,w:54,h:32,k:"exdesk"},{x:2215,y:1690,w:54,h:32,k:"exdesk"},{x:2325,y:1690,w:54,h:32,k:"exdesk"},{x:2435,y:1690,w:54,h:32,k:"exdesk"},
{x:2470,y:250,w:110,h:40,k:"table"},{x:2680,y:250,w:110,h:40,k:"table"},
{x:3020,y:220,w:190,h:36,k:"pcdesk"},{x:3020,y:320,w:190,h:36,k:"pcdesk"},
{x:2730,y:920,w:260,h:46,k:"bench"},{x:2700,y:1060,w:110,h:40,k:"table"},
{x:3370,y:820,w:40,h:120,k:"cabinet"},{x:3370,y:960,w:40,h:120,k:"cabinet"},
{x:2740,y:1620,w:200,h:44,k:"elbench"},{x:3030,y:1500,w:52,h:110,k:"rack2"}],
deco:[
{x:100,y:150,k:"plant"},{x:600,y:330,k:"sofa"},{x:1180,y:395,k:"plant"},{x:1350,y:380,k:"sofa2"},{x:1700,y:380,k:"plant"},
{x:2240,y:400,k:"plant"},{x:1960,y:360,k:"chairs"},{x:520,y:830,k:"skeleton"},{x:700,y:1100,k:"chairs"},{x:1100,y:1100,k:"chairs"},
{x:2050,y:1180,k:"mat"},{x:2320,y:1000,k:"ball"},{x:560,y:1500,k:"plant"},{x:740,y:1700,k:"bucket"},{x:1530,y:1740,k:"plant"},
{x:1290,y:1080,k:"plant"},{x:2250,y:620,k:"plant"},{x:110,y:1300,k:"plant"},{x:1720,y:1760,k:"robot"},{x:2540,y:1520,k:"plant"},{x:2810,y:150,k:"plant"},{x:2880,y:395,k:"plant"},{x:3380,y:400,k:"plant"},{x:3040,y:820,k:"skeleton"},{x:3200,y:1100,k:"chairs"},{x:3070,y:1760,k:"bucket"},{x:3390,y:620,k:"plant"}],
stations:[
{id:1,x:160,y:170,r:"edv",k:"quiz",n:"Computer"},{id:2,x:470,y:350,r:"edv",k:"puzzle",n:"Whiteboard"},
{id:3,x:780,y:160,r:"bib",k:"find",n:"Bücherregal"},{id:4,x:1110,y:360,r:"bib",k:"memory",n:"Karteikasten"},{id:5,x:1110,y:160,r:"bib",k:"mark",n:"Lesecke"},
{id:6,x:1400,y:170,r:"dir",k:"sort",n:"Akten"},{id:7,x:1640,y:370,r:"dir",k:"detect",n:"Aktenschrank"},
{id:8,x:2080,y:170,r:"mus",k:"allit",n:"Beamer"},{id:9,x:2190,y:370,r:"mus",k:"rain",n:"Konferenztisch"},
{id:10,x:160,y:830,r:"chem",k:"groups",n:"Periodensystem"},{id:11,x:470,y:1050,r:"chem",k:"wires",n:"Reagenzgläser"},
{id:12,x:1240,y:1110,r:"aula",k:"swipe",n:"Rednerpult"},
{id:13,x:1520,y:810,r:"kan",k:"recall",n:"Leberkässemmel-Theke"},{id:14,x:1780,y:1070,r:"kan",k:"find",n:"Getränkeautomat"},
{id:15,x:2060,y:830,r:"turn",k:"stairs",n:"Geräteraum"},{id:16,x:2440,y:1180,r:"turn",k:"marathon",n:"Basketballkorb"},
{id:17,x:170,y:1540,r:"kla",k:"gap",n:"Tafel"},{id:18,x:540,y:1660,r:"kla",k:"def",n:"Klassenbuch"},
{id:19,x:960,y:1690,r:"haus",k:"assign",n:"Werkzeugkiste"},{id:20,x:1480,y:1700,r:"srv",k:"sort",n:"Backup-Konsole"},
{id:21,x:1760,y:1540,r:"elab",k:"memory",n:"Lötstation"},{id:22,x:1960,y:1740,r:"elab",k:"mark",n:"Oszilloskop"},
{id:23,x:2240,y:1540,r:"pruef",k:"exam",n:"Prüfungsbogen"},{id:24,x:2480,y:1760,r:"pruef",k:"detect",n:"Lehrerpult"},
{id:25,x:2460,y:170,r:"kunst",k:"recall",n:"Switch-Schrank"},{id:26,x:2780,y:360,r:"kunst",k:"puzzle",n:"Patchpanel"},
{id:27,x:3330,y:180,r:"sprach",k:"swipe",n:"Hacker-Station"},{id:28,x:3000,y:400,r:"sprach",k:"gap",n:"Firewall-Konsole"},
{id:29,x:2700,y:830,r:"phys",k:"detect",n:"Versuchsaufbau"},{id:30,x:3020,y:1120,r:"phys",k:"wires",n:"Stromkreis"},
{id:31,x:3240,y:850,r:"gard",k:"find",n:"Spind"},
{id:32,x:2740,y:1540,r:"werk",k:"assign",n:"Schraubstock"},{id:33,x:2980,y:1740,r:"werk",k:"groups",n:"Werkzeugwand"}],
fix:{light:{x:780,y:1520,r:"haus",n:"Sicherungskasten"},wifi:{x:1460,y:1530,r:"srv",n:"Router"},fire:{x:1680,y:160,r:"dir",n:"Brandmeldezentrale"}},
bell:{x:1000,y:900},spawn:{x:1000,y:1010}};
const TASKNAMES={quiz:"Stilmittel erkennen",def:"Definition zuordnen",gap:"Lückensatz",wires:"Kabel verbinden",sort:"Sortiermaschine",rain:"Wörterregen",stairs:"Klimax-Treppe",allit:"Alliterations-Automat",exam:"Prüfung",
find:"Text-Detektiv",mark:"Wörter markieren",memory:"Stilmittel-Memory",detect:"Fehler-Detektiv",puzzle:"Satz-Puzzle",groups:"Gruppen sortieren",marathon:"Stilmittel-Marathon",swipe:"Wisch-Check",recall:"Merken & Aufklappen",assign:"Beispiele zuordnen"};
const SABS={light:{n:"Stromausfall",t:"Licht aus – die Crew sieht fast nichts.",fix:"Sicherungskasten beim Schulwart"},
wifi:{n:"WLAN weg",t:"Aufgabenliste, Fortschritt und Pfeile verschwinden.",fix:"Router im Serverraum"},
fire:{n:"Feueralarm",t:"Wird er nicht rechtzeitig gestoppt, gewinnen die Impostors!",fix:"Brandmeldezentrale in der Direktion"}};
const roomAt=(x,y)=>{for(const r of MAP.rooms)if(x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)return r;for(const h of MAP.halls)if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h;return null};

// ---------- Lüftungsschächte, Überwachung, Kameras ----------
MAP.vents=[{id:1,x:500,y:150,r:"edv",to:[2,3]},{id:2,x:180,y:1085,r:"chem",to:[1,3]},{id:3,x:520,y:1520,r:"kla",to:[1,2]},
{id:4,x:1380,y:330,r:"dir",to:[5,6]},{id:5,x:1800,y:800,r:"kan",to:[4,6]},{id:6,x:1250,y:1515,r:"srv",to:[4,5,10]},
{id:7,x:2240,y:150,r:"mus",to:[8,9,12]},{id:8,x:2470,y:800,r:"turn",to:[7,9,11]},{id:9,x:920,y:1600,r:"haus",to:[7,8]},
{id:10,x:2050,y:1730,r:"elab",to:[6,11]},{id:11,x:2520,y:1640,r:"pruef",to:[8,10,14]},
{id:12,x:2800,y:150,r:"kunst",to:[7,13]},{id:13,x:3260,y:1060,r:"gard",to:[12,14]},{id:14,x:3060,y:1520,r:"werk",to:[11,13]}];
MAP.sec={x:1540,y:340,r:"dir",n:"Überwachung"};
MAP.cams=[{x:1180,y:590,n:"Gang Nord",w:620,h:300},{x:1000,y:980,n:"Aula",w:620,h:440},{x:1150,y:1320,n:"Gang Süd West",w:620,h:300},{x:2050,y:1320,n:"Gang Süd Ost",w:620,h:300}];

// ---------- Map vergrößern: alles proportional skalieren, Möbel nur etwas ----------
(()=>{const S=1.5,F=1.15,p=o=>{o.x=Math.round(o.x*S);o.y=Math.round(o.y*S)},full=o=>{p(o);o.w=Math.round(o.w*S);o.h=Math.round(o.h*S)};
 MAP.W=Math.round(MAP.W*S);MAP.H=Math.round(MAP.H*S);
 [...MAP.rooms,...MAP.halls,...MAP.doors,...MAP.cams].forEach(full);
 MAP.obst.forEach(o=>{const cx=(o.x+o.w/2)*S,cy=(o.y+o.h/2)*S;o.w=Math.round(o.w*F);o.h=Math.round(o.h*F);o.x=Math.round(cx-o.w/2);o.y=Math.round(cy-o.h/2)});
 [...MAP.deco,...MAP.stations,...MAP.vents,...Object.values(MAP.fix),MAP.sec,MAP.bell,MAP.spawn].forEach(p)})();

// ---------- Hüte (eigene Designs) ----------
// svg: wird im Figuren-SVG (viewBox 0 -24 100 124) oben drauf gezeichnet; ant: Antenne sichtbar?
const HATS=[
{id:"none",n:"Ohne",lv:1,ant:1,svg:""},
{id:"cap",n:"Kappe",lv:1,svg:'<path d="M22 21Q50-8 78 21Z" fill="#d63a2f"/><path d="M58 18h36q2 7-7 7H56z" fill="#9a241b"/><circle cx="50" cy="6" r="3" fill="#9a241b"/>'},
{id:"party",n:"Partyhut",lv:2,svg:'<path d="M50-20L33 21H67Z" fill="#a78bfa"/><path d="M43 2h14M38 13h24" stroke="#ffd23f" stroke-width="4"/><circle cx="50" cy="-20" r="5.5" fill="#ff5fa2"/>'},
{id:"phones",n:"Kopfhörer",lv:3,ant:1,svg:'<path d="M13 42Q13 3 50 3Q87 3 87 42" stroke="#222" stroke-width="7" fill="none"/><rect x="5" y="32" width="15" height="24" rx="6" fill="#46d5e6" stroke="#222" stroke-width="2"/><rect x="80" y="32" width="15" height="24" rx="6" fill="#46d5e6" stroke="#222" stroke-width="2"/>'},
{id:"glasses",n:"Sonnenbrille",lv:4,ant:1,svg:'<path d="M25 37h22v9q0 8-11 8t-11-8zM53 37h22v9q0 8-11 8t-11-8z" fill="#111"/><path d="M47 40h6" stroke="#111" stroke-width="3"/><path d="M29 40l5 0" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>'},
{id:"chef",n:"Kochmütze",lv:5,svg:'<rect x="31" y="5" width="38" height="16" rx="2" fill="#eee"/><circle cx="36" cy="0" r="12" fill="#fff"/><circle cx="50" cy="-7" r="14" fill="#fff"/><circle cx="64" cy="0" r="12" fill="#fff"/>'},
{id:"flower",n:"Blume",lv:6,svg:'<path d="M50 19V0" stroke="#3e8e5c" stroke-width="4"/><g fill="#ff5fa2"><circle cx="50" cy="-15" r="7"/><circle cx="59" cy="-8" r="7"/><circle cx="55" cy="2" r="7"/><circle cx="45" cy="2" r="7"/><circle cx="41" cy="-8" r="7"/></g><circle cx="50" cy="-6" r="5" fill="#ffd23f"/>'},
{id:"tophat",n:"Zylinder",lv:7,svg:'<rect x="28" y="13" width="44" height="8" rx="3" fill="#111"/><rect x="35" y="-19" width="30" height="34" rx="2" fill="#1c1c1c"/><rect x="35" y="5" width="30" height="6" fill="#c0392b"/>'},
{id:"grad",n:"Doktorhut",lv:8,svg:'<rect x="37" y="7" width="26" height="14" fill="#1c1c1c"/><path d="M18 5L50-8L82 5L50 18Z" fill="#111"/><path d="M50 5L77 11v15" stroke="#ffd23f" stroke-width="3" fill="none"/><circle cx="77" cy="27" r="3" fill="#ffd23f"/>'},
{id:"viking",n:"Wikingerhelm",lv:9,svg:'<path d="M25 9Q10 5 7-14Q20-1 31 1Z M75 9Q90 5 93-14Q80-1 69 1Z" fill="#f4efe0"/><path d="M24 22Q24-5 50-5Q76-5 76 22Z" fill="#9aa3b2"/><rect x="24" y="16" width="52" height="7" fill="#7a5a3a"/>'},
{id:"crown",n:"Krone",lv:10,svg:'<path d="M28 21V-2L39 10L50-9L61 10L72-2V21Z" fill="#ffd23f" stroke="#b8860b" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="10" r="4" fill="#ff4b3e"/><circle cx="36" cy="15" r="2.5" fill="#46d5e6"/><circle cx="64" cy="15" r="2.5" fill="#46d5e6"/>'},
{id:"horns",n:"Hörner",lv:12,ant:1,svg:'<path d="M28 22Q16 4 25-10Q29 7 39 18Z M72 22Q84 4 75-10Q71 7 61 18Z" fill="#d62828"/>'},
{id:"helmet",n:"Feuerwehrhelm",ach:"fire",svg:'<path d="M20 24Q20-5 50-5Q80-5 80 24Z" fill="#d62828"/><path d="M12 24h76" stroke="#a81d1d" stroke-width="7" stroke-linecap="round"/><rect x="43" y="-1" width="14" height="15" rx="2" fill="#ffd23f"/>'},
{id:"halo",n:"Heiligenschein",ach:"guard",ant:1,svg:'<ellipse cx="50" cy="-8" rx="24" ry="7" fill="none" stroke="#ffe680" stroke-width="5"/>'},
{id:"band",n:"Stirnband",ach:"vet",ant:1,svg:'<rect x="7" y="22" width="86" height="8" rx="3" fill="#ff4b3e"/><path d="M92 26l9-7v14z" fill="#ff4b3e"/>'}];

// ---------- Erfolge ----------
const ACH=[{id:"first",n:"Erste Schulstunde",d:"Spiel dein erstes Spiel"},{id:"win",n:"Klassenbester",d:"Gewinne ein Spiel"},
{id:"alltasks",n:"Fleißig",d:"Erledige alle deine Aufgaben in einer Runde"},{id:"flawless",n:"Fehlerfrei",d:"Mindestens 6 richtige und keine falsche Antwort in einer Runde"},
{id:"sniff",n:"Spürnase",d:"Stimme für einen Impostor"},{id:"sneaky",n:"Unentdeckt",d:"Gewinne als Impostor"},
{id:"fire",n:"Feuerwehr",d:"Stoppe einen Feueralarm",hat:"helmet"},{id:"vent",n:"Schachtratte",d:"Benutze 3 Lüftungsschächte in einem Spiel"},
{id:"bell",n:"Glöckner",d:"Läute die Schulglocke"},{id:"genius",n:"Stilmittel-Genie",d:"100 richtige Antworten insgesamt"},
{id:"vet",n:"Stammgast",d:"Spiele 10 Spiele",hat:"band"},{id:"guard",n:"Schutzengel",d:"Beschütze jemanden erfolgreich als Lehrer",hat:"halo"}];
// XP bis zum nächsten Level
const xpNeed=l=>100+25*(l-1);
function levelOf(xp){let l=1;while(xp>=xpNeed(l)){xp-=xpNeed(l);l++}return{l,rest:xp,need:xpNeed(l)}}
const ROLES2={prf:{n:"Prüfer",d:"Du bist Impostor. Alle 60 Sekunden schickst du jemandem eine Prüfungsfrage – wer zweimal falsch antwortet, fällt durch und ist raus.",c:"#ff8a3d"},det:{n:"Detektiv",d:"Du siehst die frischen Fußspuren aller Spieler.",c:"#46d5e6"},tea:{n:"Lehrer",d:"Einmal pro Runde kannst du jemanden 30 Sekunden lang beschützen.",c:"#7cdb6b"},
eng:{n:"Ingenieur",d:"Du kannst wie der Impostor durch die Lüftungsschächte kriechen.",c:"#ff8a3d"},elec:{n:"Elektrotechniker",d:"Du siehst immer, wie viele Spieler noch leben.",c:"#ffd23f"}};

// Stilmittel, die in Beispielen oft gemeinsam vorkommen – nie als „falsche“ Antwort nebeneinander anbieten
const CLASH=[["Antithese","Chiasmus"],["Anapher","Parallelismus"],["Epipher","Parallelismus"],["Antithese","Parallelismus"],["Repetitio","Anapher"],["Repetitio","Epipher"],["Ellipse","Parataxe"],["Klimax","Correctio"],["Metapher","Personifikation"],["Oxymoron","Paradoxon"],["Antithese","Oxymoron"],["Antithese","Paradoxon"],["Ironie","Hyperbel"],["Inversion","Chiasmus"],["Parataxe","Parallelismus"],["Metonymie","Personifikation"],["Neologismus","Metapher"],["Rhetorische Frage","Repetitio"],["Chiasmus","Parallelismus"],["Klimax","Parataxe"],["Ellipse","Klimax"],["Ellipse","Antithese"],["Alliteration","Parallelismus"],["Hypotaxe","Paradoxon"],["Symbol","Metapher"],["Litotes","Euphemismus"],["Litotes","Ironie"],["Euphemismus","Ironie"],["Pleonasmus","Tautologie"],["Hyperbel","Klimax"]];
const clash=(a,b)=>a===b||CLASH.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));
// k Stilmittel ziehen, die sich nicht gegenseitig (oder mit 'avoid') überschneiden
function pickNoClash(P,k,avoid){const out=[];for(const n of shuf(P)){if(out.length>=k)break;if((avoid||[]).some(a=>clash(a,n))||out.some(o=>clash(o,n)))continue;out.push(n)}return out}

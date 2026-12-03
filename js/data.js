// Among Words – Inhalte: Stilmittel, Aufgaben-Daten, Schul-Map
// d=Definition, w=Wirkung, s=wo begegnet's dir, t=Satzhilfe, c=Kategorie, l=Level (1 leicht, 2 mittel, 3 schwer), ex=Beispiele
const SM={
Metapher:{l:1,c:"Bildliche Sprache",d:"Ein Wort wird in übertragener, bildhafter Bedeutung verwendet – ohne „wie“.",w:"anschaulich, bildhaft, regt die Fantasie an",s:"Songtexte, Gedichte und Alltagssprache – z. B. „Flaschenhals“ oder „Rabeneltern“.",t:"„[Ding] ist ein [Bild]“ – z. B. „Die Schule ist ein …“",ex:["Er hat ein Herz aus Stein.","Mein Zimmer ist ein Schlachtfeld.","Zeit ist Geld.","Sie ist die Sonne meines Lebens.","Er ist ein Fels in der Brandung."]},
Vergleich:{l:1,c:"Bildliche Sprache",d:"Zwei Dinge werden mit „wie“ oder „als“ verbunden.",w:"veranschaulicht, macht Unbekanntes verständlich",s:"Erzählungen und Sportkommentare: „Er läuft wie ein Reh.“",t:"„… wie ein …“ oder „… als …“",ex:["Er schläft wie ein Murmeltier.","Mein Handy ist langsam wie eine Schnecke.","Sie ist schneller als der Wind.","Er kämpft wie ein Löwe.","Kalt wie Eis war seine Antwort."]},
Personifikation:{l:1,c:"Bildliche Sprache",d:"Dinge, Tiere oder Begriffe bekommen menschliche Eigenschaften.",w:"lebendig, anschaulich, emotional",s:"Kindergeschichten, Gedichte und Werbung: „das Auto, das mitdenkt“.",t:"Ein Ding tut was Menschliches: „Mein Wecker …“, „Die Sonne …“",ex:["Die Sonne lacht.","Mein Wecker schreit mich an.","Die Zeit rennt.","Der Computer hat heute keine Lust.","Der Wind heult ums Haus."]},
Anapher:{l:1,c:"Wiederholung & Klang",d:"Dasselbe Wort steht am Anfang aufeinanderfolgender Sätze oder Satzteile.",w:"eindringlich, verstärkend, gibt Rhythmus",s:"Politische Reden – oder die Wahlrede für den Klassensprecher.",t:"„Ich will …, ich will …, ich will …“",ex:["Wir wollen mehr Pausen. Wir wollen weniger Tests. Wir wollen faire Noten.","Ohne Handy kein Chat, ohne Handy keine Musik, ohne Handy kein Leben.","Jeder kann es schaffen, jeder kann gewinnen.","Nie wieder Montag, nie wieder Mathe!","Ich will alles. Ich will es jetzt."]},
Alliteration:{l:1,c:"Wiederholung & Klang",d:"Aufeinanderfolgende Wörter beginnen mit dem gleichen Laut.",w:"klingt gut, einprägsam",s:"Werbeslogans, Markennamen und Redewendungen.",t:"Mehrere Wörter mit gleichem Anfangslaut: „P…, P…, P…“",ex:["Pizza, Pasta, Party!","mit Kind und Kegel","Haus und Hof","mit Mann und Maus","Milch macht müde Männer munter."]},
Hyperbel:{l:1,c:"Über- & Untertreiben",d:"Starke, unrealistische Übertreibung.",w:"dramatisiert, verstärkt, oft lustig",s:"Gespräche mit Freunden und Werbung: „das beste Eis der Welt“.",t:"„… schon tausendmal“, „… eine Ewigkeit“, „Millionen …“",ex:["Ich bin fast gestorben vor Lachen.","Die Hausübung dauert eine Ewigkeit.","Da waren Millionen Leute in der Kantine.","Ich hab dir das schon tausendmal gesagt.","Mein Rucksack wiegt eine Tonne."]},
Ironie:{l:1,c:"Gegensätze",d:"Man sagt das Gegenteil von dem, was man meint.",w:"spöttisch, kritisch, humorvoll",s:"Alltag, Satire, Kommentare im Internet.",t:"Sag das Gegenteil: „Na super, …“, „Toll, …“",ex:["Du bist ja wieder super pünktlich! (zu jemandem, der zu spät kommt)","Was für ein herrliches Wetter! (bei Sturm)","Danke für deine Hilfe! (wenn keiner geholfen hat)","Toll, die Hausübung ist weg.","Na super, schon wieder Regen."]},
"Rhetorische Frage":{l:1,c:"Frage & Ausruf",d:"Eine Frage, auf die keine Antwort erwartet wird.",w:"bezieht die Zuhörer ein, betont die Aussage",s:"Diskussionen, Streit mit den Eltern, Reden.",t:"„Wer will schon …?“, „Bin ich …?“",ex:["Bin ich dein Diener?","Wie oft soll ich das noch sagen?","Ist das dein Ernst?","Wer will schon verlieren?","Wer hat schon gern Montag?"]},
"Ausruf (Exclamatio)":{l:1,c:"Frage & Ausruf",d:"Ein Ausruf, der Gefühl oder Nachdruck zeigt.",w:"emotional, verleiht Nachdruck",s:"Fußballkommentare, Chats, Gefühlsausbrüche.",t:"„Was für ein …!“, „Endlich …!“, „Oh nein, …!“",ex:["Endlich Ferien!","Oh nein, nicht schon wieder!","Was für ein Tor!","Wie schön!","Was für ein Tag!"]},
Klimax:{l:1,c:"Aufzählen & Steigern",d:"Mehrere Glieder steigern sich vom Schwächeren zum Stärkeren.",w:"baut Spannung auf, Höhepunkt am Schluss",s:"Reden und spannende Geschichten, die auf einen Höhepunkt zulaufen.",t:"„erst …, dann …, dann sogar …“ – immer stärker",ex:["Ich war müde, erschöpft, total am Ende.","Er flüsterte, sprach, schrie.","Erst ein Tropfen, dann ein Regen, dann eine Sintflut.","Gut, besser, am besten.","Er kam, sah und siegte."]},
Akkumulation:{l:1,c:"Aufzählen & Steigern",d:"Anhäufung von Begriffen, die zu einem Oberbegriff gehören.",w:"zeigt Fülle und Vielfalt",s:"Beschreibungen in Geschichten und Werbung.",t:"„…, …, …, … – (alles gehört zusammen)“",ex:["Hefte, Bücher, Stifte, Laptop – mein Rucksack platzt.","Hupen, Schreien, Bremsen – der Verkehr war ein Chaos.","Es gab Kuchen, Kekse, Torte und Eis.","Äpfel, Birnen, Kirschen – alles lag am Tisch."]},
Ellipse:{l:1,c:"Satzbau",d:"Satzteile werden weggelassen, der Sinn bleibt klar.",w:"knapp, dynamisch, umgangssprachlich",s:"Chat-Nachrichten, Schlagzeilen, Umgangssprache.",t:"Kurz, ohne ganzen Satz: „Kein Wunder.“, „Ich rein, er raus.“",ex:["Ende gut, alles gut.","Kein Wunder.","Was nun?","Ich rein, er raus.","Je früher, desto besser."]},
Epipher:{l:2,c:"Wiederholung & Klang",d:"Dasselbe Wort steht am Ende aufeinanderfolgender Sätze oder Satzteile.",w:"betont das Schlusswort, bleibt im Kopf",s:"Reden und Liedrefrains, die immer gleich enden.",t:"„… will Pizza, … will Pizza, alle wollen Pizza.“",ex:["Ich esse Pizza, du isst Pizza, wir alle essen Pizza.","Sie lacht über mich, er lacht über mich, alle lachen über mich.","Der Lehrer will Ruhe, die Eltern wollen Ruhe, ich will Ruhe.","Was ich will, ist Freiheit. Was du brauchst, ist Freiheit."]},
Litotes:{l:2,c:"Über- & Untertreiben",d:"Untertreibung durch Verneinung des Gegenteils.",w:"vorsichtig, bescheiden – meint oft mehr",s:"Höfliche Kritik und Feedback: „Das war nicht ganz optimal.“",t:"„nicht gerade …“, „nicht ohne“, „nicht übel“",ex:["Die Prüfung war nicht ohne.","Er ist nicht gerade der Schnellste.","Das war nicht ganz unwichtig.","Nicht übel!","Das ist nicht schlecht."]},
Euphemismus:{l:2,c:"Über- & Untertreiben",d:"Etwas Unangenehmes wird mit einem schöneren Wort umschrieben.",w:"mildert, beschönigt, verschleiert",s:"Firmen-Mitteilungen, Politik und höfliche Gespräche.",t:"Sag's netter: „etwas knapp bei Kasse“ statt „pleite“",ex:["Ich bin gerade etwas knapp bei Kasse.","Er ist ein bisserl kreativ mit der Wahrheit.","Die Firma hat Mitarbeiter freigesetzt.","Ich bin nicht dick, nur vollschlank.","Er ist von uns gegangen."]},
Antithese:{l:2,c:"Gegensätze",d:"Gegensätzliche Begriffe oder Gedanken werden gegenübergestellt.",w:"zeigt Spannung und Gegensätze, regt zum Nachdenken an",s:"Sprichwörter, Werbung und Reden.",t:"„Der eine …, der andere …“, „außen …, innen …“",ex:["Heute top, morgen Flop.","Der eine lernt, der andere zockt.","Außen hart, innen weich.","Viele sind berufen, wenige auserwählt.","Der Geist ist willig, aber das Fleisch ist schwach."]},
Oxymoron:{l:2,c:"Gegensätze",d:"Zwei sich widersprechende Begriffe werden direkt verbunden.",w:"überrascht, macht neugierig",s:"Gedichte, Buch- und Filmtitel, Werbung.",t:"Zwei Gegensätze in einem Ausdruck: „laute Stille“, „eisige Hitze“",ex:["eisige Hitze","Hassliebe","offenes Geheimnis","lautlose Explosion","bittersüß"]},
Parallelismus:{l:2,c:"Satzbau",d:"Aufeinanderfolgende Sätze haben den gleichen Satzbau.",w:"ordnet, gibt Rhythmus, leicht zu merken",s:"Werbeslogans und Gedichte.",t:"Zweimal gleich gebaut: „Am Morgen …, am Abend …“",ex:["Der Himmel ist blau, die Wiese ist grün.","Am Morgen Schule, am Abend Training.","Schnell lief der Hund, langsam folgte die Katze.","Heiß ist der Tee, kalt ist der Kaffee."]},
"Satzabbruch (Aposiopese)":{l:2,c:"Satzbau",d:"Ein Satz wird bewusst mittendrin abgebrochen.",w:"erzeugt Spannung, wirkt drohend oder sprachlos",s:"Drohungen, Krimis und spannende Erzählungen.",t:"„Wenn du …, dann …“ – und abbrechen!",ex:["Wenn du das noch einmal machst …","Ich hätte fast …","Das ist ja wohl die …","Wenn das deine Mama wüsste …","Wenn ich dich erwische, dann …"]},
Antiklimax:{l:3,c:"Aufzählen & Steigern",d:"Absteigende Reihe – vom Wichtigen zum Unwichtigen.",w:"überraschend, oft komisch oder ironisch",s:"Comedy und Satire – der Witz steckt im enttäuschenden Schluss.",t:"Groß, größer – und dann was Lächerliches",ex:["Er war Held, Retter und Hausmeister.","Ich habe Stürme überstanden, Kriege überlebt – und einen Schnupfen bekommen.","Sie gewann Ruhm, Reichtum und einen Gutschein.","Sie verlor ihr Haus, ihr Auto und ihren Regenschirm."]},
Chiasmus:{l:3,c:"Satzbau",d:"Satzglieder werden überkreuz gestellt (A-B / B-A).",w:"hebt Gegensätze kunstvoll hervor",s:"Gedichte und berühmte Zitate.",t:"Spiegeln: „Groß war …, … war klein.“",ex:["Groß war der Hunger, die Portion war klein.","Die Nacht ist kalt, warm ist mein Bett.","Ich esse, um zu leben, und lebe nicht, um zu essen.","Die Kunst ist lang, kurz ist das Leben."]},
Pleonasmus:{l:3,c:"Doppelt gemoppelt",d:"Eine überflüssige Ergänzung – die Info steckt schon im Wort.",w:"betont – oder ist einfach ein Stilfehler",s:"Alltagssprache, oft ungewollt.",t:"Doppelt sagen: „runde Kugel“, „alter Greis“",ex:["eine runde Kugel","ein alter Greis","nasses Wasser","eine tote Leiche","ein weißer Schimmel"]},
Tautologie:{l:3,c:"Doppelt gemoppelt",d:"Zwei gleichbedeutende Wörter derselben Wortart werden verbunden.",w:"verstärkt, gibt Nachdruck",s:"Reden, Verträge und feste Redewendungen.",t:"„voll und ganz“, „einzig und allein“, „nie und nimmer“",ex:["voll und ganz","einzig und allein","Hilfe und Beistand","angst und bange","nie und nimmer"]}
};

const LV=["","Leicht","Mittel","Schwer"];
const COLORS=["#46d5e6","#ff8a3d","#ffd23f","#7cdb6b","#ff5fa2","#a78bfa","#3d8bff","#2ec4a6","#c0794f","#e0a8ff","#b4e04a","#f2f2f2","#2d3a8c","#4a4f5c","#8e2c48","#1f7a7a","#ffb38a","#c9a227","#9ad8ff","#6f8f3a"];
const COLOR_NAMES=["Türkis","Orange","Gelb","Grün","Pink","Lila","Blau","Mint","Braun","Flieder","Limette","Weiß","Marine","Schwarz","Weinrot","Petrol","Pfirsich","Gold","Himmelblau","Oliv"];
// Klimax-Treppe: Wörter in richtiger Reihenfolge (schwach -> stark)
const KLIMAX=[["flüstern","sprechen","schreien"],["Tropfen","Regen","Sintflut"],["gut","besser","am besten"],["Hügel","Berg","Gebirge"],["Funke","Feuer","Flächenbrand"],["kichern","lachen","sich kaputtlachen"],["müde","erschöpft","total am Ende"],["Dorf","Stadt","Weltstadt"],["Bach","Fluss","Ozean"],["Sekunde","Stunde","Ewigkeit"],["mögen","lieben","vergöttern"],["Brise","Sturm","Orkan"],["Kratzer","Wunde","Knochenbruch"],["warm","heiß","glühend"]];
// Verwechslungs-Paare (für die Sortiermaschine) mit Erklärung des Unterschieds
const PAIRS=[
["Metapher","Vergleich","Der Vergleich braucht „wie“ oder „als“. Die Metapher setzt direkt gleich."],
["Anapher","Epipher","Anapher = Wiederholung am Anfang, Epipher = Wiederholung am Ende."],
["Hyperbel","Litotes","Hyperbel übertreibt, Litotes untertreibt („nicht schlecht“)."],
["Litotes","Euphemismus","Litotes verneint das Gegenteil, Euphemismus ersetzt durch ein schöneres Wort."],
["Antithese","Oxymoron","Antithese: Gegensätze in zwei Satzteilen. Oxymoron: Gegensätze in einem Ausdruck."],
["Parallelismus","Chiasmus","Parallelismus: gleiche Reihenfolge. Chiasmus: gespiegelt (A-B, B-A)."],
["Personifikation","Vergleich","Personifikation gibt Dingen menschliche Eigenschaften – ohne „wie“."],
["Rhetorische Frage","Ausruf (Exclamatio)","Rhetorische Frage endet mit „?“, will aber keine Antwort. Ausruf endet mit „!“."],
["Klimax","Antiklimax","Klimax steigert nach oben, Antiklimax fällt nach unten."],
["Akkumulation","Klimax","Akkumulation zählt gleichrangig auf, Klimax steigert."],
["Ellipse","Satzabbruch (Aposiopese)","Ellipse lässt Unwichtiges weg, der Satz ist trotzdem fertig. Aposiopese bricht mittendrin ab."],
["Alliteration","Anapher","Alliteration: gleicher Anfangslaut. Anapher: dasselbe ganze Wort am Anfang."],
["Ironie","Hyperbel","Ironie meint das Gegenteil, Hyperbel übertreibt nur."],
["Pleonasmus","Tautologie","Pleonasmus: Info steckt schon im Wort („weißer Schimmel“). Tautologie: zwei gleiche Wörter („voll und ganz“)."]];
// Lückensätze: [Satz mit ___, richtige Lösung, falsche Lösungen, Stilmittel]
const GAPS=[
["Er ist stark ___ ein Bär.","wie",["und","weil"],"Vergleich"],
["Sie rennt schneller ___ der Wind.","als",["wie ob","mit"],"Vergleich"],
["Ich hab dir das schon ___ gesagt.","tausendmal",["zweimal","gestern"],"Hyperbel"],
["Der Mathe-Test hat ___ gedauert.","eine Ewigkeit",["eine Stunde","nicht lang"],"Hyperbel"],
["Mein Wecker ___ mich an.","schreit",["klingelt","piepst"],"Personifikation"],
["Die Sonne ___ vom Himmel.","lacht",["scheint","leuchtet"],"Personifikation"],
["Wir wollen Pizza. ___ wollen Pommes.","Wir",["Sie","Alle"],"Anapher"],
["Mein Zimmer ist ein ___.","Schlachtfeld",["Raum","Zimmer"],"Metapher"],
["Milch macht müde ___ munter.","Männer",["Kinder","Leute"],"Alliteration"],
["Pizza, Pasta, ___!","Party",["Feier","Abend"],"Alliteration"],
["Wer hat schon gern ___?","Montag",["Hunger","recht"],"Rhetorische Frage"],
["Endlich ___!","Ferien",["Schule","Montag"],"Ausruf (Exclamatio)"],
["Er flüsterte, sprach, ___.","schrie",["schwieg","nickte"],"Klimax"],
["Ende gut, ___ gut.","alles",["nichts","war"],"Ellipse"],
["Na super, ___ Wetter! (bei Sturm)","herrliches",["schlechtes","nasses"],"Ironie"],
["Hefte, Bücher, ___ – mein Rucksack platzt.","Stifte, Laptop",["und dann","leider"],"Akkumulation"],
["Ich esse Pizza, du isst ___.","Pizza",["Pasta","Salat"],"Epipher"],
["Das Essen war nicht ___.","schlecht",["gut","warm"],"Litotes"],
["Ich bin gerade etwas ___ bei Kasse.","knapp",["pleite","arm"],"Euphemismus"],
["Außen hart, innen ___.","weich",["hart","warm"],"Antithese"],
["Es herrschte eine ___ Stille.","laute",["ruhige","kurze"],"Oxymoron"],
["Das ist ein offenes ___.","Geheimnis",["Fenster","Buch"],"Oxymoron"],
["Am Morgen Schule, am Abend ___.","Training",["müde","schlafen gehen"],"Parallelismus"],
["Wenn du das noch einmal machst, dann ___","…",["gibt's Ärger.","rufe ich an."],"Satzabbruch (Aposiopese)"],
["Er war Held, Retter und ___.","Hausmeister",["Superstar","König"],"Antiklimax"],
["Die Nacht ist kalt, ___ ist mein Bett.","warm",["kalt","weich"],"Chiasmus"],
["ein weißer ___","Schimmel",["Hund","Tag"],"Pleonasmus"],
["voll und ___","ganz",["leer","halb"],"Tautologie"]];
// Wortkiste für den Alliterations-Automaten
const ALLIT={M:["Milch","macht","müde","Männer","Mathe","Montag","Mama","Maus"],P:["Pizza","Pasta","Party","Papa","Pause","Pommes","packt"],K:["Kinder","kaufen","Kekse","Kakao","Katzen","kalt"],B:["Bücher","Bananen","bunte","Bären","Ball","Bus"],F:["Fußball","Freitag","Ferien","frech","Fische","fliegen"],T:["Tante","trinkt","Tee","Torte","tanzen","Tisch"],L:["Lehrer","lachen","laut","Lampe","Limo","lesen"],G:["Gurken","gut","Garten","Gänse","gähnen","Gold"],S:["Sonne","Sand","Sommer","super","singen","Salat"],H:["Hunde","hüpfen","Heu","Haus","heiß","Hose"]};

// ---------- Schul-Map ----------
// Begehbar = Räume + Gänge + Türen. obst = Möbel mit Kollision. deco = Möbel ohne Kollision.
const MAP={W:2620,H:1900,WALL:44,
rooms:[
{id:"edv",n:"EDV-Saal",x:80,y:80,w:480,h:360,fl:"tile",f:"#5d6b80"},
{id:"bib",n:"Bibliothek",x:680,y:80,w:520,h:360,fl:"wood",f:"#8a6240"},
{id:"dir",n:"Direktion",x:1320,y:80,w:400,h:360,fl:"carpet",f:"#6e3f4f"},
{id:"mus",n:"Musikraum",x:1840,y:80,w:440,h:360,fl:"wood",f:"#7a5a3a"},
{id:"chem",n:"Chemielabor",x:80,y:740,w:480,h:380,fl:"tile",f:"#cfd8d6"},
{id:"aula",n:"Aula",x:680,y:740,w:640,h:440,fl:"wood",f:"#9a6a3e"},
{id:"kan",n:"Kantine",x:1440,y:740,w:400,h:380,fl:"check",f:"#d9d2c0"},
{id:"turn",n:"Turnsaal",x:1960,y:740,w:560,h:520,fl:"gym",f:"#c9934f"},
{id:"kla",n:"Klassenzimmer",x:80,y:1460,w:520,h:360,fl:"wood",f:"#a07a52"},
{id:"haus",n:"Hausmeister",x:720,y:1460,w:360,h:300,fl:"concrete",f:"#6f7377"},
{id:"srv",n:"Serverraum",x:1200,y:1460,w:360,h:300,fl:"tile",f:"#3a4656"},
{id:"elab",n:"Elektroniklabor",x:1680,y:1460,w:400,h:330,fl:"tile",f:"#3c5450"},
{id:"pruef",n:"Prüfungsraum",x:2180,y:1460,w:380,h:330,fl:"wood",f:"#8f6c48"}],
halls:[{x:80,y:520,w:2200,h:140,n:"Gang Nord"},{x:80,y:1260,w:2480,h:120,n:"Gang Süd"}],
doors:[{x:250,y:430,w:140,h:100},{x:870,y:430,w:140,h:100},{x:1450,y:430,w:140,h:100},{x:1990,y:430,w:140,h:100},
{x:250,y:650,w:140,h:100},{x:930,y:650,w:140,h:100},{x:1570,y:650,w:140,h:100},{x:2090,y:650,w:140,h:100},
{x:250,y:1110,w:140,h:160},{x:930,y:1170,w:140,h:100},{x:1570,y:1110,w:140,h:160},{x:2020,y:1240,w:140,h:40},
{x:270,y:1370,w:140,h:100},{x:830,y:1370,w:140,h:100},{x:1310,y:1370,w:140,h:100},{x:1810,y:1370,w:140,h:100},{x:2400,y:1370,w:140,h:100}],
obst:[
{x:150,y:240,w:190,h:36,k:"pcdesk"},{x:150,y:330,w:190,h:36,k:"pcdesk"},
{x:700,y:250,w:150,h:38,k:"shelf"},{x:1010,y:250,w:170,h:38,k:"shelf"},
{x:1470,y:230,w:130,h:52,k:"bossdesk"},
{x:1880,y:250,w:130,h:60,k:"piano"},{x:2170,y:185,w:76,h:66,k:"drums"},
{x:190,y:900,w:260,h:46,k:"bench"},{x:90,y:960,w:40,h:120,k:"cabinet"},
{x:1480,y:880,w:110,h:40,k:"table"},{x:1720,y:880,w:110,h:40,k:"table"},{x:1480,y:990,w:110,h:40,k:"table"},{x:1720,y:990,w:110,h:40,k:"table"},
{x:150,y:1600,w:290,h:30,k:"desk"},{x:150,y:1690,w:290,h:30,k:"desk"},{x:480,y:1730,w:100,h:44,k:"tdesk"},
{x:1010,y:1500,w:52,h:110,k:"rack2"},
{x:1230,y:1580,w:36,h:140,k:"rack"},{x:1290,y:1580,w:36,h:140,k:"rack"},
{x:1730,y:1610,w:200,h:44,k:"elbench"},{x:2010,y:1540,w:44,h:130,k:"parts"},
{x:2215,y:1600,w:54,h:32,k:"exdesk"},{x:2325,y:1600,w:54,h:32,k:"exdesk"},{x:2435,y:1600,w:54,h:32,k:"exdesk"},{x:2215,y:1690,w:54,h:32,k:"exdesk"},{x:2325,y:1690,w:54,h:32,k:"exdesk"},{x:2435,y:1690,w:54,h:32,k:"exdesk"}],
deco:[
{x:100,y:150,k:"plant"},{x:600,y:330,k:"sofa"},{x:1180,y:395,k:"plant"},{x:1350,y:380,k:"sofa2"},{x:1700,y:380,k:"plant"},
{x:2240,y:400,k:"stand"},{x:2120,y:400,k:"stand"},{x:520,y:830,k:"skeleton"},{x:700,y:1100,k:"chairs"},{x:1100,y:1100,k:"chairs"},
{x:2050,y:1180,k:"mat"},{x:2320,y:1000,k:"ball"},{x:560,y:1500,k:"plant"},{x:740,y:1700,k:"bucket"},{x:1530,y:1740,k:"plant"},
{x:1290,y:1080,k:"plant"},{x:2250,y:620,k:"plant"},{x:110,y:1300,k:"plant"},{x:1720,y:1760,k:"robot"},{x:2540,y:1520,k:"plant"}],
stations:[
{id:1,x:160,y:170,r:"edv",k:"quiz",n:"Computer"},{id:2,x:470,y:350,r:"edv",k:"gap",n:"Whiteboard"},
{id:3,x:780,y:160,r:"bib",k:"def",n:"Bücherregal"},{id:4,x:1110,y:360,r:"bib",k:"wires",n:"Karteikasten"},{id:5,x:1110,y:160,r:"bib",k:"rain",n:"Lesecke"},
{id:6,x:1400,y:170,r:"dir",k:"sort",n:"Akten"},{id:7,x:1640,y:370,r:"dir",k:"gap",n:"Aktenschrank"},
{id:8,x:2080,y:170,r:"mus",k:"allit",n:"Notenständer"},{id:9,x:2190,y:370,r:"mus",k:"rain",n:"Mischpult"},
{id:10,x:160,y:830,r:"chem",k:"wires",n:"Periodensystem"},{id:11,x:470,y:1050,r:"chem",k:"sort",n:"Reagenzgläser"},
{id:12,x:1240,y:1110,r:"aula",k:"stairs",n:"Rednerpult"},
{id:13,x:1520,y:810,r:"kan",k:"quiz",n:"Essensausgabe"},{id:14,x:1780,y:1070,r:"kan",k:"allit",n:"Getränkeautomat"},
{id:15,x:2060,y:830,r:"turn",k:"stairs",n:"Geräteraum"},{id:16,x:2440,y:1180,r:"turn",k:"rain",n:"Basketballkorb"},
{id:17,x:170,y:1540,r:"kla",k:"gap",n:"Tafel"},{id:18,x:540,y:1660,r:"kla",k:"def",n:"Lehrertisch"},
{id:19,x:960,y:1690,r:"haus",k:"wires",n:"Werkbank"},{id:20,x:1480,y:1700,r:"srv",k:"sort",n:"Backup-Konsole"},
{id:21,x:1760,y:1540,r:"elab",k:"wires",n:"Lötstation"},{id:22,x:1960,y:1740,r:"elab",k:"rain",n:"Oszilloskop"},
{id:23,x:2240,y:1540,r:"pruef",k:"exam",n:"Prüfungsbogen"},{id:24,x:2480,y:1760,r:"pruef",k:"gap",n:"Lehrerpult"}],
fix:{light:{x:780,y:1520,r:"haus",n:"Sicherungskasten"},wifi:{x:1460,y:1530,r:"srv",n:"Router"},fire:{x:1680,y:160,r:"dir",n:"Brandmeldezentrale"}},
bell:{x:1000,y:900},spawn:{x:1000,y:1010}};
const TASKNAMES={quiz:"Stilmittel erkennen",def:"Definition zuordnen",gap:"Lückensatz",wires:"Kabel verbinden",sort:"Sortiermaschine",rain:"Wörterregen",stairs:"Klimax-Treppe",allit:"Alliterations-Automat",exam:"Prüfung"};
const SABS={light:{n:"Stromausfall",t:"Licht aus – die Crew sieht fast nichts.",fix:"Sicherungskasten im Hausmeister-Raum"},
wifi:{n:"WLAN weg",t:"Aufgabenliste, Fortschritt und Pfeile verschwinden.",fix:"Router im Serverraum"},
fire:{n:"Feueralarm",t:"Wird er nicht rechtzeitig gestoppt, gewinnen die Impostors!",fix:"Brandmeldezentrale in der Direktion"}};
const roomAt=(x,y)=>{for(const r of MAP.rooms)if(x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)return r;for(const h of MAP.halls)if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h;return null};

// ---------- Lüftungsschächte, Überwachung, Kameras ----------
MAP.vents=[{id:1,x:500,y:150,r:"edv",to:[2,3]},{id:2,x:180,y:1085,r:"chem",to:[1,3]},{id:3,x:520,y:1520,r:"kla",to:[1,2]},
{id:4,x:1380,y:330,r:"dir",to:[5,6]},{id:5,x:1800,y:800,r:"kan",to:[4,6]},{id:6,x:1250,y:1515,r:"srv",to:[4,5,10]},
{id:7,x:2240,y:150,r:"mus",to:[8,9]},{id:8,x:2470,y:800,r:"turn",to:[7,9,11]},{id:9,x:920,y:1600,r:"haus",to:[7,8]},
{id:10,x:2050,y:1730,r:"elab",to:[6,11]},{id:11,x:2520,y:1640,r:"pruef",to:[8,10]}];
MAP.sec={x:1540,y:340,r:"dir",n:"Überwachung"};
MAP.cams=[{x:1180,y:590,n:"Gang Nord",w:620,h:300},{x:1000,y:980,n:"Aula",w:620,h:440},{x:1150,y:1320,n:"Gang Süd West",w:620,h:300},{x:2050,y:1320,n:"Gang Süd Ost",w:620,h:300}];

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
const ROLES2={det:{n:"Detektiv",d:"Du siehst die frischen Fußspuren aller Spieler.",c:"#46d5e6"},tea:{n:"Lehrer",d:"Einmal pro Runde kannst du jemanden beschützen.",c:"#7cdb6b"},
eng:{n:"Ingenieur",d:"Du kannst wie der Impostor durch die Lüftungsschächte kriechen.",c:"#ff8a3d"},elec:{n:"Elektrotechniker",d:"Du siehst immer, wie viele Spieler noch leben.",c:"#ffd23f"}};

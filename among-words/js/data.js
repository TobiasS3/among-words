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
Chiasmus:{l:3,c:"Satzbau",d:"Satzglieder werden überkreuz gestellt (A-B / B-A).",w:"hebt Gegensätze kunstvoll hervor",s:"Gedichte und berühmte Zitate.",t:"Spiegeln: „Groß war …, … war klein.“",ex:["Groß war der Hunger, klein die Portion.","Die Nacht ist kalt, warm ist mein Bett.","Ich esse, um zu leben, und lebe nicht, um zu essen.","Die Kunst ist lang, kurz ist das Leben."]},
Pleonasmus:{l:3,c:"Doppelt gemoppelt",d:"Eine überflüssige Ergänzung – die Info steckt schon im Wort.",w:"betont – oder ist einfach ein Stilfehler",s:"Alltagssprache, oft ungewollt.",t:"Doppelt sagen: „runde Kugel“, „alter Greis“",ex:["eine runde Kugel","ein alter Greis","nasses Wasser","eine tote Leiche","ein weißer Schimmel"]},
Tautologie:{l:3,c:"Doppelt gemoppelt",d:"Zwei gleichbedeutende Wörter derselben Wortart werden verbunden.",w:"verstärkt, gibt Nachdruck",s:"Reden, Verträge und feste Redewendungen.",t:"„voll und ganz“, „einzig und allein“, „nie und nimmer“",ex:["voll und ganz","einzig und allein","Hilfe und Beistand","angst und bange","nie und nimmer"]}
};
const LV=["","Leicht","Mittel","Schwer"];
// Steigerungen für die Klimax-Aufgabe (in richtiger Reihenfolge)
const KLIMAX=[["flüstern","sprechen","schreien"],["Tropfen","Regen","Sintflut"],["gut","besser","am besten"],["Hügel","Berg","Gebirge"],["Funke","Feuer","Flächenbrand"],["kichern","lachen","sich kaputtlachen"],["müde","erschöpft","total am Ende"],["Dorf","Stadt","Weltstadt"],["Bach","Fluss","Ozean"],["Sekunde","Stunde","Ewigkeit"],["mögen","lieben","vergöttern"],["Brise","Sturm","Orkan"]];
const COLORS=["#46d5e6","#ff8a3d","#ffd23f","#7cdb6b","#ff5fa2","#a78bfa","#3d8bff","#2ec4a6","#c0794f","#e0a8ff","#b4e04a","#f2f2f2"];
const COLOR_NAMES=["Türkis","Orange","Gelb","Grün","Pink","Lila","Blau","Mint","Braun","Flieder","Limette","Weiß"];

// ---------- Schul-Map ----------
// Begehbar = Räume + Gänge + Türen. Hindernisse = Möbel mit Kollision.
const MAP={W:2620,H:1900,
rooms:[
{id:"edv",n:"EDV-Saal",x:80,y:80,w:480,h:360,f:"#283547"},
{id:"bib",n:"Bibliothek",x:680,y:80,w:520,h:360,f:"#4a3628"},
{id:"dir",n:"Direktion",x:1320,y:80,w:400,h:360,f:"#3b2f47"},
{id:"mus",n:"Musikraum",x:1840,y:80,w:440,h:360,f:"#2b4536"},
{id:"chem",n:"Chemielabor",x:80,y:740,w:480,h:380,f:"#284848"},
{id:"aula",n:"Aula",x:680,y:740,w:640,h:440,f:"#53402b"},
{id:"kan",n:"Kantine",x:1440,y:740,w:400,h:380,f:"#45453a"},
{id:"turn",n:"Turnsaal",x:1960,y:740,w:560,h:520,f:"#7a5530"},
{id:"kla",n:"Klassenzimmer",x:80,y:1460,w:520,h:360,f:"#36405a"},
{id:"haus",n:"Hausmeister",x:720,y:1460,w:360,h:300,f:"#3a3a3c"},
{id:"srv",n:"Serverraum",x:1200,y:1460,w:360,h:300,f:"#1c2731"}],
halls:[{x:80,y:520,w:2200,h:140,n:"Gang Nord"},{x:80,y:1260,w:2120,h:120,n:"Gang Süd"}],
doors:[{x:270,y:430,w:100,h:100},{x:890,y:430,w:100,h:100},{x:1470,y:430,w:100,h:100},{x:2010,y:430,w:100,h:100},
{x:270,y:650,w:100,h:100},{x:940,y:650,w:120,h:100},{x:1590,y:650,w:100,h:100},{x:2110,y:650,w:100,h:100},
{x:270,y:1110,w:100,h:160},{x:950,y:1170,w:100,h:100},{x:1590,y:1110,w:100,h:160},{x:2050,y:1240,w:100,h:40},
{x:290,y:1370,w:100,h:100},{x:850,y:1370,w:100,h:100},{x:1330,y:1370,w:100,h:100}],
obst:[
{x:140,y:250,w:240,h:34,k:"desk"},{x:720,y:240,w:140,h:40,k:"shelf"},{x:1000,y:240,w:160,h:40,k:"shelf"},
{x:200,y:920,w:240,h:44,k:"bench"},{x:1500,y:890,w:120,h:40,k:"table"},{x:1680,y:890,w:120,h:40,k:"table"},{x:1500,y:990,w:120,h:40,k:"table"},{x:1680,y:990,w:120,h:40,k:"table"},
{x:160,y:1620,w:280,h:26,k:"desk"},{x:160,y:1700,w:280,h:26,k:"desk"},{x:1880,y:250,w:120,h:60,k:"piano"},{x:1260,y:1560,w:40,h:150,k:"rack"},{x:1360,y:1560,w:40,h:150,k:"rack"}],
stations:[
{id:1,x:160,y:170,r:"edv",k:"quiz",n:"Computer"},{id:2,x:470,y:350,r:"edv",k:"sort",n:"Whiteboard"},
{id:3,x:780,y:160,r:"bib",k:"def",n:"Bücherregal"},{id:4,x:1110,y:360,r:"bib",k:"match",n:"Karteikasten"},{id:5,x:1110,y:150,r:"bib",k:"tf",n:"Lesecke"},
{id:6,x:1420,y:170,r:"dir",k:"wirkung",n:"Schreibtisch"},{id:7,x:1620,y:370,r:"dir",k:"tf",n:"Aktenschrank"},
{id:8,x:2080,y:170,r:"mus",k:"sprint",n:"Notenständer"},{id:9,x:2190,y:370,r:"mus",k:"quiz",n:"Mischpult"},
{id:10,x:160,y:830,r:"chem",k:"group",n:"Periodensystem"},{id:11,x:470,y:1050,r:"chem",k:"match",n:"Reagenzgläser"},
{id:12,x:1240,y:1110,r:"aula",k:"def",n:"Rednerpult"},
{id:13,x:1520,y:810,r:"kan",k:"quiz",n:"Essensausgabe"},{id:14,x:1770,y:1060,r:"kan",k:"sort",n:"Getränkeautomat"},
{id:15,x:2060,y:830,r:"turn",k:"sprint",n:"Geräteraum"},{id:16,x:2440,y:1180,r:"turn",k:"tf",n:"Basketballkorb"},
{id:17,x:170,y:1540,r:"kla",k:"quiz",n:"Tafel"},{id:18,x:530,y:1760,r:"kla",k:"wirkung",n:"Lehrertisch"},
{id:19,x:1000,y:1690,r:"haus",k:"group",n:"Werkbank"},{id:20,x:1480,y:1700,r:"srv",k:"match",n:"Backup-Konsole"}],
fix:{light:{x:780,y:1520,r:"haus",n:"Sicherungskasten"},wifi:{x:1460,y:1520,r:"srv",n:"Router"},fire:{x:1680,y:150,r:"dir",n:"Brandmeldezentrale"}},
bell:{x:1000,y:880},spawn:{x:1000,y:1010}};
const TASKNAMES={quiz:"Stilmittel erkennen",def:"Definition zuordnen",wirkung:"Wirkung erkennen",group:"Gruppe finden",tf:"Richtig oder falsch?",sprint:"Stilmittel-Sprint",match:"Paare verbinden",sort:"Klimax bauen"};
const SABS={light:{n:"Stromausfall",t:"Licht aus – die Crew sieht fast nichts.",fix:"Sicherungskasten im Hausmeister-Raum"},
wifi:{n:"WLAN weg",t:"Aufgabenliste und Fortschritt verschwinden.",fix:"Router im Serverraum"},
fire:{n:"Feueralarm",t:"Wird er nicht rechtzeitig gestoppt, gewinnen die Impostors!",fix:"Brandmeldezentrale in der Direktion"}};
const roomAt=(x,y)=>{for(const r of MAP.rooms)if(x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)return r;for(const h of MAP.halls)if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h;return null};

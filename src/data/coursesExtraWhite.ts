// More opening courses for White (part 3): theory, variations and why each key move is played.
// Original text by DeepChess. Every line is checked by scripts/check-courses.mjs (legality) and
// scripts/check-courses-engine.mjs (Stockfish).
import { L, ln, type CourseData } from './courses.ts';

export const EXTRA_WHITE: CourseData[] = [
  // ------------------------------------------------------------------ Four Knights
  {
    id: 'four-knights',
    side: 'white',
    name: L('Partida de los Cuatro Caballos', 'Four Knights Game'),
    eco: 'C46–C49',
    families: ['Four Knights Game'],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'Tras 1.e4 e5 2.Cf3 Cc6 3.Cc3 Cf6 los cuatro caballos están fuera. Es una apertura clásica, sencilla y sana: desarrollo rápido, enroque y lucha por el centro con d4 o con la presión del alfil en b5. Ideal para aprender los principios sin memorizar mucho.',
        'After 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 all four knights are out. It is a classical, simple and sound opening: quick development, castling and a fight for the centre with d4 or with the bishop\'s pressure from b5. Ideal for learning the principles without much memorising.',
      ),
      goals: [
        L('Desarrollar caballos antes que alfiles y enrocar pronto.', 'Develop knights before bishops and castle early.'),
        L('Elegir entre la Española (4.Ab5), tranquila, y la Escocesa (4.d4), más abierta.', 'Choose between the Spanish (4.Bb5), calm, and the Scotch (4.d4), more open.'),
        L('En la Española, clavar el caballo de f6 con Ag5 y presionar e5.', 'In the Spanish, pin the f6 knight with Bg5 and press on e5.'),
      ],
      strengths: [
        L('Muy fácil de jugar: las jugadas salen solas siguiendo los principios.', 'Very easy to play: the moves come naturally by following the principles.'),
        L('Pocas trampas y posiciones sanas para las blancas.', 'Few traps and healthy positions for White.'),
      ],
      weaknesses: [
        L('Es simétrica: con buen juego las negras igualan sin problemas.', 'It is symmetrical: with good play Black equalises easily.'),
        L('El gambito Rubinstein (4...Cd4) obliga a saber una línea concreta.', 'The Rubinstein Gambit (4...Nd4) requires knowing one concrete line.'),
      ],
      structure: L(
        'Centro con peones en e4 (y d3 o d4). En la Escocesa de cuatro caballos, tras Cxc6 bxc6 las negras tienen peones doblados en c, a cambio de un centro sólido.',
        'A centre with pawns on e4 (and d3 or d4). In the Scotch Four Knights, after Nxc6 bxc6 Black has doubled c-pawns in exchange for a solid centre.',
      ),
    },
    notes: {
      'e4 e5 Nf3 Nc6 Nc3': ['Otro caballo hacia el centro: defiende e4 y mantiene todas las opciones abiertas.', 'Another knight towards the centre: it defends e4 and keeps every option open.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6': ['Las negras copian: ya tenemos los cuatro caballos en juego.', 'Black copies: all four knights are now in play.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': ['Cuatro Caballos Española: presionamos el caballo que defiende e5.', 'Spanish Four Knights: we press the knight that defends e5.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4': ['Las negras copian otra vez. Lo más seguro ahora es enrocar.', 'Black copies again. The safest thing now is to castle.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3': ['Abrimos la diagonal del alfil de c1 y sujetamos e4.', 'We open the c1 bishop\'s diagonal and support e4.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5': ['Clavamos el caballo de f6: ya no defiende bien d5 ni h7, y Cd5 gana fuerza.', 'We pin the f6 knight: it no longer defends d5 and h7 well, and Nd5 gains strength.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3': ['Tomamos hacia el centro. A cambio de los peones doblados tenemos la pareja de alfiles y la columna b.', 'We take towards the centre. For the doubled pawns we have the bishop pair and the b-file.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 d4': ['Cuatro Caballos Escocesa: abrimos el centro de inmediato.', 'Scotch Four Knights: we open the centre at once.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6': ['Cambiamos para doblar los peones negros y quitarle al alfil el apoyo del caballo.', 'We trade to double Black\'s pawns and take away the knight that supported the bishop.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3': ['Defendemos e4 desarrollando. Si ...d5, cambiamos en d5 y enrocamos.', 'We defend e4 while developing. If ...d5, we take on d5 and castle.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4': ['El gambito Rubinstein: las negras ofrecen e5 a cambio de actividad.', 'The Rubinstein Gambit: Black offers e5 for activity.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5': ['Lo más sencillo: cambiamos y echamos al caballo de f6 con tiempo.', 'The simplest: we trade and kick the f6 knight with tempo.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3': ['Tomamos hacia el centro y abrimos la diagonal del alfil de c1.', 'We take towards the centre and open the c1 bishop\'s diagonal.'],
      'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2': ['Cubrimos el jaque ofreciendo el cambio de damas: final cómodo y sin riesgos.', 'We block the check offering a queen trade: a comfortable, risk-free endgame.'],
    },
    lines: [
      ln('spanish', L('Española simétrica (4.Ab5 Ab4)', 'Symmetrical Spanish (4.Bb5 Bb4)'), 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3', L('La línea clásica: enroque, d3 y la clavada Ag5. Tras ...Axc3 tenemos la pareja de alfiles.', 'The classical line: castling, d3 and the Bg5 pin. After ...Bxc3 we have the bishop pair.')),
      ln('scotch', L('Escocesa de cuatro caballos (4.d4)', 'Scotch Four Knights (4.d4)'), 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O Bg5 c6', L('Abrimos el centro, doblamos los peones negros con Cxc6 y jugamos con la clavada Ag5.', 'We open the centre, double Black\'s pawns with Nxc6 and play with the Bg5 pin.')),
      ln('rubinstein', L('Contra el gambito Rubinstein (4...Cd4)', 'Against the Rubinstein Gambit (4...Nd4)'), 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+ Bxe2', L('Una forma sencilla de evitar las complicaciones: cambios en cadena y un final cómodo.', 'A simple way to avoid complications: a chain of trades and a comfortable endgame.')),
    ],
  },
  // ------------------------------------------------------------------ Colle System
  {
    id: 'colle',
    side: 'white',
    name: L('Sistema Colle', 'Colle System'),
    eco: 'D05 / A46',
    families: ['Colle System'],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'El Colle es un sistema: d4, Cf3, e3, Ad3, enroque y Cbd2, casi sin importar lo que jueguen las negras. Hay dos planes: el Colle-Koltanowski (c3 y la ruptura e4) y el Colle-Zukertort (b3, Ab2 y el caballo a e5) con ataque al rey.',
        'The Colle is a system: d4, Nf3, e3, Bd3, castling and Nbd2, almost whatever Black plays. There are two plans: the Colle-Koltanowski (c3 and the e4 break) and the Colle-Zukertort (b3, Bb2 and the knight to e5) with a kingside attack.',
      ),
      goals: [
        L('Preparar la ruptura e3-e4 para abrir líneas contra el rey negro.', 'Prepare the e3-e4 break to open lines against Black\'s king.'),
        L('En el Zukertort, situar un caballo en e5 y apuntar con los alfiles al enroque.', 'In the Zukertort, post a knight on e5 and aim both bishops at the king.'),
        L('Evitar teoría: la misma estructura sirve contra casi todo.', 'Avoid theory: the same structure works against almost anything.'),
      ],
      strengths: [
        L('Muy fácil de aprender y de jugar a ritmo rápido.', 'Very easy to learn and to play at fast time controls.'),
        L('El alfil de d3 apunta a h7: hay sacrificios típicos de ataque.', 'The d3 bishop aims at h7: there are typical attacking sacrifices.'),
      ],
      weaknesses: [
        L('El alfil de c1 queda encerrado detrás de e3 (salvo en el Zukertort).', 'The c1 bishop is shut in behind e3 (except in the Zukertort).'),
        L('Es poco ambicioso si las negras juegan ...Af5 o ...g6 antes de tiempo.', 'It is not very ambitious if Black plays ...Bf5 or ...g6 early.'),
      ],
      avoids: [
        L('Toda la teoría del Gambito de Dama y de las defensas indias.', 'All the theory of the Queen\'s Gambit and the Indian defences.'),
      ],
      structure: L(
        'Peones en d4 y e3 (y c3 o b3). Tras e4 el centro se abre y el alfil de d3 y la dama atacan el enroque negro.',
        'Pawns on d4 and e3 (and c3 or b3). After e4 the centre opens and the d3 bishop and the queen attack Black\'s king.',
      ),
    },
    notes: {
      'd4 d5 Nf3': ['El caballo controla e5 y prepara el desarrollo rápido del Colle.', 'The knight controls e5 and prepares the Colle\'s quick development.'],
      'd4 d5 Nf3 Nf6 e3': ['La jugada típica del Colle: abre el alfil de f1, aunque encierra el de c1.', 'The typical Colle move: it frees the f1 bishop, though it shuts in the c1 bishop.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3': ['El alfil apunta a h7, la casilla clave del enroque negro.', 'The bishop aims at h7, the key square of Black\'s castled king.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3': ['Colle-Zukertort: el alfil de c1 saldrá por b2 para apuntar a la gran diagonal.', 'Colle-Zukertort: the c1 bishop will come out via b2 to aim down the long diagonal.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O Nbd2 b6 Ne5': ['El caballo se instala en e5, apoyado por d4 y el alfil de b2: preparamos f4 y el ataque.', 'The knight settles on e5, supported by d4 and the b2 bishop: we prepare f4 and the attack.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3': ['Colle-Koltanowski: c3 sujeta d4 y prepara la ruptura e4.', 'Colle-Koltanowski: c3 supports d4 and prepares the e4 break.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5': ['Cambiamos en c5 para ganar un tiempo: el alfil negro tendrá que volver a moverse.', 'We take on c5 to gain a tempo: Black\'s bishop has to move again.'],
      'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4': ['¡La ruptura! El centro se abre con nuestras piezas mejor colocadas hacia el flanco de rey.', 'The break! The centre opens with our pieces better placed towards the kingside.'],
      'd4 Nf6 Nf3 g6 e3': ['Contra el fianchetto también jugamos el sistema: e3, Ad3, enroque y e4.', 'Against the fianchetto we also play the system: e3, Bd3, castling and e4.'],
      'd4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 e4': ['Con el alfil de g7 apuntando a d4, ocupamos el centro con e4: centro clásico y cómodo.', 'With the g7 bishop aiming at d4, we occupy the centre with e4: a classical, comfortable centre.'],
    },
    lines: [
      ln('zukertort', L('Colle-Zukertort (b3 y Ab2)', 'Colle-Zukertort (b3 and Bb2)'), 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O Nbd2 b6 Ne5 Bb7 a3', L('El plan agresivo: alfiles hacia el rey, caballo en e5 y luego f4 y Tf3.', 'The aggressive plan: bishops towards the king, a knight on e5 and then f4 and Rf3.')),
      ln('koltanowski', L('Colle-Koltanowski (c3 y e4)', 'Colle-Koltanowski (c3 and e4)'), 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4', L('El plan clásico: todo preparado para la ruptura e4, que abre el juego a favor de las blancas.', 'The classical plan: everything ready for the e4 break, which opens the game in White\'s favour.')),
      ln('vs-kid', L('Contra el fianchetto (...g6)', 'Against the fianchetto (...g6)'), 'd4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 e4 e5 c3', L('Si las negras ponen el alfil en g7, cambiamos de idea: centro clásico con e4 y c3.', 'If Black puts the bishop on g7 we change the idea: a classical centre with e4 and c3.')),
    ],
  },
  // ------------------------------------------------------------------ Torre Attack
  {
    id: 'torre',
    side: 'white',
    name: L('Ataque Torre', 'Torre Attack'),
    eco: 'A46, A48, D03',
    families: ['Torre Attack'],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'El Ataque Torre (1.d4 Cf6 2.Cf3 e6 3.Ag5) saca el alfil a g5 para clavar el caballo antes de cerrar con e3. Después vienen c3, Cbd2 y la ruptura e4. Es un sistema sólido con ideas de ataque y poca teoría.',
        'The Torre Attack (1.d4 Nf6 2.Nf3 e6 3.Bg5) brings the bishop to g5 to pin the knight before closing with e3. Then come c3, Nbd2 and the e4 break. It is a solid system with attacking ideas and little theory.',
      ),
      goals: [
        L('Clavar el caballo de f6 para luchar por e4.', 'Pin the f6 knight to fight for e4.'),
        L('Preparar e4 con c3, Cbd2 y Ad3.', 'Prepare e4 with c3, Nbd2 and Bd3.'),
        L('Si las negras juegan ...h6, decidir entre cambiar en f6 o retirarse a h4.', 'If Black plays ...h6, decide between taking on f6 or retreating to h4.'),
      ],
      strengths: [
        L('El alfil de c1 está activo (al revés que en el Colle).', 'The c1 bishop is active (unlike in the Colle).'),
        L('El mismo esquema sirve contra ...e6, ...d5 y ...g6.', 'The same set-up works against ...e6, ...d5 and ...g6.'),
      ],
      weaknesses: [
        L('El peón de b2 queda sin defensa: cuidado con ...c5 y ...Db6.', 'The b2 pawn is left undefended: beware of ...c5 and ...Qb6.'),
        L('Las negras pueden ganar la pareja de alfiles con ...h6 y ...hxg5 o ...Cxg5 si nos descuidamos.', 'Black may win the bishop pair with ...h6 if we are careless.'),
      ],
      structure: L(
        'Peones en c3-d4-e3 (o e4), un caballo en d2 y el alfil fuera de la cadena en g5 o h4.',
        'Pawns on c3-d4-e3 (or e4), a knight on d2 and the bishop outside the chain on g5 or h4.',
      ),
    },
    notes: {
      'd4 Nf6 Nf3': ['Un desarrollo flexible que evita muchas líneas del Gambito de Dama.', 'A flexible development that avoids many Queen\'s Gambit lines.'],
      'd4 Nf6 Nf3 e6 Bg5': ['El Ataque Torre: clavamos el caballo de f6, que controla e4 y d5.', 'The Torre Attack: we pin the f6 knight, which controls e4 and d5.'],
      'd4 Nf6 Nf3 e6 Bg5 c5 e3': ['No defendemos d4 con c3 todavía: e3 lo sujeta y abre el alfil de f1.', 'We don\'t support d4 with c3 yet: e3 holds it and frees the f1 bishop.'],
      'd4 Nf6 Nf3 e6 Bg5 c5 e3 Be7 c3': ['Ahora sí c3: d4 queda muy sólido y la dama puede ir a b3 si hace falta.', 'Now c3: d4 becomes very solid and the queen can go to b3 if needed.'],
      'd4 Nf6 Nf3 e6 Bg5 c5 e3 Be7 c3 b6 Nbd2 Bb7 Bd3': ['Todo listo para enrocar y empujar e4: la idea central del Torre.', 'Everything ready to castle and push e4: the central idea of the Torre.'],
      'd4 Nf6 Nf3 g6 Bg5': ['También contra el fianchetto: el alfil molesta al caballo y vigila e7.', 'Also against the fianchetto: the bishop annoys the knight and watches e7.'],
      'd4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O c3 d6 e4': ['Centro ideal: con c3 y e4 nuestro alfil de g5 queda muy activo.', 'An ideal centre: with c3 and e4 our g5 bishop is very active.'],
      'd4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O c3 d6 e4 h6 Bh4': ['Mantenemos la clavada. Si ...g5, el alfil vuelve a g3 y los peones negros quedan avanzados.', 'We keep the pin. If ...g5, the bishop drops back to g3 and Black\'s pawns are overextended.'],
      'd4 Nf6 Nf3 d5 Bg5': ['Contra ...d5 la misma idea: alfil a g5 y luego e3, Cbd2 y c4 o e4.', 'Against ...d5 the same idea: bishop to g5, then e3, Nbd2 and c4 or e4.'],
    },
    lines: [
      ln('vs-e6', L('Contra ...e6 y ...c5', 'Against ...e6 and ...c5'), 'd4 Nf6 Nf3 e6 Bg5 c5 e3 Be7 c3 b6 Nbd2 Bb7 Bd3 O-O O-O', L('La línea típica: sólido triángulo c3-d4-e3, enroque y luego la ruptura e4.', 'The typical line: a solid c3-d4-e3 triangle, castling and then the e4 break.')),
      ln('vs-kid', L('Contra el fianchetto (...g6)', 'Against the fianchetto (...g6)'), 'd4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O c3 d6 e4 h6 Bh4', L('Contra el esquema indio de rey ocupamos el centro con c3 y e4 manteniendo la clavada.', 'Against the King\'s Indian set-up we occupy the centre with c3 and e4 while keeping the pin.')),
      ln('vs-d5', L('Contra ...d5', 'Against ...d5'), 'd4 Nf6 Nf3 d5 Bg5 e6 e3 Nbd7 Nbd2 Be7 Bd3 c5 c3 b6 O-O Bb7', L('Con ...d5 la estructura se parece a un Gambito de Dama con el alfil ya fuera.', 'With ...d5 the structure resembles a Queen\'s Gambit with the bishop already out.')),
    ],
  },
  // ------------------------------------------------------------------ Rapport-Jobava London
  {
    id: 'jobava',
    side: 'white',
    name: L('Sistema Jobava (Londres con Cc3)', 'Jobava London (London with Nc3)'),
    eco: 'D00 / A45',
    families: ['Rapport-Jobava System'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Jobava (1.d4 d5 2.Cc3 Cf6 3.Af4) es un Londres más agresivo: el caballo sale a c3 en lugar de jugar c3. Amenaza Cb5 contra c7 y a menudo las blancas enrocan largo y lanzan los peones del flanco de rey.',
        'The Jobava (1.d4 d5 2.Nc3 Nf6 3.Bf4) is a more aggressive London: the knight goes to c3 instead of playing c3. It threatens Nb5 against c7, and White often castles long and throws the kingside pawns forward.',
      ),
      goals: [
        L('Aprovechar la amenaza Cb5 contra c7, sobre todo si el alfil negro sale de f8 a d6.', 'Use the Nb5 threat against c7, especially if Black\'s bishop goes to d6.'),
        L('Enroque largo y avance h4-h5 o g4 contra el rey negro.', 'Long castling and h4-h5 or g4 against Black\'s king.'),
        L('Desarrollo rápido: Af4, e3, Dd2 o Cf3.', 'Fast development: Bf4, e3, Qd2 or Nf3.'),
      ],
      strengths: [
        L('Sorprende: muchos rivales no lo conocen.', 'It is surprising: many opponents don\'t know it.'),
        L('Posiciones con iniciativa y ataque, poco teóricas.', 'Positions with initiative and attack, low on theory.'),
      ],
      weaknesses: [
        L('El caballo de c3 bloquea el peón c, así que no hay c4 para luchar por el centro.', 'The c3 knight blocks the c-pawn, so there is no c4 to fight for the centre.'),
        L('El peón de b2 puede quedar débil frente a ...Db6.', 'The b2 pawn can be weak against ...Qb6.'),
      ],
      structure: L(
        'Peones en d4 y e3, alfil en f4 y caballo en c3. Si las negras cambian el alfil con ...Ad6, tomamos con el peón (exf4) y la columna e queda abierta.',
        'Pawns on d4 and e3, a bishop on f4 and a knight on c3. If Black trades bishops with ...Bd6, we recapture with the pawn (exf4) and the e-file opens.',
      ),
    },
    notes: {
      'd4 d5 Nc3': ['El caballo sale a c3: prepara e4 y, sobre todo, Cb5 contra c7.', 'The knight goes to c3: it prepares e4 and, above all, Nb5 against c7.'],
      'd4 d5 Nc3 Nf6 Bf4': ['El alfil sale antes de e3, como en el Londres. Juntos, Af4 y Cb5 apuntan a c7.', 'The bishop comes out before e3, as in the London. Together, Bf4 and Nb5 aim at c7.'],
      'd4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nb5': ['¡La idea del Jobava! Atacamos el alfil y amenazamos Cxc7+ si se aparta.', 'The Jobava idea! We attack the bishop and threaten Nxc7+ if it moves away.'],
      'd4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nb5 Bxf4 exf4': ['Tomamos con el peón: controlamos e5 y la columna e se abre para nuestras torres.', 'We recapture with the pawn: we control e5 and the e-file opens for our rooks.'],
      'd4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nb5 Bxf4 exf4 O-O Nf3 a6 Nc3': ['El caballo vuelve: ya cumplió su misión de forzar el cambio de alfiles.', 'The knight returns: it has done its job of forcing the bishop trade.'],
      'd4 d5 Nc3 Nf6 Bf4 c5': ['La respuesta más activa: las negras atacan el centro enseguida.', 'The most active reply: Black attacks the centre at once.'],
      'd4 d5 Nc3 Nf6 Bf4 c5 e3 cxd4 exd4': ['Tomamos con el peón de e: estructura sólida y la columna e semiabierta.', 'We recapture with the e-pawn: a solid structure and a half-open e-file.'],
      'd4 Nf6 Nc3 g6 Bf4': ['Contra el fianchetto: Af4, e3 y el avance h4-h5 para atacar el enroque.', 'Against the fianchetto: Bf4, e3 and the h4-h5 advance to attack the castled king.'],
      'd4 Nf6 Nc3 g6 Bf4 Bg7 e3 d6 h4': ['¡h4! Amenazamos h5 para abrir la columna h contra el futuro enroque negro.', 'h4! We threaten h5 to open the h-file against Black\'s future castled king.'],
      'd4 Nf6 Nc3 g6 Bf4 Bg7 e3 d6 h4 c6 Be2 Qb6 Rb1': ['La torre defiende b2: la dama negra no gana nada y seguimos con el plan.', 'The rook defends b2: Black\'s queen wins nothing and we carry on with the plan.'],
    },
    lines: [
      ln('vs-e6', L('Contra ...e6 (la idea Cb5)', 'Against ...e6 (the Nb5 idea)'), 'd4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nb5 Bxf4 exf4 O-O Nf3 a6 Nc3', L('La idea característica: Cb5 fuerza el cambio del alfil de d6 y nos deja e5 y la columna e.', 'The characteristic idea: Nb5 forces the d6 bishop trade and gives us e5 and the e-file.')),
      ln('vs-c5', L('Contra ...c5', 'Against ...c5'), 'd4 d5 Nc3 Nf6 Bf4 c5 e3 cxd4 exd4 a6 Nf3 Nc6 Be2 Bg4 O-O e6', L('Las negras abren la columna c; nosotros jugamos con el peón de d4 bien defendido y desarrollo rápido.', 'Black opens the c-file; we play with a well-defended d4 pawn and quick development.')),
      ln('vs-kid', L('Contra el fianchetto (ataque con h4)', 'Against the fianchetto (h4 attack)'), 'd4 Nf6 Nc3 g6 Bf4 Bg7 e3 d6 h4 c6 Be2 Qb6 Rb1 h5 Nf3', L('El plan de ataque: h4-h5 contra el enroque negro, con el alfil de f4 ya fuera.', 'The attacking plan: h4-h5 against Black\'s castled king, with the f4 bishop already out.')),
    ],
  },
  // ------------------------------------------------------------------ Bird Opening
  {
    id: 'bird',
    side: 'white',
    name: L('Apertura Bird', 'Bird\'s Opening'),
    eco: 'A02–A03',
    families: ['Bird Opening'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Bird (1.f4) controla e5 con el peón de f, como una Holandesa con blancas y un tiempo de más. Las blancas suelen jugar Cf3, e3, b3 y Ab2 apuntando a e5 y al rey negro. Hay que conocer el gambito From (1...e5).',
        'Bird\'s Opening (1.f4) controls e5 with the f-pawn, like a Dutch with White and an extra tempo. White usually plays Nf3, e3, b3 and Bb2 aiming at e5 and Black\'s king. You must know From\'s Gambit (1...e5).',
      ),
      goals: [
        L('Dominar la casilla e5 con el peón f4, el caballo y el alfil de b2.', 'Dominate e5 with the f4 pawn, the knight and the b2 bishop.'),
        L('Atacar en el flanco de rey con De1-h4 o con g4.', 'Attack on the kingside with Qe1-h4 or with g4.'),
        L('Responder con precisión al gambito From.', 'Answer From\'s Gambit precisely.'),
      ],
      strengths: [
        L('Poco conocida: el rival sale pronto de la teoría.', 'Little known: the opponent soon leaves theory.'),
        L('Planes claros de ataque en el flanco de rey.', 'Clear kingside attacking plans.'),
      ],
      weaknesses: [
        L('1.f4 debilita la diagonal e1-h4 y el rey blanco.', '1.f4 weakens the e1-h4 diagonal and White\'s king.'),
        L('La casilla e4 puede quedar en manos de las negras.', 'Black can take over the e4 square.'),
      ],
      structure: L(
        'Peones en e3 y f4 (estructura holandesa invertida). El alfil de b2 es la pieza clave: si se cambia, e5 se debilita.',
        'Pawns on e3 and f4 (a reversed Dutch structure). The b2 bishop is the key piece: if it is traded, e5 becomes weak.',
      ),
    },
    notes: {
      'f4': ['La Bird: el peón de f controla e5 y prepara un ataque en el flanco de rey.', 'The Bird: the f-pawn controls e5 and prepares a kingside attack.'],
      'f4 d5 Nf3': ['El caballo también vigila e5 y protege h2 y el rey.', 'The knight also watches e5 and protects h2 and the king.'],
      'f4 d5 Nf3 Nf6 e3 g6 b3': ['Preparamos Ab2: el alfil dominará la gran diagonal hasta g7 y h8.', 'We prepare Bb2: the bishop will dominate the long diagonal down to g7 and h8.'],
      'f4 d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2 c5 O-O Nc6 Ne5': ['El caballo se instala en e5, apoyado por f4 y el alfil de b2: la posición soñada de la Bird.', 'The knight settles on e5, supported by f4 and the b2 bishop: the Bird\'s dream position.'],
      'f4 e5': ['¡El gambito From! Las negras ofrecen un peón para atacar nuestro rey.', 'From\'s Gambit! Black offers a pawn to attack our king.'],
      'f4 e5 fxe5 d6 exd6 Bxd6 Nf3': ['Imprescindible: el caballo tapa la diagonal h4-e1 y evita ...Dh4+.', 'Essential: the knight blocks the h4-e1 diagonal and stops ...Qh4+.'],
      'f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4': ['Abrimos la diagonal del alfil de c1 para defender el flanco de rey.', 'We open the c1 bishop\'s diagonal to defend the kingside.'],
      'f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4 Ne5': ['El caballo salta al centro en vez de retirarse: devolvemos el peón y cambiamos damas.', 'The knight jumps to the centre instead of retreating: we return the pawn and trade queens.'],
      'f4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 d3': ['Esquema Holandés con blancas: d3 prepara e4 y la dama irá a e1 y h4.', 'A Dutch set-up with White: d3 prepares e4 and the queen will go to e1 and h4.'],
      'f4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 d3 c5 Qe1': ['La maniobra típica: De1-h4 para atacar el rey negro.', 'The typical manoeuvre: Qe1-h4 to attack Black\'s king.'],
    },
    lines: [
      ln('main', L('Principal: b3 y Ab2', 'Main line: b3 and Bb2'), 'f4 d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2 c5 O-O Nc6 Ne5', L('El esquema típico: e3, b3, Ab2, enroque y un caballo fuerte en e5.', 'The typical set-up: e3, b3, Bb2, castling and a strong knight on e5.')),
      ln('from', L('Contra el gambito From (1...e5)', 'Against From\'s Gambit (1...e5)'), 'f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4 Ne5 Bxe5 dxe5 Qxd1+ Kxd1 Nc6', L('Aceptamos el gambito y lo neutralizamos con Cf3, d4 y Ce5: final igualado sin peligro para el rey.', 'We accept the gambit and neutralise it with Nf3, d4 and Ne5: an equal endgame with no danger for the king.')),
      ln('dutch-style', L('Esquema Holandés (De1-h4)', 'Dutch set-up (Qe1-h4)'), 'f4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 d3 c5 Qe1 Nc6 Qh4', L('Contra el fianchetto negro, la dama va a h4 y preparamos f5 o e4 para atacar.', 'Against Black\'s fianchetto, the queen goes to h4 and we prepare f5 or e4 to attack.')),
    ],
  },
  // ------------------------------------------------------------------ Nimzo-Larsen Attack
  {
    id: 'larsen',
    side: 'white',
    name: L('Ataque Larsen (1.b3)', 'Nimzo-Larsen Attack (1.b3)'),
    eco: 'A01',
    families: ['Nimzo-Larsen Attack'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Con 1.b3 y 2.Ab2 las blancas atacan el centro desde lejos: el alfil apunta a e5 y a la gran diagonal. Es una apertura hipermoderna: se deja que el rival ocupe el centro para presionarlo después con c4, e3, Cf3 y f4.',
        'With 1.b3 and 2.Bb2 White attacks the centre from afar: the bishop aims at e5 and the long diagonal. It is a hypermodern opening: the opponent is allowed to occupy the centre so it can be pressed later with c4, e3, Nf3 and f4.',
      ),
      goals: [
        L('Presionar e5 con el alfil de b2, el caballo de f3 y a veces f4.', 'Press on e5 with the b2 bishop, the f3 knight and sometimes f4.'),
        L('Contra ...e5, cambiar el caballo de c6 con Ab5 para debilitar e5.', 'Against ...e5, trade the c6 knight with Bb5 to weaken e5.'),
        L('Contra ...d5, jugar c4 como en una Inglesa.', 'Against ...d5, play c4 as in an English.'),
      ],
      strengths: [
        L('Muy flexible y poco conocida.', 'Very flexible and little known.'),
        L('El alfil de b2 es una pieza muy fuerte en la gran diagonal.', 'The b2 bishop is a very strong piece on the long diagonal.'),
      ],
      weaknesses: [
        L('Cede el centro: si las blancas no lo presionan, las negras quedan mejor.', 'It gives up the centre: if White does not press it, Black is better.'),
        L('Si las negras bloquean la diagonal con ...d4 o ...e5-f6, el alfil pierde fuerza.', 'If Black blocks the diagonal with ...d4 or ...e5-f6, the bishop loses power.'),
      ],
      structure: L(
        'Peones en b3, c4 y e3; el alfil en b2. Las negras tienen más centro, y las blancas lo atacan con c4, f4 y la presión sobre e5.',
        'Pawns on b3, c4 and e3; the bishop on b2. Black has more centre, and White attacks it with c4, f4 and pressure on e5.',
      ),
    },
    notes: {
      'b3': ['Preparamos el fianchetto del alfil de dama, que atacará el centro desde lejos.', 'We prepare the queen\'s bishop fianchetto, which will attack the centre from afar.'],
      'b3 e5 Bb2': ['El alfil ataca e5 de inmediato: las negras tienen que defenderlo.', 'The bishop attacks e5 at once: Black has to defend it.'],
      'b3 e5 Bb2 Nc6 e3': ['Abrimos el alfil de f1, que irá a b5 para cambiar el defensor de e5.', 'We free the f1 bishop, which will go to b5 to trade off e5\'s defender.'],
      'b3 e5 Bb2 Nc6 e3 d5 Bb5': ['El alfil clava el caballo de c6: si lo cambiamos, e5 quedará débil.', 'The bishop pins the c6 knight: if we trade it, e5 will be weak.'],
      'b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 Nf3': ['Otro atacante sobre e5. Las negras tienen que defender con ...De7 o ...f6.', 'Another attacker on e5. Black must defend with ...Qe7 or ...f6.'],
      'b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 Nf3 Qe7 c4': ['Atacamos d5 también: el centro negro está bajo presión desde todos los lados.', 'We attack d5 too: Black\'s centre is under pressure from every side.'],
      'b3 d5 Bb2 Nf6 e3 e6 Nf3 c5 c4': ['Contra ...d5, c4 como en una Inglesa: atacamos el centro con un peón.', 'Against ...d5, c4 as in an English: we attack the centre with a pawn.'],
      'b3 d5 Bb2 Nf6 e3 e6 Nf3 c5 c4 Nc6 cxd5 exd5': ['Las negras quedan con un peón aislado o colgante en el centro: un objetivo para nuestras piezas.', 'Black is left with an isolated or hanging centre pawn: a target for our pieces.'],
      'b3 Nf6 Bb2 g6 Nf3': ['Contra el fianchetto no hay prisa por el centro: primero el caballo y luego nuestro propio fianchetto.', 'Against the fianchetto there is no hurry for the centre: first the knight, then our own fianchetto.'],
      'b3 Nf6 Bb2 g6 Nf3 Bg7 g3': ['Doble fianchetto: los dos alfiles controlan el centro desde lejos.', 'Double fianchetto: both bishops control the centre from afar.'],
    },
    lines: [
      ln('vs-e5', L('Contra 1...e5 (Ab5 y presión en e5)', 'Against 1...e5 (Bb5 and pressure on e5)'), 'b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 Nf3 Qe7 c4', L('La idea clave: Ab5 contra el defensor de e5, Cf3 atacándolo y c4 contra d5.', 'The key idea: Bb5 against e5\'s defender, Nf3 attacking it and c4 against d5.')),
      ln('vs-d5', L('Contra 1...d5 (estilo Inglesa)', 'Against 1...d5 (English style)'), 'b3 d5 Bb2 Nf6 e3 e6 Nf3 c5 c4 Nc6 cxd5 exd5 Be2 Be7 O-O O-O d4', L('Cambiamos en d5 y luego d4: las negras quedan con peones colgantes o aislados que atacar.', 'We take on d5 and then play d4: Black is left with hanging or isolated pawns to attack.')),
      ln('vs-g6', L('Contra el fianchetto (...g6)', 'Against the fianchetto (...g6)'), 'b3 Nf6 Bb2 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O e5 d3', L('Doble fianchetto: los alfiles de b2 y g2 vigilan el centro y d3 prepara c4 o e4.', 'Double fianchetto: the b2 and g2 bishops watch the centre and d3 prepares c4 or e4.')),
    ],
  },
  // ------------------------------------------------------------------ Blackmar-Diemer Gambit
  {
    id: 'bdg',
    side: 'white',
    name: L('Gambito Blackmar-Diemer', 'Blackmar-Diemer Gambit'),
    eco: 'D00',
    families: ['Blackmar-Diemer Gambit'],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'El Blackmar-Diemer (1.d4 d5 2.e4 dxe4 3.Cc3 Cf6 4.f3) entrega un peón para abrir la columna f y desarrollarse muy deprisa. Es un gambito de ataque: las blancas buscan el rey negro con Ad3, Df3 o De1-h4 y la torre en f1.',
        'The Blackmar-Diemer (1.d4 d5 2.e4 dxe4 3.Nc3 Nf6 4.f3) gives a pawn to open the f-file and develop very quickly. It is an attacking gambit: White goes for Black\'s king with Bd3, Qf3 or Qe1-h4 and the rook on f1.',
      ),
      goals: [
        L('Desarrollo rápido a cambio del peón: todas las piezas a la vez.', 'Rapid development for the pawn: every piece at once.'),
        L('Usar la columna f abierta con el enroque y la torre en f1.', 'Use the open f-file with castling and the rook on f1.'),
        L('Atacar el enroque negro con la dama en h4 y los alfiles en d3 y g5.', 'Attack Black\'s king with the queen on h4 and the bishops on d3 and g5.'),
      ],
      strengths: [
        L('Ataques rápidos y peligrosos, sobre todo a ritmos cortos.', 'Fast and dangerous attacks, especially at short time controls.'),
        L('Muchos rivales no conocen las defensas precisas.', 'Many opponents don\'t know the precise defences.'),
      ],
      weaknesses: [
        L('Objetivamente no es del todo correcto: con defensa exacta las negras quedan con ventaja.', 'Objectively it is not fully sound: with exact defence Black is better.'),
        L('Si el ataque se apaga, el peón de menos se nota en el final.', 'If the attack fizzles out, the missing pawn shows in the endgame.'),
      ],
      structure: L(
        'Columna f abierta y peón blanco aislado en d4. Las casillas e5 y g5 son clave para los caballos y alfiles blancos.',
        'An open f-file and an isolated white pawn on d4. The e5 and g5 squares are key for White\'s knights and bishops.',
      ),
    },
    notes: {
      'd4 d5 e4': ['¡El gambito! Ofrecemos el peón de e4 para abrir líneas y desarrollarnos rápido.', 'The gambit! We offer the e4 pawn to open lines and develop quickly.'],
      'd4 d5 e4 dxe4 Nc3': ['Atacamos el peón de e4 con desarrollo: las negras deben defenderlo con ...Cf6.', 'We attack the e4 pawn while developing: Black must defend it with ...Nf6.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3': ['El Blackmar-Diemer: entregamos un segundo peón para abrir la columna f.', 'The Blackmar-Diemer: we offer a second pawn to open the f-file.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3': ['Recuperamos con desarrollo. Tenemos un peón menos, pero mucha actividad y la columna f.', 'We recapture while developing. We are a pawn down, but have lots of activity and the f-file.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3': ['Preguntamos al alfil: si cambia en f3, la dama sale con fuerza a f3.', 'We question the bishop: if it takes on f3, our queen comes out strongly to f3.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Be3': ['La defensa Teichmann. Desarrollamos y enrocaremos largo o corto con la dama ya activa.', 'The Teichmann Defence. We develop and will castle long or short with the queen already active.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 Bc4': ['Contra el fianchetto, el alfil apunta a f7, que la columna f ya presiona.', 'Against the fianchetto, the bishop aims at f7, which the f-file already presses.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 Bc4 Bg7 O-O O-O Qe1': ['La maniobra típica del gambito: De1 y Dh4 para atacar el enroque.', 'The typical gambit manoeuvre: Qe1 and Qh4 to attack the castled king.'],
      'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5': ['Contra ...e6 clavamos el caballo de f6, el mejor defensor del rey negro.', 'Against ...e6 we pin the f6 knight, Black\'s best kingside defender.'],
    },
    lines: [
      ln('teichmann', L('Defensa Teichmann (5...Ag4)', 'Teichmann Defence (5...Bg4)'), 'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Be3 e6 Bd3 Nbd7 O-O', L('Las negras cambian el caballo; nuestra dama queda activa y apuntamos al flanco de rey.', 'Black trades the knight; our queen becomes active and we aim at the kingside.')),
      ln('bogoljubov', L('Defensa Bogoljubov (5...g6)', 'Bogoljubov Defence (5...g6)'), 'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 Bc4 Bg7 O-O O-O Qe1 Nc6 Qh4', L('Contra el fianchetto: alfil a c4, enroque y la dama a h4 por e1.', 'Against the fianchetto: bishop to c4, castling and the queen to h4 via e1.')),
      ln('euwe', L('Defensa Euwe (5...e6)', 'Euwe Defence (5...e6)'), 'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5 Be7 Bd3 Nbd7 O-O c5 Kh1', L('Las negras se defienden con solidez; nosotros clavamos con Ag5 y preparamos Ce5 o De1-h4.', 'Black defends solidly; we pin with Bg5 and prepare Ne5 or Qe1-h4.')),
    ],
  },
  // ------------------------------------------------------------------ Monchess Gambit (3.f3)
  {
    id: 'monchess',
    side: 'white',
    name: L('Gambito Monchess', 'Monchess Gambit'),
    eco: 'D00',
    families: [],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'El Gambito Monchess (1.d4 d5 2.e4 dxe4 3.f3), popularizado por el streamer español Monchess, es el antiguo Gambito Blackmar: entregamos el peón de e4 enseguida con f3, sin pasar por Cc3. Tras 3...exf3 4.Cxf3 tenemos desarrollo rápido, la columna f semiabierta y mucha presión sobre f7. Objetivamente es dudoso, pero en partidas rápidas está lleno de trampas.',
        'The Monchess Gambit (1.d4 d5 2.e4 dxe4 3.f3), popularised by the Spanish streamer Monchess, is the old Blackmar Gambit: we give the e4 pawn straight away with f3, without going through Nc3. After 3...exf3 4.Nxf3 we have quick development, the half-open f-file and a lot of pressure on f7. Objectively it is dubious, but in fast games it is full of traps.',
      ),
      goals: [
        L('Desarrollar deprisa: Cf3, Ac4, enroque y la torre en f1 apuntando a f7.', 'Develop fast: Nf3, Bc4, castling and the rook on f1 aiming at f7.'),
        L('Usar el salto Ce5 para atacar f7 junto con el alfil de c4.', 'Use the Ne5 jump to hit f7 together with the bishop on c4.'),
        L('Castigar los errores típicos: el alfil negro que sale a g4 o f5 suele quedar expuesto.', 'Punish the typical mistakes: Black\'s bishop that comes out to g4 or f5 is often exposed.'),
      ],
      strengths: [
        L('Pocos rivales lo conocen y las trampas aparecen muy pronto.', 'Few opponents know it and the traps appear very early.'),
        L('Las ideas se repiten: Ac4, Ce5 y la columna f abierta.', 'The ideas repeat: Bc4, Ne5 and the open f-file.'),
      ],
      weaknesses: [
        L('Con 3...e5! las negras devuelven el peón con ventaja: hay que saber esa línea.', 'With 3...e5! Black returns the pawn with an advantage: you must know that line.'),
        L('Si el ataque no funciona, el peón de menos se nota.', 'If the attack fails, the missing pawn shows.'),
      ],
      structure: L(
        'Peón de d4 sin compañero en e4 y la columna f abierta. Las casillas e5 y f7 deciden la partida.',
        'A d4 pawn without its partner on e4 and an open f-file. The e5 and f7 squares decide the game.',
      ),
    },
    notes: {
      'd4 d5 e4 dxe4 f3': ['¡El Gambito Monchess! Ofrecemos un segundo peón al momento para abrir la columna f, sin esperar a Cc3.', 'The Monchess Gambit! We offer a second pawn at once to open the f-file, without waiting for Nc3.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3': ['Recuperamos con el caballo: desarrollo y control de e5. Ya tenemos la columna f abierta.', 'We recapture with the knight: development and control of e5. The f-file is already open.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4': ['El alfil a c4 apunta a f7, el punto débil del enroque negro. Es la pieza clave del gambito.', 'The bishop on c4 aims at f7, the weak point of Black\'s position. It is the key piece of the gambit.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 e6 Nc3': ['Contra ...e6 no enrocamos todavía: tras O-O las negras juegan ...c5 con fuerza. Primero desarrollamos el caballo.', 'Against ...e6 we do not castle yet: after O-O Black plays a strong ...c5. First we develop the knight.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 e6 Nc3 Be7 Bg5': ['Clavamos el caballo de f6, el mejor defensor del rey negro.', 'We pin the f6 knight, the best defender of Black\'s king.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 e6 Nc3 Be7 Bg5 Nc6 Qd2': ['Dama a d2 para enrocar largo y lanzar los peones del flanco de rey.', 'Queen to d2 to castle long and push the kingside pawns.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O': ['Enrocamos y la torre ya mira a f5 y f7 por la columna abierta.', 'We castle and the rook already eyes f5 and f7 along the open file.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O e6 Ne5': ['Ce5 ataca f7 con el alfil y prepara Txf5: el alfil de f5 queda colgando si se descuidan.', 'Ne5 hits f7 with the bishop and prepares Rxf5: the f5 bishop hangs if Black is careless.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O e6 Ne5 Nbd7 Rxf5': ['¡Txf5! Si ...exf5, Cxf7 ataca a la vez la dama y la torre de h8.', 'Rxf5! If ...exf5, Nxf7 attacks the queen and the h8 rook at once.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 Nf6 Ne5': ['Ce5 ataca f7 dos veces y deja tocar la dama a propósito: si ...Axd1, Axf7 es mate.', 'Ne5 hits f7 twice and leaves the queen en prise on purpose: if ...Bxd1, Bxf7 is mate.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 Nf6 Ne5 Bxd1 Bxf7#': ['¡Mate! El caballo de e5 cubre las casillas de escape del rey. Es el mate de Legal.', 'Mate! The e5 knight covers the king\'s escape squares. It is Legal\'s mate.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 Nf6 Ne5 Be6 Bxe6': ['Cambiamos el alfil: tras ...fxe6 el peón de e6 es débil y la columna f es nuestra.', 'We trade bishops: after ...fxe6 the e6 pawn is weak and the f-file is ours.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 e6 h3': ['Preguntamos al alfil. Si cambia en f3, la dama sale a f3 con presión sobre b7 y f7.', 'We question the bishop. If it takes on f3, the queen comes to f3 with pressure on b7 and f7.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 g6 Ne5': ['Contra el fianchetto, Ce5 vuelve a apuntar a f7 antes de que las negras enroquen.', 'Against the fianchetto, Ne5 again aims at f7 before Black castles.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bf5 Bd3': ['Ofrecemos cambiar alfiles: la dama llegará a d3 y luego a b5 para atacar b7.', 'We offer to trade bishops: the queen reaches d3 and then b5 to attack b7.'],
      'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bf5 Bd3 Bxd3 Qxd3 e6 Qb5+': ['Jaque con intención: la dama da jaque y ataca b7: recuperamos el peón.', 'A check with a purpose! The queen checks and hits b7: we win the pawn back.'],
      'd4 d5 e4 dxe4 f3 e5': ['La mejor respuesta de las negras: devuelven el peón y abren el juego antes de que nos desarrollemos.', 'Black\'s best reply: they give the pawn back and open the game before we develop.'],
      'd4 d5 e4 dxe4 f3 e5 dxe5': ['Cambiamos en e5. Tras el cambio de damas no queda ataque, pero la posición se aguanta.', 'We take on e5. After the queen trade there is no attack left, but the position holds.'],
      'd4 d5 e4 dxe4 f3 e5 dxe5 Qxd1+ Kxd1 Nc6 fxe4': ['Recuperamos el peón. El rey en d1 no corre peligro sin damas.', 'We win the pawn back. The king on d1 is safe without queens.'],
      'd4 d5 e4 dxe4 f3 Nf6 Nc3': ['Contra 3...Cf6 jugamos Cc3 y estamos en el Blackmar-Diemer de siempre.', 'Against 3...Nf6 we play Nc3 and we are in the usual Blackmar-Diemer.'],
      'd4 d5 e4 dxe4 f3 e6 Nc3': ['Contra 3...e6 no tomamos aún: desarrollamos el caballo y presionamos e4.', 'Against 3...e6 we do not take yet: we develop the knight and press on e4.'],
    },
    lines: [
      ln('e6', L('Defensa ...e6 (5...e6)', '...e6 Defence (5...e6)'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 e6 Nc3 Be7 Bg5 Nc6 Qd2 a6 O-O-O O-O', L('Las negras juegan sólido. Desarrollamos, clavamos con Ag5 y enrocamos largo para atacar.', 'Black plays solidly. We develop, pin with Bg5 and castle long to attack.')),
      ln('bf5', L('El alfil a f5 (5...Af5)', 'The bishop to f5 (5...Bf5)'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O e6 Ne5 Bg6 Nc3 Nbd7 Qe2', L('Enroque y Ce5: la columna f y el alfil de c4 apuntan a f7.', 'Castling and Ne5: the f-file and the c4 bishop aim at f7.')),
      ln('bf5-trap', L('Trampa: 7...Cbd7? contra Ce5', 'Trap: 7...Nbd7? against Ne5'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O e6 Ne5 Nbd7 Rxf5 exf5 Nxf7 Qe7 Nxh8', L('Si las negras se desarrollan sin mirar f7, Txf5 y Cxf7 ganan material.', 'If Black develops without watching f7, Rxf5 and Nxf7 win material.'), { trap: true }),
      ln('bg4-trap', L('Trampa: el mate de Legal (4...Ag4)', 'Trap: Legal\'s mate (4...Bg4)'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 Nf6 Ne5 Bxd1 Bxf7#', L('El clásico: dejamos la dama y si la comen damos mate en f7.', 'The classic: we leave the queen and if it is taken we mate on f7.'), { trap: true }),
      ln('bg4', L('4...Ag4 y 5...Cf6', '4...Bg4 and 5...Nf6'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 Nf6 Ne5 Be6 Bxe6 fxe6 Nc3 g6 Be3', L('Si no cae en la trampa, cambiamos alfiles y el peón de e6 queda débil.', 'If Black avoids the trap, we trade bishops and the e6 pawn is weak.')),
      ln('bg4-e6', L('4...Ag4 y 5...e6', '4...Bg4 and 5...e6'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bg4 Bc4 e6 h3 Bh5 Nc3 Nf6 O-O', L('Las negras tapan f7 con e6. Preguntamos al alfil, desarrollamos y enrocamos.', 'Black covers f7 with e6. We question the bishop, develop and castle.')),
      ln('g6', L('Fianchetto (5...g6)', 'Fianchetto (5...g6)'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Nf6 Bc4 g6 Ne5 Be6 Bxe6 fxe6 Nc3 Bg7 O-O O-O', L('Ce5 antes del enroque negro; tras el cambio en e6 la columna f es nuestra.', 'Ne5 before Black castles; after the trade on e6 the f-file is ours.')),
      ln('early-bf5', L('4...Af5 directo', '4...Bf5 at once'), 'd4 d5 e4 dxe4 f3 exf3 Nxf3 Bf5 Bd3 Bxd3 Qxd3 e6 Qb5+ Nd7 Qxb7', L('Cambiamos alfiles y la dama gana el peón de b7: recuperamos el material.', 'We trade bishops and the queen wins the b7 pawn: we get the material back.')),
      ln('e5', L('Cuidado: 3...e5', 'Careful: 3...e5'), 'd4 d5 e4 dxe4 f3 e5 dxe5 Qxd1+ Kxd1 Nc6 fxe4 Bg4+ Nf3 O-O-O+ Bd2', L('La mejor defensa. No hay ataque, pero con las jugadas correctas la posición se aguanta.', 'The best defence. There is no attack, but with the right moves the position holds.')),
      ln('nf6', L('3...Cf6: al Blackmar-Diemer', '3...Nf6: into the Blackmar-Diemer'), 'd4 d5 e4 dxe4 f3 Nf6 Nc3 exf3 Nxf3 g6 Bg5 Bg7 Qd2', L('Con Cc3 pasamos al Blackmar-Diemer clásico.', 'With Nc3 we reach the classical Blackmar-Diemer.')),
      ln('e6-early', L('3...e6', '3...e6'), 'd4 d5 e4 dxe4 f3 e6 Nc3 Bb4 a3 Bxc3+ bxc3', L('Desarrollamos y obligamos al alfil a decidirse antes de recuperar e4.', 'We develop and make the bishop decide before winning back e4.')),
    ],
  },
  // ------------------------------------------------------------------ Alien Gambit (Caro-Kann)
  {
    id: 'alien',
    side: 'white',
    name: L('Gambito Alien (contra la Caro-Kann)', 'Alien Gambit (against the Caro-Kann)'),
    eco: 'B15',
    families: [],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'El Gambito Alien, popularizado por el streamer búlgaro Witty Alien, es un sacrificio de caballo contra la Caro-Kann: 1.e4 c6 2.d4 d5 3.Cc3 dxe4 4.Cxe4 Cf6 5.Cg5 h6 6.Cxf7!? Rxf7 7.Cf3. Damos una pieza por un peón para sacar al rey negro de su casa. Objetivamente es malo, pero las negras tienen que defenderse con mucha precisión y en partidas rápidas se gana muchas veces. El curso incluye también el Gambito Marciano contra 4...Af5.',
        'The Alien Gambit, popularised by the Bulgarian streamer Witty Alien, is a knight sacrifice against the Caro-Kann: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7!? Kxf7 7.Nf3. We give a piece for a pawn to drag Black\'s king out. Objectively it is bad, but Black has to defend very precisely and in fast games it wins a lot. The course also includes the Martian Gambit against 4...Bf5.',
      ),
      goals: [
        L('Tras Cxf7, desarrollar con jaques: Ce5+ y Ac4+ antes de que el rey se esconda.', 'After Nxf7, develop with checks: Ne5+ and Bc4+ before the king hides.'),
        L('Atacar g6 y h7 con la dama (De2, Dd3, Df3) y los alfiles.', 'Attack g6 and h7 with the queen (Qe2, Qd3, Qf3) and the bishops.'),
        L('Si el ataque no da mate, recuperar material con las clavadas y dobles.', 'If the attack does not mate, win material back with pins and forks.'),
      ],
      strengths: [
        L('Muy sorprendente: casi nadie se prepara contra él.', 'Very surprising: hardly anyone prepares for it.'),
        L('Las trampas son rápidas y los errores naturales pierden enseguida.', 'The traps are quick and natural mistakes lose at once.'),
      ],
      weaknesses: [
        L('Objetivamente pierde: con 7...c5 o 7...e6 las negras quedan claramente mejor.', 'Objectively it loses: with 7...c5 or 7...e6 Black is clearly better.'),
        L('Solo sirve en partidas rápidas o contra rivales que no lo conocen.', 'It only works in fast games or against opponents who do not know it.'),
      ],
      structure: L(
        'Rey negro en f7 o g8 sin el peón de f7, con la diagonal a2-g8 abierta: e6 y g6 son las casillas débiles.',
        'Black\'s king on f7 or g8 without the f7 pawn, with the a2-g8 diagonal open: e6 and g6 are the weak squares.',
      ),
    },
    notes: {
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5': ['El salto del Gambito Alien: el caballo amenaza f7 y evita el cambio en f6.', 'The Alien Gambit jump: the knight eyes f7 and avoids the trade on f6.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': ['¡El sacrificio! Damos el caballo por el peón de f7 para sacar al rey de su casa.', 'The sacrifice! We give the knight for the f7 pawn to drag the king out.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3': ['El otro caballo sale hacia e5 con jaque: no hay tiempo que perder.', 'The other knight heads to e5 with check: there is no time to lose.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 c5 Bc4+': ['Jaque con desarrollo: el alfil se instala en la diagonal del rey.', 'Check with development: the bishop settles on the king\'s diagonal.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 c5 Bc4+ e6 Qe2': ['La dama presiona e6 y deja sitio para enrocar largo.', 'The queen presses on e6 and makes room to castle long.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 e6 Bd3': ['Contra ...e6 apuntamos a g6 con el alfil y llevaremos la dama a e2.', 'Against ...e6 we aim at g6 with the bishop and bring the queen to e2.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bg4 Ne5+': ['¡Jaque y ataque al alfil de g4! El error de las negras nos devuelve la pieza.', 'Check and an attack on the g4 bishop! Black\'s mistake gives the piece back.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+': ['Jaque: el rey tiene que decidir dónde esconderse.', 'Check: the king has to decide where to hide.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+ Kg8 Bc4+': ['Otro jaque en la diagonal: el rey queda encerrado en g8 y h7.', 'Another check on the diagonal: the king is shut in on g8 and h7.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+ Kg8 Bc4+ Kh7 g4': ['g4 echa al alfil y abre camino al peón hacia g6.', 'g4 kicks the bishop and clears the way for the pawn towards g6.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+ Kg8 Bc4+ Kh7 g4 Be4 g5 Bxh1 g6#': ['¡Mate! El peón de g6, defendido por el caballo, da jaque y el rey no tiene casillas.', 'Mate! The g6 pawn, defended by the knight, gives check and the king has no squares.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5': ['El Gambito Marciano: contra 4...Af5 también saltamos a g5.', 'The Martian Gambit: against 4...Bf5 we also jump to g5.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6': ['¡Otro sacrificio! Si ...fxe6, el otro caballo llega a e5 y el alfil de g6 se queda sin sitio.', 'Another sacrifice! If ...fxe6, the other knight reaches e5 and the g6 bishop runs out of squares.'],
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6 fxe6 Ne5': ['El caballo ataca g6 y prepara Dh5+ o Ad3: las casillas blancas del rey negro están muy débiles.', 'The knight hits g6 and prepares Qh5+ or Bd3: the light squares around Black\'s king are very weak.'],
    },
    lines: [
      ln('c5', L('La mejor defensa: 7...c5', 'The best defence: 7...c5'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 c5 Bc4+ e6 Qe2 Nc6 Be3', L('Las negras contraatacan el centro. Seguimos con jaques y desarrollo y buscamos el rey.', 'Black hits back in the centre. We go on with checks and development and look for the king.')),
      ln('e6', L('7...e6', '7...e6'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 e6 Bd3 Kg8 Qe2 c5 dxc5 Bxc5 Bd2', L('Las negras tapan la diagonal con e6. Apuntamos a g6 y enrocamos largo.', 'Black blocks the diagonal with e6. We aim at g6 and castle long.')),
      ln('bg4-trap', L('Trampa: 7...Ag4?', 'Trap: 7...Bg4?'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bg4 Ne5+ Kg8 Bc4+ e6 Nxg4 Nxg4 Qxg4', L('El alfil de g4 se queda colgando tras Ce5+: recuperamos la pieza con un peón de más.', 'The g4 bishop hangs after Ne5+: we win the piece back with an extra pawn.'), { trap: true }),
      ln('bf5', L('7...Af5', '7...Bf5'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+ Kg8 Bc4+ e6 g4 b5 Bb3 Be4 Bxe6+ Kh7 g5', L('Jaques en e5 y c4, g4 contra el alfil y el ataque sigue sobre el rey.', 'Checks on e5 and c4, g4 against the bishop and the attack goes on against the king.')),
      ln('bf5-trap', L('Trampa: mate con el peón en g6', 'Trap: mate with the pawn on g6'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Bf5 Ne5+ Kg8 Bc4+ Kh7 g4 Be4 g5 Bxh1 g6#', L('Si el rey va a h7 y las negras comen la torre, el peón da mate en g6.', 'If the king goes to h7 and Black grabs the rook, the pawn mates on g6.'), { trap: true }),
      ln('martian', L('Gambito Marciano (4...Af5)', 'Martian Gambit (4...Bf5)'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6 fxe6 Ne5 Bf5 g4 Bh7 Bd3', L('Contra 4...Af5 sacrificamos en e6 y atacamos las casillas blancas del rey.', 'Against 4...Bf5 we sacrifice on e6 and attack the light squares around the king.')),
      ln('martian-bf7', L('Marciano: 8...Af7', 'Martian: 8...Bf7'), 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6 fxe6 Ne5 Bf7 Bc4 Nf6 Qd3', L('La respuesta más común: atacamos e6 y g6 con el alfil y la dama.', 'The most common reply: we attack e6 and g6 with the bishop and the queen.')),
    ],
  },
  // ------------------------------------------------------------------ Alapin against the Sicilian
  {
    id: 'vs-sicilian-alapin',
    side: 'white',
    name: L('Contra la Siciliana: Alapin (2.c3)', 'Against the Sicilian: Alapin (2.c3)'),
    eco: 'B22',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Alapin (1.e4 c5 2.c3) prepara d4 para construir un centro de peones completo y evitar la enorme teoría de la Siciliana abierta. Las negras responden atacando el centro con ...d5 o ...Cf6, y el juego suele girar alrededor de un peón aislado en d4.',
        'The Alapin (1.e4 c5 2.c3) prepares d4 to build a full pawn centre and avoid the huge theory of the Open Sicilian. Black replies by attacking the centre with ...d5 or ...Nf6, and the game often revolves around an isolated pawn on d4.',
      ),
      goals: [
        L('Construir el centro e4-d4 o, si las negras lo atacan, quedarse con un peón en d4 activo.', 'Build the e4-d4 centre or, if Black attacks it, keep an active pawn on d4.'),
        L('Desarrollo rápido y fácil: Cf3, Ad3 o Ae2, enroque.', 'Quick, easy development: Nf3, Bd3 or Be2, castling.'),
        L('Evitar la teoría de la Najdorf, el Dragón y la Sveshnikov.', 'Avoid the theory of the Najdorf, the Dragon and the Sveshnikov.'),
      ],
      strengths: [
        L('Un solo sistema contra casi todas las Sicilianas.', 'One system against almost every Sicilian.'),
        L('Posiciones claras con planes conocidos (peón aislado).', 'Clear positions with known plans (isolated pawn).'),
      ],
      weaknesses: [
        L('2.c3 quita la casilla c3 al caballo de b1.', '2.c3 takes c3 away from the b1 knight.'),
        L('Con buen juego las negras igualan con facilidad.', 'With good play Black equalises easily.'),
      ],
      avoids: [
        L('La Siciliana abierta y toda su teoría.', 'The Open Sicilian and all its theory.'),
      ],
      structure: L(
        'Tras ...d5 y cambios en el centro suele quedar un peón blanco aislado en d4: da actividad y la casilla e5, pero en el final puede ser débil.',
        'After ...d5 and central trades White often has an isolated pawn on d4: it gives activity and the e5 square, but it can be weak in the endgame.',
      ),
    },
    notes: {
      'e4 c5 c3': ['La Alapin: preparamos d4 para tener dos peones en el centro.', 'The Alapin: we prepare d4 to have two pawns in the centre.'],
      'e4 c5 c3 d5 exd5 Qxd5 d4': ['Ocupamos el centro. La dama negra está en d5, pero no la podemos atacar con Cc3 porque c3 está ocupado.', 'We occupy the centre. Black\'s queen is on d5, but we can\'t hit it with Nc3 because c3 is taken.'],
      'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2': ['Desarrollo tranquilo: enroque y luego Ca3-b5 o Ae3.', 'Calm development: castling and then Na3-b5 or Be3.'],
      'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4 cxd4': ['Queda un peón aislado en d4: actividad y la casilla e5 para nuestras piezas.', 'An isolated pawn remains on d4: activity and the e5 square for our pieces.'],
      'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4 cxd4 Be7 Nc3': ['Ahora sí el caballo sale a c3 atacando la dama: ganamos un tiempo.', 'Now the knight comes to c3 attacking the queen: we gain a tempo.'],
      'e4 c5 c3 Nf6 e5': ['Echamos al caballo: el peón de e5 gana espacio y el caballo irá a d5.', 'We kick the knight: the e5 pawn gains space and the knight goes to d5.'],
      'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3': ['No hay prisa por recuperar: desarrollamos y tomaremos en d4 con el peón.', 'No hurry to recapture: we develop and will take on d4 with the pawn.'],
      'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 Bc4': ['El alfil ataca al caballo de d5 y apunta a f7.', 'The bishop attacks the d5 knight and aims at f7.'],
      'e4 c5 c3 e6 d4 d5 exd5': ['Contra ...e6 cambiamos en d5: estructura parecida a la Francesa, pero con más libertad.', 'Against ...e6 we take on d5: a French-like structure, but with more freedom.'],
    },
    lines: [
      ln('d5', L('Contra 2...d5', 'Against 2...d5'), 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4 cxd4 Be7 Nc3 Qd6', L('La línea más importante: peón aislado en d4 y Cc3 ganando un tiempo sobre la dama.', 'The most important line: an isolated pawn on d4 and Nc3 gaining a tempo on the queen.')),
      ln('nf6', L('Contra 2...Cf6', 'Against 2...Nf6'), 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 Bc4 Nb6 Bb3 d5 exd6 Qxd6 O-O Be6', L('Ganamos espacio con e5 y desarrollamos rápido; el alfil de b3 apunta a f7.', 'We gain space with e5 and develop fast; the b3 bishop aims at f7.')),
      ln('e6', L('Contra 2...e6', 'Against 2...e6'), 'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Nge7 Nbd2 O-O Nb3 Bd6', L('Cambiamos en d5 y presionamos el peón aislado negro con Ab5, Cb3 y Cbd4.', 'We take on d5 and press Black\'s isolated pawn with Bb5, Nb3 and Nbd4.')),
    ],
  },
  // ------------------------------------------------------------------ Advance against the French
  {
    id: 'vs-french-advance',
    side: 'white',
    name: L('Contra la Francesa: Avance (3.e5)', 'Against the French: Advance (3.e5)'),
    eco: 'C02',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'En la variante del Avance (1.e4 e6 2.d4 d5 3.e5) las blancas ganan espacio y encierran el alfil de c8. Las negras atacan la cadena de peones con ...c5 y ...Db6, y las blancas la defienden con c3, Cf3 y a veces a3-b4.',
        'In the Advance Variation (1.e4 e6 2.d4 d5 3.e5) White gains space and shuts in the c8 bishop. Black attacks the pawn chain with ...c5 and ...Qb6, and White defends it with c3, Nf3 and sometimes a3-b4.',
      ),
      goals: [
        L('Mantener la cadena c3-d4-e5: es la base de nuestro espacio.', 'Keep the c3-d4-e5 chain: it is the base of our space.'),
        L('Ganar espacio en el flanco de dama con a3 y b4 si las negras juegan ...c4.', 'Gain queenside space with a3 and b4 if Black plays ...c4.'),
        L('Atacar en el flanco de rey: las negras tienen menos espacio allí.', 'Attack on the kingside: Black has less space there.'),
      ],
      strengths: [
        L('Mucho espacio y el alfil malo de las negras encerrado.', 'Lots of space and Black\'s bad bishop shut in.'),
        L('Planes sencillos de entender.', 'Plans that are easy to understand.'),
      ],
      weaknesses: [
        L('El peón de d4 es un blanco: ...c5, ...Cc6, ...Db6 y ...Cf5 lo atacan.', 'The d4 pawn is a target: ...c5, ...Nc6, ...Qb6 and ...Nf5 attack it.'),
        L('Si la cadena se rompe, las negras quedan muy activas.', 'If the chain breaks, Black becomes very active.'),
      ],
      structure: L(
        'Cadena blanca c3-d4-e5 contra la negra e6-d5-c5. Las blancas juegan en el flanco de rey; las negras atacan la base de la cadena (d4) y luego empujan ...f6.',
        'White\'s c3-d4-e5 chain against Black\'s e6-d5-c5. White plays on the kingside; Black attacks the base of the chain (d4) and later pushes ...f6.',
      ),
    },
    notes: {
      'e4 e6 d4 d5 e5': ['Variante del Avance: ganamos espacio y encerramos el alfil de c8 de las negras.', 'Advance Variation: we gain space and shut in Black\'s c8 bishop.'],
      'e4 e6 d4 d5 e5 c5 c3': ['Sujetamos d4 con otro peón: si las negras cambian en d4, recuperamos con el peón de c.', 'We support d4 with another pawn: if Black takes on d4, we recapture with the c-pawn.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3': ['El caballo defiende d4 por tercera vez y controla e5.', 'The knight defends d4 a third time and controls e5.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3': ['Preparamos b4 para ganar espacio en el flanco de dama.', 'We prepare b4 to gain queenside space.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2': ['Las negras cerraron con ...c4; el caballo vigila c4 y b3 y puede ir a f1-g3.', 'Black closed with ...c4; the knight watches c4 and b3 and may go to f1-g3.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2': ['Desarrollo sólido: el alfil defiende el rey y no queda expuesto en d3.', 'Solid development: the bishop shields the king and is not exposed on d3.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nge7 Na3': ['El caballo va a c2 para defender d4 otra vez: la cadena queda firme.', 'The knight heads to c2 to defend d4 again: the chain holds firm.'],
      'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2': ['Contra ...Ad7 el mismo plan: Ae2, enroque y Ca3-c2.', 'Against ...Bd7 the same plan: Be2, castling and Na3-c2.'],
    },
    lines: [
      ln('qb6-a3', L('Contra ...Db6: 6.a3', 'Against ...Qb6: 6.a3'), 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5 Rb1 Bd7 Be2', L('Ganamos espacio en el flanco de dama y preparamos b4. Si ...c4, el caballo de d2 vigila b3.', 'We gain queenside space and prepare b4. If ...c4, the d2 knight watches b3.')),
      ln('qb6-be2', L('Contra ...Db6: 6.Ae2', 'Against ...Qb6: 6.Be2'), 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nge7 Na3 Nf5 Nc2 Bb4+ Kf1', L('Defendemos d4 con todo: Ae2, Ca3-c2. Tras ...Ab4+ el rey va a f1 y la cadena aguanta.', 'We defend d4 with everything: Be2, Na3-c2. After ...Bb4+ the king goes to f1 and the chain holds.')),
      ln('bd7', L('Contra 5...Ad7', 'Against 5...Bd7'), 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 Na3 cxd4 cxd4 Nf5 Nc2 Qb6 O-O', L('Las negras preparan ...Db6 o ...Cf5; nosotros enrocamos y defendemos d4 con el caballo de c2.', 'Black prepares ...Qb6 or ...Nf5; we castle and defend d4 with the c2 knight.')),
    ],
  },
  // ------------------------------------------------------------------ Advance against the Caro-Kann
  {
    id: 'vs-caro-advance',
    side: 'white',
    name: L('Contra la Caro-Kann: Avance (3.e5)', 'Against the Caro-Kann: Advance (3.e5)'),
    eco: 'B12',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'En el Avance contra la Caro-Kann (1.e4 c6 2.d4 d5 3.e5) las blancas ganan espacio. A diferencia de la Francesa, el alfil de c8 sale a f5 antes de ...e6, así que las blancas suelen atacarlo con g4 o juegan el sistema tranquilo de Short (Cf3, Ae2, enroque).',
        'In the Advance against the Caro-Kann (1.e4 c6 2.d4 d5 3.e5) White gains space. Unlike the French, the c8 bishop comes out to f5 before ...e6, so White often attacks it with g4 or plays Short\'s calm system (Nf3, Be2, castling).',
      ),
      goals: [
        L('Usar el espacio de e5 para atacar en el flanco de rey.', 'Use the space from e5 to attack on the kingside.'),
        L('Perseguir el alfil de f5 con g4 o Cge2-g3 / Ch4.', 'Chase the f5 bishop with g4 or Nge2-g3 / Nh4.'),
        L('Frenar la ruptura ...c5 con c3 o con Ae3.', 'Restrain the ...c5 break with c3 or Be3.'),
      ],
      strengths: [
        L('Mucho espacio y opciones de ataque.', 'Lots of space and attacking chances.'),
        L('Dos planes muy distintos: tranquilo (Short) o agresivo (g4).', 'Two very different plans: calm (Short) or aggressive (g4).'),
      ],
      weaknesses: [
        L('El peón de e5 puede quedar débil si las negras juegan ...c5 y ...Cc6 a tiempo.', 'The e5 pawn can become weak if Black plays ...c5 and ...Nc6 in time.'),
        L('Las líneas con g4 debilitan nuestro propio flanco de rey.', 'The g4 lines weaken our own kingside.'),
      ],
      structure: L(
        'Peones blancos en d4 y e5 contra c6-d5-e6. El alfil negro de f5 está fuera de la cadena; las negras buscan ...c5 para atacar d4.',
        'White pawns on d4 and e5 against c6-d5-e6. Black\'s f5 bishop is outside the chain; Black seeks ...c5 to attack d4.',
      ),
    },
    notes: {
      'e4 c6 d4 d5 e5': ['Variante del Avance: ganamos espacio y quitamos f6 al caballo negro.', 'Advance Variation: we gain space and take f6 away from Black\'s knight.'],
      'e4 c6 d4 d5 e5 Bf5 Nf3': ['El sistema Short: desarrollo tranquilo, enroque y luego c3 o c4 según convenga.', 'Short\'s system: calm development, castling and then c3 or c4 as needed.'],
      'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2': ['El alfil va a e2: no se expone al cambio con ...Axd3 y protege el rey.', 'The bishop goes to e2: it avoids the ...Bxd3 trade and protects the king.'],
      'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3': ['Contra ...c5, el alfil de e3 sujeta d4 y presiona c5.', 'Against ...c5, the e3 bishop supports d4 and presses on c5.'],
      'e4 c6 d4 d5 e5 Bf5 Nc3': ['La línea agresiva: Cc3 prepara g4 para perseguir al alfil de f5.', 'The aggressive line: Nc3 prepares g4 to chase the f5 bishop.'],
      'e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4': ['¡A por el alfil! Ganamos espacio con tiempo en el flanco de rey.', 'After the bishop! We gain kingside space with tempo.'],
      'e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2': ['El caballo va a f4 para atacar el alfil de g6 otra vez.', 'The knight heads to f4 to attack the g6 bishop again.'],
      'e4 c6 d4 d5 e5 c5': ['Las negras atacan d4 sin sacar el alfil: tomamos en c5 e intentamos quedarnos el peón.', 'Black attacks d4 without developing the bishop: we take on c5 and try to keep the pawn.'],
      'e4 c6 d4 d5 e5 c5 dxc5 Nc6 Nf3 Bg4 Bb5 e6 b4': ['Sujetamos el peón de c5 con otro peón: así mantenemos el de más.', 'We support the c5 pawn with another pawn: that way we keep the extra one.'],
    },
    lines: [
      ln('short', L('Sistema Short (4.Cf3 y 5.Ae2)', 'Short system (4.Nf3 and 5.Be2)'), 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nd7 O-O Ne7 c4', L('El plan moderno y tranquilo: desarrollo, enroque y c4 para abrir el juego cuando estemos listos.', 'The modern, calm plan: development, castling and c4 to open the game when we are ready.')),
      ln('g4', L('Ataque con 4.Cc3 y 5.g4', 'Attack with 4.Nc3 and 5.g4'), 'e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2 c5 Be3', L('La línea agresiva: g4 y Cge2-f4 persiguen al alfil y ganan espacio en el flanco de rey.', 'The aggressive line: g4 and Nge2-f4 chase the bishop and gain kingside space.')),
      ln('c5', L('Contra 3...c5', 'Against 3...c5'), 'e4 c6 d4 d5 e5 c5 dxc5 Nc6 Nf3 Bg4 Bb5 e6 b4 a5 c3 Ne7', L('Las negras atacan d4 enseguida: tomamos en c5 y defendemos el peón de más con b4 y c3.', 'Black attacks d4 at once: we take on c5 and keep the extra pawn with b4 and c3.')),
    ],
  },
];

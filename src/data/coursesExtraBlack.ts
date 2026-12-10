// More opening courses for Black (part 3): theory, variations and why each key move is played.
// Original text by DeepChess. Every line is checked by scripts/check-courses.mjs (legality) and
// scripts/check-courses-engine.mjs (Stockfish).
import { L, ln, type CourseData } from './courses.ts';

export const EXTRA_BLACK: CourseData[] = [
  // ------------------------------------------------------------------ Dragon
  {
    id: 'dragon',
    side: 'black',
    name: L('Siciliana Dragón', 'Sicilian Dragon'),
    eco: 'B70–B79',
    families: [],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'En el Dragón (1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 g6) el alfil de f8 va a g7 y apunta por la gran diagonal hasta b2 y a1. Es una de las aperturas más afiladas: contra el Ataque Yugoslavo los dos bandos enrocan en lados opuestos y la partida es una carrera de ataques.',
        'In the Dragon (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6) the f8 bishop goes to g7 and aims down the long diagonal to b2 and a1. It is one of the sharpest openings: against the Yugoslav Attack both sides castle on opposite wings and the game becomes an attacking race.',
      ),
      goals: [
        L('Usar el alfil de g7 contra el flanco de dama blanco.', 'Use the g7 bishop against White\'s queenside.'),
        L('Atacar por la columna c semiabierta: ...Tc8, ...Ce5-c4 y a veces el sacrificio de calidad en c3.', 'Attack along the half-open c-file: ...Rc8, ...Ne5-c4 and sometimes the exchange sacrifice on c3.'),
        L('Romper con ...d5 si las blancas se descuidan.', 'Break with ...d5 if White is careless.'),
      ],
      strengths: [
        L('Juego muy activo y con iniciativa para las negras.', 'Very active play with initiative for Black.'),
        L('El alfil de g7 es una pieza fortísima.', 'The g7 bishop is an extremely strong piece.'),
      ],
      weaknesses: [
        L('Contra el Ataque Yugoslavo (f3, Dd2, enroque largo, h4-h5) hay que saber mucha teoría.', 'Against the Yugoslav Attack (f3, Qd2, long castling, h4-h5) you need a lot of theory.'),
        L('La columna h se abre contra nuestro rey: un error y el mate llega rápido.', 'The h-file opens against our king: one mistake and mate comes fast.'),
      ],
      structure: L(
        'Peones negros en d6, e7 y la cadena f7-g6-h7. La casilla d5 es débil, pero la columna c y la gran diagonal compensan.',
        'Black pawns on d6, e7 and the f7-g6-h7 chain. The d5 square is weak, but the c-file and the long diagonal compensate.',
      ),
    },
    notes: {
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6': ['El Dragón: el alfil irá a g7, a la diagonal más larga del tablero.', 'The Dragon: the bishop goes to g7, onto the longest diagonal on the board.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3': ['El Ataque Yugoslavo: f3, Dd2, enroque largo y h4-h5 contra nuestro rey.', 'The Yugoslav Attack: f3, Qd2, long castling and h4-h5 against our king.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4': ['El alfil va a c4 para evitar ...d5 y apuntar a f7.', 'The bishop goes to c4 to stop ...d5 and to aim at f7.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8': ['La torre a la columna c: es nuestra vía de ataque contra el rey blanco.', 'The rook to the c-file: it is our attacking route against White\'s king.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5': ['El caballo va a c4 para cambiar el alfil de e3 o el de b3, los defensores del rey blanco.', 'The knight heads to c4 to trade the e3 or b3 bishop, White\'s king defenders.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5': ['Sin el alfil en c4, ¡rompemos de inmediato con ...d5! Es la mejor respuesta.', 'Without the bishop on c4, we break at once with ...d5! It is the best reply.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6': ['Tomamos hacia el centro: la columna b se abre contra el enroque largo blanco.', 'We take towards the centre: the b-file opens against White\'s long castle.'],
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2': ['La variante clásica: las blancas enrocan corto y juegan con calma.', 'The Classical Variation: White castles short and plays calmly.'],
    },
    lines: [
      ln('yugoslav-bc4', L('Ataque Yugoslavo con 9.Ac4', 'Yugoslav Attack with 9.Bc4'), 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 Kb1 Nc4 Bxc4 Rxc4', L('La línea principal: las negras atacan por la columna c con ...Tc8 y ...Ce5-c4.', 'The main line: Black attacks along the c-file with ...Rc8 and ...Ne5-c4.')),
      ln('yugoslav-d5', L('Ataque Yugoslavo con 9.O-O-O: ...d5', 'Yugoslav Attack with 9.O-O-O: ...d5'), 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4 Bxd4 Qxd4 Qb6', L('Si las blancas enrocan sin Ac4, la ruptura ...d5 libera el juego y abre la columna b.', 'If White castles without Bc4, the ...d5 break frees the game and opens the b-file.')),
      ln('classical', L('Variante clásica (6.Ae2)', 'Classical Variation (6.Be2)'), 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Nb3 Nc6 Be3 Be6 f4 Qc8', L('Contra el sistema tranquilo nos desarrollamos y jugamos ...Ae6, ...Dc8 y ...Td8 presionando el centro.', 'Against the calm system we develop and play ...Be6, ...Qc8 and ...Rd8 pressing the centre.')),
    ],
  },
  // ------------------------------------------------------------------ Sveshnikov
  {
    id: 'sveshnikov',
    side: 'black',
    name: L('Siciliana Sveshnikov', 'Sicilian Sveshnikov'),
    eco: 'B33',
    families: [],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'La Sveshnikov (2...Cc6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 e5) juega ...e5 enseguida: echa al caballo del centro y gana tiempo, a cambio de dejar la casilla d5 y un peón retrasado en d6. Es muy dinámica y la juegan campeones del mundo.',
        'The Sveshnikov (2...Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5) plays ...e5 at once: it kicks the knight from the centre and gains time, in exchange for the d5 square and a backward pawn on d6. It is very dynamic and played by world champions.',
      ),
      goals: [
        L('Ganar tiempos echando al caballo con ...e5 y ...a6.', 'Gain tempi by kicking the knight with ...e5 and ...a6.'),
        L('Romper con ...f5 para abrir el flanco de rey y activar los alfiles.', 'Break with ...f5 to open the kingside and activate the bishops.'),
        L('Atrapar o dejar fuera de juego al caballo de a3.', 'Trap or sideline the a3 knight.'),
      ],
      strengths: [
        L('Juego activo y pareja de alfiles en muchas líneas.', 'Active play and the bishop pair in many lines.'),
        L('Teoría estable y muy fiable.', 'Stable and very reliable theory.'),
      ],
      weaknesses: [
        L('La casilla d5 y el peón de d6 son debilidades permanentes.', 'The d5 square and the d6 pawn are permanent weaknesses.'),
        L('Tras ...gxf6 la estructura de peones queda rota.', 'After ...gxf6 the pawn structure is broken.'),
      ],
      structure: L(
        'Peones negros en d6 y e5 (y a menudo f5 tras ...gxf6). Las blancas ocupan d5 con un caballo; las negras atacan con ...f5 y la pareja de alfiles.',
        'Black pawns on d6 and e5 (and often f5 after ...gxf6). White occupies d5 with a knight; Black attacks with ...f5 and the bishop pair.',
      ),
    },
    notes: {
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5': ['La Sveshnikov: echamos al caballo y ganamos espacio, aunque d5 quede débil.', 'The Sveshnikov: we kick the knight and gain space, even though d5 becomes weak.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6': ['Imprescindible: ...d6 impide Cd6+.', 'Essential: ...d6 stops Nd6+.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3': ['El caballo tiene que ir al borde: en a3 está muy mal colocado.', 'The knight has to go to the edge: on a3 it is badly placed.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5': ['Le quitamos b5 al caballo de a3 y amenazamos ...b4 contra el de c3.', 'We take b5 from the a3 knight and threaten ...b4 against the c3 knight.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6': ['Peones rotos, pero tenemos la pareja de alfiles y la ruptura ...f5.', 'Broken pawns, but we have the bishop pair and the ...f5 break.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5': ['¡La ruptura típica! Atacamos e4 y abrimos líneas para los alfiles.', 'The typical break! We attack e4 and open lines for the bishops.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7': ['Línea moderna: mantenemos la estructura sana y cambiaremos el alfil de g5.', 'Modern line: we keep a healthy structure and will trade the g5 bishop.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5': ['Las blancas tienen espacio, pero el caballo de b5 está desplazado: lo echaremos con ...a6.', 'White has space, but the b5 knight is offside: we will kick it with ...a6.'],
    },
    lines: [
      ln('main', L('Principal: 9.Axf6 gxf6 10.Cd5 f5', 'Main line: 9.Bxf6 gxf6 10.Nd5 f5'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5 c3 Bg7 exf5 Bxf5 Nc2 O-O', L('La línea más famosa: estructura rota, pareja de alfiles y la ruptura ...f5.', 'The most famous line: a broken structure, the bishop pair and the ...f5 break.')),
      ln('nd5-be7', L('9.Cd5 Ae7', '9.Nd5 Be7'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5 a4 bxa4 Rxa4 a5', L('La versión moderna: estructura sana y el alfil de casillas negras muy activo en g5.', 'The modern version: a healthy structure and a very active dark-squared bishop on g5.')),
      ln('7nd5', L('Contra 7.Cd5', 'Against 7.Nd5'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Nb8 c4 Be7 Be2 O-O O-O a6 Nc3 Nd7 Kh1 f5', L('Una línea más tranquila: el caballo vuelve por b8-d7, echamos al de b5 con ...a6 y luego ...f5.', 'A quieter line: the knight reroutes via b8-d7, we kick the b5 knight with ...a6 and then play ...f5.')),
    ],
  },
  // ------------------------------------------------------------------ Taimanov
  {
    id: 'taimanov',
    side: 'black',
    name: L('Siciliana Taimanov', 'Sicilian Taimanov'),
    eco: 'B44–B49',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Taimanov (2...e6 3.d4 cxd4 4.Cxd4 Cc6) es una Siciliana flexible: las negras juegan ...Dc7, ...a6 y desarrollan según lo que hagan las blancas. Controla d4 y e5 sin comprometer la estructura y lleva a posiciones ricas y menos teóricas que la Najdorf.',
        'The Taimanov (2...e6 3.d4 cxd4 4.Nxd4 Nc6) is a flexible Sicilian: Black plays ...Qc7, ...a6 and develops according to White\'s set-up. It controls d4 and e5 without committing the structure and leads to rich positions with less theory than the Najdorf.',
      ),
      goals: [
        L('Desarrollo flexible: ...Dc7, ...a6, ...Cf6 y el alfil a b4 o e7.', 'Flexible development: ...Qc7, ...a6, ...Nf6 and the bishop to b4 or e7.'),
        L('Presionar por la columna c y con ...Ab4 sobre e4.', 'Press along the c-file and with ...Bb4 against e4.'),
        L('Romper en el centro con ...d5 cuando sea posible.', 'Break in the centre with ...d5 when possible.'),
      ],
      strengths: [
        L('Muy sólida y flexible.', 'Very solid and flexible.'),
        L('Menos teoría que otras Sicilianas.', 'Less theory than other Sicilians.'),
      ],
      weaknesses: [
        L('El peón de d6 (si se juega ...d6) y la casilla d6 pueden ser débiles.', 'The d6 pawn (if ...d6 is played) and the d6 square can be weak.'),
        L('Si las blancas juegan Cb5 y c4 (Maroczy), las negras tienen poco espacio.', 'If White plays Nb5 and c4 (Maroczy), Black has little space.'),
      ],
      structure: L(
        'Peones negros en e6 y a menudo d6/a6 (estructura Scheveningen o "erizo"). Las blancas tienen más espacio; las negras esperan para romper con ...d5 o ...b5.',
        'Black pawns on e6 and often d6/a6 (Scheveningen or "hedgehog" structure). White has more space; Black waits to break with ...d5 or ...b5.',
      ),
    },
    notes: {
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6': ['La Taimanov: el caballo controla d4 y e5 sin decidir todavía dónde va el peón de d.', 'The Taimanov: the knight controls d4 and e5 without deciding yet where the d-pawn goes.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7': ['La dama controla e5 y la columna c y prepara ...a6, ...Cf6 y ...Ab4.', 'The queen controls e5 and the c-file and prepares ...a6, ...Nf6 and ...Bb4.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6': ['...a6 quita la casilla b5 a los caballos blancos: imprescindible en esta estructura.', '...a6 takes b5 away from White\'s knights: essential in this structure.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4': ['El alfil clava el caballo de c3 y presiona e4: muy activo contra el enroque largo.', 'The bishop pins the c3 knight and presses on e4: very active against long castling.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Bb4': ['Contra el plan tranquilo también ...Ab4: atacamos e4 indirectamente.', 'Against the calm plan also ...Bb4: we attack e4 indirectly.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5': ['Las blancas buscan Cd6+. Respondemos con ...d6 y, si c4, con la estructura erizo.', 'White is after Nd6+. We reply ...d6 and, if c4, adopt the hedgehog structure.'],
      'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3': ['El caballo de a3 está mal; nosotros desarrollamos con calma y luego ...b6, ...Ab7.', 'The a3 knight is misplaced; we develop calmly and then play ...b6 and ...Bb7.'],
    },
    lines: [
      ln('english-attack', L('Contra el Ataque Inglés (Ae3, Dd2, O-O-O)', 'Against the English Attack (Be3, Qd2, O-O-O)'), 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Ne5', L('El alfil clava en c3 y el caballo salta a e5 y c4: juego activo contra el enroque largo.', 'The bishop pins on c3 and the knight jumps to e5 and c4: active play against long castling.')),
      ln('be2', L('Contra 6.Ae2 (sistema tranquilo)', 'Against 6.Be2 (calm system)'), 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Bb4 Na4 Be7', L('Las blancas enrocan corto; nosotros desarrollamos con ...a6, ...Cf6 y ...Ab4.', 'White castles short; we develop with ...a6, ...Nf6 and ...Bb4.')),
      ln('nb5', L('Contra 5.Cb5 (estructura erizo)', 'Against 5.Nb5 (hedgehog structure)'), 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 Be7 Be2 O-O O-O b6', L('Contra el Maroczy, el erizo: peones en a6-b6-d6-e6 y luego las rupturas ...b5 o ...d5.', 'Against the Maroczy, the hedgehog: pawns on a6-b6-d6-e6 and later the ...b5 or ...d5 breaks.')),
    ],
  },
  // ------------------------------------------------------------------ Accelerated Dragon
  {
    id: 'accelerated-dragon',
    side: 'black',
    name: L('Siciliana Dragón Acelerado', 'Accelerated Dragon'),
    eco: 'B34–B39',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'En el Dragón Acelerado (2...Cc6 3.d4 cxd4 4.Cxd4 g6) las negras retrasan ...d6 para poder romper con ...d5 en un solo paso. Así se evita el temible Ataque Yugoslavo. A cambio, las blancas pueden montar el Maroczy (c4) y ganar espacio.',
        'In the Accelerated Dragon (2...Nc6 3.d4 cxd4 4.Nxd4 g6) Black delays ...d6 so that ...d5 can be played in one go. That avoids the dangerous Yugoslav Attack. In return, White can set up the Maroczy (c4) and gain space.',
      ),
      goals: [
        L('Romper con ...d5 en una sola jugada si las blancas lo permiten.', 'Break with ...d5 in one move if White allows it.'),
        L('Contra el Maroczy, jugar con paciencia: ...d6, ...Ad7, ...Cxd4 y ...a5 o ...b5.', 'Against the Maroczy, play patiently: ...d6, ...Bd7, ...Nxd4 and ...a5 or ...b5.'),
        L('Usar el alfil de g7 contra d4 y b2.', 'Use the g7 bishop against d4 and b2.'),
      ],
      strengths: [
        L('Evita el Ataque Yugoslavo y sus ataques al rey.', 'It avoids the Yugoslav Attack and its king hunts.'),
        L('Posiciones sólidas con juego estratégico.', 'Solid positions with strategic play.'),
      ],
      weaknesses: [
        L('El Maroczy da a las blancas mucho espacio.', 'The Maroczy gives White a lot of space.'),
        L('Puede ser algo pasivo si no se conocen los planes.', 'It can be somewhat passive if you don\'t know the plans.'),
      ],
      structure: L(
        'Contra el Maroczy: peones blancos en c4 y e4 contra d6 y g6. Las negras cambian piezas para aliviar la falta de espacio y buscan la casilla d4 o la ruptura ...b5.',
        'Against the Maroczy: White pawns on c4 and e4 against d6 and g6. Black trades pieces to ease the lack of space and seeks the d4 square or the ...b5 break.',
      ),
    },
    notes: {
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6': ['Dragón Acelerado: fianchetto antes de ...d6, para poder jugar ...d5 de golpe.', 'Accelerated Dragon: the fianchetto before ...d6, so that ...d5 can come in one go.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4': ['El Maroczy: las blancas impiden ...d5 y ganan espacio.', 'The Maroczy Bind: White stops ...d5 and gains space.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7': ['Desarrollo completo. Plan: ...Cxd4 y ...Ac6 o ...a5 para presionar c4.', 'Full development. Plan: ...Nxd4 and ...Bc6 or ...a5 to press on c4.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3': ['Sin c4 ya podemos pensar en ...d5 en el momento adecuado.', 'Without c4 we can already think about ...d5 at the right moment.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 Qa5': ['La dama clava el caballo de c3 y prepara ...Cxe4 en algunos momentos.', 'The queen pins the c3 knight and prepares ...Nxe4 in some moments.'],
      'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 d6 f3 Bd7 Qd2 Nxd4 Bxd4 b5': ['¡...b5! Atacamos en el flanco de dama, donde las blancas quieren enrocar.', '...b5! We attack on the queenside, where White wants to castle.'],
    },
    lines: [
      ln('maroczy', L('Contra el Maroczy (5.c4)', 'Against the Maroczy (5.c4)'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7 Qd2 Nxd4 Bxd4 Bc6', L('Las blancas ganan espacio; nosotros cambiamos un par de piezas y presionamos c4 y e4.', 'White gains space; we trade a pair of pieces and press on c4 and e4.')),
      ln('classical-b5', L('Clásica con ...b5', 'Classical with ...b5'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 d6 f3 Bd7 Qd2 Nxd4 Bxd4 b5', L('Si las blancas buscan el Yugoslavo, atacamos rápido en el flanco de dama con ...b5.', 'If White goes for a Yugoslav set-up, we attack quickly on the queenside with ...b5.')),
      ln('qa5', L('Con 7...Da5', 'With 7...Qa5'), 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 Qa5 O-O O-O Bb3 d6 h3 Bd7', L('Una forma activa: la dama clava el caballo de c3 y deja la posición flexible.', 'An active way: the queen pins the c3 knight and keeps the position flexible.')),
    ],
  },
  // ------------------------------------------------------------------ Berlin Defence
  {
    id: 'berlin',
    side: 'black',
    name: L('Defensa Berlinesa', 'Berlin Defence'),
    eco: 'C65–C67',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Berlinesa (1.e4 e5 2.Cf3 Cc6 3.Ab5 Cf6) es la defensa más sólida contra la Española. Las negras contraatacan e4 y, en la línea principal, cambian las damas pronto: el famoso "final berlinés", muy difícil de ganar para las blancas.',
        'The Berlin (1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6) is the most solid defence to the Ruy Lopez. Black counterattacks e4 and, in the main line, trades queens early: the famous "Berlin endgame", very hard for White to win.',
      ),
      goals: [
        L('Contraatacar e4 en lugar de defender e5.', 'Counterattack e4 instead of defending e5.'),
        L('En el final berlinés, usar la pareja de alfiles y el rey en e8/c8.', 'In the Berlin endgame, use the bishop pair and the king on e8/c8.'),
        L('Contra 4.d3, desarrollar con ...Ac5, ...d6 y enrocar.', 'Against 4.d3, develop with ...Bc5, ...d6 and castle.'),
      ],
      strengths: [
        L('Extremadamente sólida: la "muralla de Berlín".', 'Extremely solid: the "Berlin Wall".'),
        L('Pareja de alfiles en el final principal.', 'The bishop pair in the main endgame.'),
      ],
      weaknesses: [
        L('Posiciones tranquilas: difícil ganar contra rivales que buscan tablas.', 'Quiet positions: hard to win against opponents who want a draw.'),
        L('El rey negro pierde el enroque en el final berlinés.', 'Black\'s king loses castling rights in the Berlin endgame.'),
      ],
      structure: L(
        'En el final: peones negros doblados en c (c7-c6) y mayoría blanca en el flanco de rey (e5, f, g, h). Las negras bloquean esa mayoría y usan sus alfiles.',
        'In the endgame: Black\'s doubled c-pawns (c7-c6) and White\'s kingside majority (e5, f, g, h). Black blockades that majority and uses the bishops.',
      ),
    },
    notes: {
      'e4 e5 Nf3 Nc6 Bb5 Nf6': ['La Berlinesa: en vez de defender e5, contraatacamos el peón de e4.', 'The Berlin: instead of defending e5, we counterattack the e4 pawn.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4': ['Tomamos el peón: las blancas lo recuperarán, pero simplificamos la posición.', 'We take the pawn: White will win it back, but we simplify the position.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6': ['El caballo ataca el alfil de b5 y defiende el peón de e5 indirectamente.', 'The knight attacks the b5 bishop and indirectly helps with e5.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6': ['Tomamos hacia fuera: se abren las líneas de nuestros alfiles.', 'We take away from the centre: our bishops\' lines open.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8': ['¡El final berlinés! Sin damas, la pareja de alfiles compensa la pérdida del enroque.', 'The Berlin endgame! With no queens, the bishop pair makes up for losing castling rights.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 d3': ['Las blancas evitan el final: defienden e4 y juegan una partida lenta.', 'White avoids the endgame: they defend e4 and play a slow game.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5': ['El alfil a su mejor diagonal, apuntando a f2.', 'The bishop goes to its best diagonal, aiming at f2.'],
      'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6': ['Contra 5.Te1 el caballo vuelve a d6 atacando el alfil.', 'Against 5.Re1 the knight drops back to d6 attacking the bishop.'],
    },
    lines: [
      ln('endgame', L('Final berlinés (4.O-O Cxe4 5.d4)', 'Berlin endgame (4.O-O Nxe4 5.d4)'), 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 h5', L('La línea principal: cambio de damas, pareja de alfiles y un final muy sólido.', 'The main line: a queen trade, the bishop pair and a very solid endgame.')),
      ln('d3', L('Contra 4.d3', 'Against 4.d3'), 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6 h3 a6 Ba4 Ba7', L('Partida lenta de maniobras: alfil a c5 (y luego a7), enroque y ...d6.', 'A slow manoeuvring game: bishop to c5 (then a7), castling and ...d6.')),
      ln('re1', L('Contra 5.Te1', 'Against 5.Re1'), 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1 Re8', L('Las blancas recuperan el peón; nosotros cambiamos piezas y igualamos con comodidad.', 'White regains the pawn; we trade pieces and equalise comfortably.')),
    ],
  },
  // ------------------------------------------------------------------ Marshall Attack
  {
    id: 'marshall',
    side: 'black',
    name: L('Ataque Marshall', 'Marshall Attack'),
    eco: 'C89',
    families: [],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'El Ataque Marshall es un gambito de las negras en la Española cerrada: tras 7...O-O 8.c3 d5 se entrega el peón de e5 para lanzar un ataque inmediato contra el rey blanco con ...Ad6, ...Dh4 y ...Dh3. Tiene tanta compensación que muchas blancas lo evitan con 8.a4 o 8.h3.',
        'The Marshall Attack is a Black gambit in the Closed Ruy Lopez: after 7...O-O 8.c3 d5 the e5 pawn is given up to launch an immediate attack on White\'s king with ...Bd6, ...Qh4 and ...Qh3. It offers so much compensation that many players avoid it with 8.a4 or 8.h3.',
      ),
      goals: [
        L('Abrir líneas contra el rey blanco con ...d5.', 'Open lines against White\'s king with ...d5.'),
        L('Llevar la dama a h3 y las piezas al flanco de rey.', 'Bring the queen to h3 and the pieces to the kingside.'),
        L('Contra el anti-Marshall, jugar una Española normal y sólida.', 'Against the Anti-Marshall, play a normal, solid Ruy Lopez.'),
      ],
      strengths: [
        L('Ataque muy peligroso y a largo plazo.', 'A very dangerous, long-lasting attack.'),
        L('Las blancas tienen que defenderse con precisión durante muchas jugadas.', 'White must defend precisely for many moves.'),
      ],
      weaknesses: [
        L('Un peón de menos: si el ataque falla, el final es peor.', 'A pawn down: if the attack fails, the endgame is worse.'),
        L('Mucha teoría concreta.', 'A lot of concrete theory.'),
      ],
      structure: L(
        'Columna e abierta, peón blanco en d4 y piezas negras apuntando al flanco de rey (alfil en d6, dama en h3, torre a e6 o e8).',
        'An open e-file, a white pawn on d4 and Black\'s pieces aimed at the kingside (bishop on d6, queen on h3, rook to e6 or e8).',
      ),
    },
    notes: {
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O': ['Enrocamos antes de ...d6: así preparamos el gambito Marshall.', 'We castle before ...d6: that prepares the Marshall gambit.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5': ['¡El Marshall! Entregamos e5 para abrir líneas contra el rey blanco.', 'The Marshall! We give up e5 to open lines against White\'s king.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6': ['Defendemos el caballo y abrimos la diagonal de la dama. Viene ...Ad6 y ...Dh4.', 'We defend the knight and open the queen\'s diagonal. ...Bd6 and ...Qh4 are coming.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4': ['La dama entra en el ataque y obliga a g3, que debilita las casillas blancas.', 'The queen joins the attack and forces g3, which weakens the light squares.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3': ['La dama en h3, junto a ...Ag4 y ...Tae8: el ataque típico del Marshall.', 'The queen on h3, together with ...Bg4 and ...Rae8: the typical Marshall attack.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4': ['El anti-Marshall: las blancas atacan b5 para evitar el gambito.', 'The Anti-Marshall: White attacks b5 to avoid the gambit.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 b4': ['Avanzamos el peón y ganamos espacio en el flanco de dama.', 'We push the pawn and gain queenside space.'],
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O h3': ['Otro anti-Marshall: h3 prepara d4 sin permitir ...Ag4.', 'Another Anti-Marshall: h3 prepares d4 without allowing ...Bg4.'],
    },
    lines: [
      ln('main', L('Línea principal (12...Dh4)', 'Main line (12...Qh4)'), 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3', L('El gambito completo: peón entregado, alfil en d6 y dama en h3 contra el rey blanco.', 'The full gambit: pawn given, bishop on d6 and queen on h3 against White\'s king.')),
      ln('anti-a4', L('Anti-Marshall con 8.a4', 'Anti-Marshall with 8.a4'), 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 b4 d3 d6 a5 Be6', L('Avanzamos con ...b4, desarrollamos y cambiamos el alfil de b3 con ...Ae6.', 'We push ...b4, develop and trade the b3 bishop with ...Be6.')),
      ln('anti-h3', L('Anti-Marshall con 8.h3', 'Anti-Marshall with 8.h3'), 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O h3 Bb7 d3 d6 a3 Na5 Ba2 c5', L('Una Española normal: ...Ab7, ...d6 y ganamos espacio con ...Ca5 y ...c5.', 'A normal Ruy Lopez: ...Bb7, ...d6 and we gain space with ...Na5 and ...c5.')),
    ],
  },
  // ------------------------------------------------------------------ Philidor Defence
  {
    id: 'philidor',
    side: 'black',
    name: L('Defensa Philidor', 'Philidor Defence'),
    eco: 'C41',
    families: ['Philidor Defense'],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'La Philidor (1.e4 e5 2.Cf3 d6) defiende e5 con el peón de d. Es sólida y fácil de jugar: las negras montan una fortaleza con ...Cf6, ...Cbd7, ...Ae7, ...c6 y el enroque (sistema Hanham), y esperan el momento de romper con ...b5 o ...exd4.',
        'The Philidor (1.e4 e5 2.Nf3 d6) defends e5 with the d-pawn. It is solid and easy to play: Black builds a fortress with ...Nf6, ...Nbd7, ...Be7, ...c6 and castling (the Hanham set-up), and waits for the right moment to break with ...b5 or ...exd4.',
      ),
      goals: [
        L('Mantener el punto fuerte de e5.', 'Hold the e5 strongpoint.'),
        L('Desarrollo compacto: ...Cf6, ...Cbd7, ...Ae7, ...c6 y enroque.', 'Compact development: ...Nf6, ...Nbd7, ...Be7, ...c6 and castling.'),
        L('Ganar espacio en el flanco de dama con ...b5 y ...a5.', 'Gain queenside space with ...b5 and ...a5.'),
      ],
      strengths: [
        L('Muy sólida y con poca teoría.', 'Very solid and low on theory.'),
        L('El mismo esquema sirve también tras 1.e4 d6.', 'The same set-up also works after 1.e4 d6.'),
      ],
      weaknesses: [
        L('Posiciones algo pasivas: el alfil de e7 tiene poco juego.', 'Somewhat passive positions: the e7 bishop has little scope.'),
        L('Hay que cuidar f7 al principio (Ac4 y Cg5).', 'You must watch f7 early on (Bc4 and Ng5).'),
      ],
      structure: L(
        'Peones negros en d6 y e5 (centro cerrado) o, tras ...exd4, peón en d6 contra e4 de las blancas, como en una Pirc.',
        'Black pawns on d6 and e5 (a closed centre) or, after ...exd4, a pawn on d6 against White\'s e4, as in a Pirc.',
      ),
    },
    notes: {
      'e4 e5 Nf3 d6': ['La Philidor: defendemos e5 con el peón, de forma sólida aunque algo pasiva.', 'The Philidor: we defend e5 with a pawn, solidly if somewhat passively.'],
      'e4 e5 Nf3 d6 d4 exd4': ['Cedemos el centro y desarrollamos rápido: estructura parecida a la Pirc.', 'We give up the centre and develop quickly: a Pirc-like structure.'],
      'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7': ['Desarrollo tranquilo: enroque y luego ...Te8 y ...Af8 presionando e4.', 'Calm development: castling and then ...Re8 and ...Bf8 pressing on e4.'],
      'e4 d6 d4 Nf6 Nc3 e5': ['La Philidor por otro orden: así evitamos líneas incómodas con dxe5.', 'The Philidor by another move order: this avoids awkward dxe5 lines.'],
      'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7': ['El sistema Hanham: el caballo defiende e5 y mantenemos la tensión.', 'The Hanham set-up: the knight defends e5 and we keep the tension.'],
      'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7': ['Cuidado con f7: con ...Ae7 y el enroque queda protegido.', 'Watch out for f7: ...Be7 and castling keep it safe.'],
      'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1 c6': ['...c6 prepara ...b5 para echar al alfil de c4 y ganar espacio.', '...c6 prepares ...b5 to kick the c4 bishop and gain space.'],
    },
    lines: [
      ln('hanham', L('Sistema Hanham (por 1...d6)', 'Hanham set-up (via 1...d6)'), 'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 b6', L('La fortaleza: e5 bien defendido, enroque y luego ...b5 o ...exd4 en el momento justo.', 'The fortress: e5 well defended, castling and later ...b5 or ...exd4 at the right moment.')),
      ln('exd4', L('Con 3...exd4', 'With 3...exd4'), 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Re8 Bf4 Bf8', L('Cedemos el centro: piezas activas y presión sobre e4 con ...Te8.', 'We give up the centre: active pieces and pressure on e4 with ...Re8.')),
      ln('bc4', L('Contra 3.Ac4', 'Against 3.Bc4'), 'e4 e5 Nf3 d6 Bc4 Be7 d4 exd4 Nxd4 Nf6 Nc3 O-O O-O Re8 Re1 Bf8', L('Primero ...Ae7 para proteger f7 y luego el mismo plan: ...exd4, enroque y ...Te8.', 'First ...Be7 to protect f7 and then the same plan: ...exd4, castling and ...Re8.')),
    ],
  },
  // ------------------------------------------------------------------ Tarrasch Defence
  {
    id: 'tarrasch',
    side: 'black',
    name: L('Defensa Tarrasch', 'Tarrasch Defence'),
    eco: 'D32–D34',
    families: ['Tarrasch Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Tarrasch (1.d4 d5 2.c4 e6 3.Cc3 c5) acepta un peón aislado en d5 a cambio de piezas muy activas y columnas abiertas. Es una defensa combativa contra el Gambito de Dama, con planes claros: ...Cc6, ...Cf6, ...Ae7, enroque y juego por la columna e y c.',
        'The Tarrasch (1.d4 d5 2.c4 e6 3.Nc3 c5) accepts an isolated pawn on d5 in exchange for very active pieces and open files. It is a fighting defence to the Queen\'s Gambit with clear plans: ...Nc6, ...Nf6, ...Be7, castling and play on the e- and c-files.',
      ),
      goals: [
        L('Usar la actividad del peón aislado: casillas e4 y c4 para los caballos.', 'Use the isolated pawn\'s activity: e4 and c4 for the knights.'),
        L('Ataque en el flanco de rey con ...Ae6, ...Dd7 y ...Ah3.', 'Kingside attack with ...Be6, ...Qd7 and ...Bh3.'),
        L('Evitar cambios de piezas que dejen solo el peón débil.', 'Avoid piece trades that leave only the weak pawn.'),
      ],
      strengths: [
        L('Desarrollo libre y muy activo.', 'Free and very active development.'),
        L('Planes fáciles de entender.', 'Plans that are easy to understand.'),
      ],
      weaknesses: [
        L('El peón aislado de d5 es un objetivo, sobre todo en el final.', 'The isolated d5 pawn is a target, especially in the endgame.'),
        L('Contra el fianchetto (g3 y Ag2) el peón de d5 sufre mucha presión.', 'Against the fianchetto (g3 and Bg2) the d5 pawn comes under heavy pressure.'),
      ],
      structure: L(
        'Peón negro aislado en d5 contra el peón de e2/e3 blanco. Las negras atacan; las blancas bloquean en d4 y presionan d5.',
        'An isolated black pawn on d5 against White\'s e2/e3 pawn. Black attacks; White blockades on d4 and presses d5.',
      ),
    },
    notes: {
      'd4 d5 c4 e6 Nc3 c5': ['La Tarrasch: atacamos el centro blanco y aceptamos un peón aislado a cambio de actividad.', 'The Tarrasch: we strike at White\'s centre and accept an isolated pawn for activity.'],
      'd4 d5 c4 e6 Nc3 c5 cxd5 exd5': ['Recuperamos con el peón: se abre la diagonal del alfil de c8.', 'We recapture with the pawn: the c8 bishop\'s diagonal opens.'],
      'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3': ['La línea principal: el alfil de g2 presionará nuestro peón de d5.', 'The main line: the g2 bishop will press our d5 pawn.'],
      'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O': ['Desarrollo completo. Ahora las blancas suelen jugar Ag5 o dxc5.', 'Development complete. Now White usually plays Bg5 or dxc5.'],
      'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 cxd4 Nxd4 h6': ['Preguntamos al alfil antes de decidir el plan; ...Te8 y ...Ae6 vienen después.', 'We question the bishop before choosing a plan; ...Re8 and ...Be6 come next.'],
      'd4 d5 c4 e6 Nc3 c5 e3': ['Las blancas juegan con calma: desarrollamos igual y la estructura se decidirá luego.', 'White plays calmly: we develop the same way and the structure will be decided later.'],
      'd4 d5 c4 e6 Nc3 c5 e3 Nf6 Nf3 Nc6 cxd5 exd5': ['Peón aislado con piezas activas: los caballos irán a e4 y el alfil a g4.', 'An isolated pawn with active pieces: the knights head to e4 and the bishop to g4.'],
    },
    lines: [
      ln('main', L('Línea principal (6.g3)', 'Main line (6.g3)'), 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 cxd4 Nxd4 h6 Be3 Re8', L('La línea más jugada: las blancas presionan d5 con el fianchetto; nosotros jugamos con piezas activas.', 'The most played line: White presses d5 with the fianchetto; we play with active pieces.')),
      ln('e3', L('Contra 4.e3', 'Against 4.e3'), 'd4 d5 c4 e6 Nc3 c5 e3 Nf6 Nf3 Nc6 cxd5 exd5 Be2 Be7 O-O O-O dxc5 Bxc5 b3 Bf5', L('Una posición típica de peón aislado: alfiles activos y caballos hacia e4.', 'A typical isolated pawn position: active bishops and knights heading to e4.')),
    ],
  },
  // ------------------------------------------------------------------ Budapest Gambit
  {
    id: 'budapest',
    side: 'black',
    name: L('Gambito Budapest', 'Budapest Gambit'),
    eco: 'A51–A52',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Budapest (1.d4 Cf6 2.c4 e5) es un gambito sorpresa contra el Gambito de Dama: tras 3.dxe5 Cg4 las negras suelen recuperar el peón de e5 con ...Cc6, ...Ab4+ y ...De7, con desarrollo muy rápido y piezas activas.',
        'The Budapest (1.d4 Nf6 2.c4 e5) is a surprise gambit against 1.d4 2.c4: after 3.dxe5 Ng4 Black usually wins back the e5 pawn with ...Nc6, ...Bb4+ and ...Qe7, with very fast development and active pieces.',
      ),
      goals: [
        L('Recuperar el peón de e5 con ...Cc6, ...Ab4+ y ...De7.', 'Win back the e5 pawn with ...Nc6, ...Bb4+ and ...Qe7.'),
        L('Desarrollo rápido y ataque en el flanco de rey con ...Tf6-h6 en algunas líneas.', 'Fast development and a kingside attack with ...Rf6-h6 in some lines.'),
        L('Sorprender a un rival que espera teoría del Gambito de Dama.', 'Surprise an opponent expecting Queen\'s Gambit theory.'),
      ],
      strengths: [
        L('Poca teoría y mucha iniciativa.', 'Little theory and lots of initiative.'),
        L('Trampas peligrosas para las blancas.', 'Dangerous traps for White.'),
      ],
      weaknesses: [
        L('Con juego preciso las blancas mantienen algo de ventaja.', 'With precise play White keeps some advantage.'),
        L('Si no se recupera el peón, la compensación es escasa.', 'If the pawn is not regained, the compensation is thin.'),
      ],
      structure: L(
        'Tras recuperar e5, las blancas tienen más espacio (c4, e3) y las negras piezas activas y casillas en e5 y d4.',
        'After regaining e5, White has more space (c4, e3) and Black has active pieces and squares on e5 and d4.',
      ),
    },
    notes: {
      'd4 Nf6 c4 e5': ['¡El gambito Budapest! Ofrecemos un peón para desarrollarnos con rapidez.', 'The Budapest Gambit! We offer a pawn to develop quickly.'],
      'd4 Nf6 c4 e5 dxe5 Ng4': ['El caballo ataca e5 y amenaza recuperar el peón enseguida.', 'The knight attacks e5 and threatens to win the pawn back at once.'],
      'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6': ['Otro atacante sobre e5: las blancas no pueden defenderlo para siempre.', 'Another attacker on e5: White cannot defend it forever.'],
      'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+': ['El jaque obliga a bloquear con Cbd2 o Cc3, y la dama entrará en e7.', 'The check forces a block with Nbd2 or Nc3, and the queen will come to e7.'],
      'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7': ['Cuarto atacante sobre e5: recuperamos el peón con buen juego.', 'A fourth attacker on e5: we win the pawn back with good play.'],
      'd4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5': ['El alfil apunta a f2: cuidado con las amenazas sobre el rey blanco.', 'The bishop aims at f2: White must watch the threats against the king.'],
    },
    lines: [
      ln('bf4', L('Contra 4.Af4', 'Against 4.Bf4'), 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2 O-O O-O Bxd2 Qxd2 d6', L('La línea principal: recuperamos el peón con cuatro atacantes sobre e5 y enrocamos.', 'The main line: we regain the pawn with four attackers on e5 and castle.')),
      ln('nf3', L('Contra 4.Cf3', 'Against 4.Nf3'), 'd4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5 e3 Nc6 Be2 O-O O-O Re8 Nc3 Ngxe5 Nxe5 Nxe5', L('Alfil a c5, enroque y ...Te8: recuperamos e5 con piezas muy activas.', 'Bishop to c5, castling and ...Re8: we win back e5 with very active pieces.')),
    ],
  },
  // ------------------------------------------------------------------ Albin Countergambit
  {
    id: 'albin',
    side: 'black',
    name: L('Contragambito Albin', 'Albin Countergambit'),
    eco: 'D08–D09',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Albin (1.d4 d5 2.c4 e5) contraataca el Gambito de Dama con otro gambito. Tras 3.dxe5 d4 el peón de d4 molesta mucho a las blancas, y las negras desarrollan con ...Cc6, ...Ag4 o ...Ae6, ...Dd7 y enroque largo para atacar.',
        'The Albin (1.d4 d5 2.c4 e5) answers the Queen\'s Gambit with a counter-gambit. After 3.dxe5 d4 the d4 pawn cramps White, and Black develops with ...Nc6, ...Bg4 or ...Be6, ...Qd7 and long castling to attack.',
      ),
      goals: [
        L('Mantener el peón de d4 como una cuña en el campo blanco.', 'Keep the d4 pawn as a wedge in White\'s camp.'),
        L('Recuperar e5 más tarde con ...Cge7-g6 o atacar con enroque largo.', 'Win back e5 later with ...Nge7-g6 or attack with long castling.'),
        L('Aprovechar trampas como la de Lasker (4.e3? Ab4+).', 'Use traps such as Lasker\'s (4.e3? Bb4+).'),
      ],
      strengths: [
        L('Juego activo y sorpresa.', 'Active play and surprise value.'),
        L('El peón de d4 dificulta el desarrollo blanco.', 'The d4 pawn hinders White\'s development.'),
      ],
      weaknesses: [
        L('Un peón de menos y teoría favorable a las blancas con buen juego.', 'A pawn down, and theory favours White with good play.'),
        L('El peón de d4 puede caer si se queda sin apoyo.', 'The d4 pawn can fall if it loses its support.'),
      ],
      structure: L(
        'Peón negro avanzado en d4 y peón blanco en e5. Las blancas juegan con fianchetto (g3, Ag2) contra d4 y b7; las negras atacan con piezas.',
        'An advanced black pawn on d4 and a white pawn on e5. White fianchettoes (g3, Bg2) against d4 and b7; Black attacks with pieces.',
      ),
    },
    notes: {
      'd4 d5 c4 e5': ['¡El contragambito Albin! Respondemos al gambito con otro gambito.', 'The Albin Countergambit! We answer the gambit with a gambit.'],
      'd4 d5 c4 e5 dxe5 d4': ['El peón avanza y se convierte en una cuña que molesta el desarrollo blanco.', 'The pawn advances and becomes a wedge that hinders White\'s development.'],
      'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6': ['El caballo defiende d4 y presiona e5.', 'The knight defends d4 and presses on e5.'],
      'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6': ['El alfil ataca c4 y prepara ...Dd7 y el enroque largo.', 'The bishop attacks c4 and prepares ...Qd7 and long castling.'],
      'd4 d5 c4 e5 dxe5 d4 e3': ['Error típico: abre el centro cuando nuestras piezas están mejor preparadas.', 'A typical mistake: it opens the centre when our pieces are better prepared.'],
      'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3': ['¡La trampa de Lasker! Si 6.Axb4?, ...exf2+ y ...fxg1=C+ gana.', 'Lasker\'s trap! If 6.Bxb4?, ...exf2+ and ...fxg1=N+ wins.'],
      'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+': ['¡Coronamos en caballo con jaque! Una de las trampas más famosas.', 'We promote to a knight with check! One of the most famous traps.'],
    },
    lines: [
      ln('g3', L('Contra 4.Cf3 y 5.g3', 'Against 4.Nf3 and 5.g3'), 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 Nge7 O-O Ng6', L('La línea principal: el caballo de g6 recuperará e5 o apoyará el ataque.', 'The main line: the g6 knight will regain e5 or support the attack.')),
      ln('a3', L('Contra 5.a3', 'Against 5.a3'), 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Bg4 Nbd2 Qe7 h3 Bxf3 Nxf3 O-O-O', L('Cambiamos en f3, enrocamos largo y presionamos e5 con la dama y las torres.', 'We take on f3, castle long and press e5 with the queen and rooks.')),
      ln('lasker', L('La trampa de Lasker (4.e3?)', 'Lasker\'s trap (4.e3?)'), 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1 Bg4+', L('Si las blancas abren con 4.e3, el jaque en b4 y la coronación en caballo ganan material.', 'If White opens with 4.e3, the check on b4 and the knight promotion win material.')),
    ],
  },
  // ------------------------------------------------------------------ Chigorin Defence
  {
    id: 'chigorin',
    side: 'black',
    name: L('Defensa Chigorin', 'Chigorin Defence'),
    eco: 'D07',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Chigorin (1.d4 d5 2.c4 Cc6) rompe las reglas clásicas: el caballo bloquea el peón de c, pero las negras buscan juego de piezas, cambian el alfil por el caballo de f3 y presionan d4. Lleva a posiciones originales con alfiles contra caballos.',
        'The Chigorin (1.d4 d5 2.c4 Nc6) breaks the classical rules: the knight blocks the c-pawn, but Black seeks piece play, trades the bishop for the f3 knight and presses d4. It leads to original positions with bishops against knights.',
      ),
      goals: [
        L('Presionar d4 con el caballo de c6, la dama y ...e5.', 'Press d4 with the c6 knight, the queen and ...e5.'),
        L('Cambiar el alfil por el caballo (...Axf3) para debilitar el centro blanco.', 'Trade the bishop for the knight (...Bxf3) to weaken White\'s centre.'),
        L('Desarrollo rápido y juego activo de piezas.', 'Quick development and active piece play.'),
      ],
      strengths: [
        L('Muy original: el rival sale enseguida de su teoría.', 'Very original: the opponent soon leaves their theory.'),
        L('Juego activo y desequilibrado.', 'Active, unbalanced play.'),
      ],
      weaknesses: [
        L('Las blancas suelen quedar con la pareja de alfiles.', 'White often keeps the bishop pair.'),
        L('El caballo de c6 bloquea el peón de c.', 'The c6 knight blocks the c-pawn.'),
      ],
      structure: L(
        'Centro abierto o semiabierto: las negras presionan d4 con piezas y peón de e; las blancas tienen los alfiles y más centro.',
        'An open or semi-open centre: Black presses d4 with pieces and the e-pawn; White has the bishops and more centre.',
      ),
    },
    notes: {
      'd4 d5 c4 Nc6': ['La Chigorin: desarrollamos el caballo y presionamos d4, aunque tape el peón de c.', 'The Chigorin: we develop the knight and press d4, even though it blocks the c-pawn.'],
      'd4 d5 c4 Nc6 Nf3 Bg4': ['El alfil clava el caballo que defiende d4.', 'The bishop pins the knight that defends d4.'],
      'd4 d5 c4 Nc6 Nf3 Bg4 cxd5 Bxf3': ['Cambiamos antes de recuperar: las blancas quedan con peones doblados en f.', 'We trade before recapturing: White is left with doubled f-pawns.'],
      'd4 d5 c4 Nc6 Nf3 Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5': ['¡Atacamos d4! Las piezas negras están muy activas.', 'We hit d4! Black\'s pieces are very active.'],
      'd4 d5 c4 Nc6 Nc3 dxc4': ['Tomamos en c4 y aceleramos el desarrollo con ...Cf6 y ...Ag4.', 'We take on c4 and speed up development with ...Nf6 and ...Bg4.'],
      'd4 d5 c4 Nc6 cxd5 Qxd5': ['La dama recupera en el centro: no hay Cc3 que la moleste todavía.', 'The queen recaptures in the centre: there is no Nc3 to bother it yet.'],
      'd4 d5 c4 Nc6 cxd5 Qxd5 e3 e5': ['Atacamos d4 con el peón: el centro se abre con nuestras piezas activas.', 'We attack d4 with the pawn: the centre opens with our pieces active.'],
    },
    lines: [
      ln('nf3', L('Contra 3.Cf3', 'Against 3.Nf3'), 'd4 d5 c4 Nc6 Nf3 Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5 Nc3 Bb4 Bd2 Bxc3 bxc3 Qd6', L('Cambiamos el alfil por el caballo, recuperamos en d5 con la dama y atacamos d4 con ...e5.', 'We trade the bishop for the knight, recapture on d5 with the queen and hit d4 with ...e5.')),
      ln('nc3', L('Contra 3.Cc3', 'Against 3.Nc3'), 'd4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6 e4 Bg4 Be3 e6 Bxc4 Bb4', L('Tomamos en c4, desarrollamos con tiempo y clavamos los caballos con ...Ag4 y ...Ab4.', 'We take on c4, develop with tempo and pin the knights with ...Bg4 and ...Bb4.')),
      ln('cxd5', L('Contra 3.cxd5', 'Against 3.cxd5'), 'd4 d5 c4 Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 Bd2 Bxc3 bxc3 Nf6 f3 O-O', L('La dama recupera en el centro y ...e5 con ...Ab4 nos da un juego muy activo.', 'The queen recaptures in the centre and ...e5 with ...Bb4 gives us very active play.')),
    ],
  },
];

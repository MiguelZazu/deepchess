// More hand-written opening courses for Black: theory, variations and why each key move is played.
// Original text by DeepChess. See coursesMore.ts.
import { L, ln, type CourseData } from './courses.ts';

export const MORE_COURSES_BLACK: CourseData[] = [
  // ------------------------------------------------------------------ Slav / Semi-Slav
  {
    id: 'slav',
    side: 'black',
    name: L('Defensa Eslava y Semieslava', 'Slav and Semi-Slav Defence'),
    eco: 'D10–D19, D43–D49',
    families: ['Slav Defense', 'Semi-Slav Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Eslava (1.d4 d5 2.c4 c6) defiende d5 con el peón de c en lugar del de e. Así el alfil de c8 no queda encerrado y puede salir a f5 o g4. Es una de las defensas más sólidas contra el Gambito de Dama. La Semieslava combina ...c6 y ...e6 y lleva a posiciones más dinámicas.',
        'The Slav (1.d4 d5 2.c4 c6) defends d5 with the c-pawn instead of the e-pawn. That way the c8 bishop is not shut in and can come out to f5 or g4. It is one of the most solid defences to the Queen\'s Gambit. The Semi-Slav combines ...c6 and ...e6 and leads to more dynamic positions.',
      ),
      goals: [
        L('Sacar el alfil de c8 a f5 antes de jugar ...e6.', 'Bring the c8 bishop out to f5 before playing ...e6.'),
        L('Tomar en c4 cuando las blancas no puedan recuperarlo con comodidad.', 'Take on c4 when White cannot comfortably regain it.'),
        L('En la Semieslava, ...dxc4, ...b5 y ...c5 para abrir el flanco de dama.', 'In the Semi-Slav, ...dxc4, ...b5 and ...c5 to open the queenside.'),
      ],
      strengths: [
        L('Estructura de peones sana y sin piezas malas.', 'A healthy pawn structure with no bad pieces.'),
        L('Muy difícil de batir; la usan los mejores jugadores del mundo.', 'Very hard to beat; used by the best players in the world.'),
      ],
      weaknesses: [
        L('La variante del Cambio lleva a posiciones simétricas con pocas opciones de ganar.', 'The Exchange Variation leads to symmetrical positions with few winning chances.'),
        L('El peón de c6 quita esa casilla al caballo de b8.', 'The c6 pawn takes that square away from the b8 knight.'),
      ],
      structure: L(
        'Peones negros en c6-d5 (y e6 tras sacar el alfil). Contra a4 de las blancas, la casilla b4 es un buen puesto para el alfil o el caballo negro.',
        'Black pawns on c6-d5 (and e6 after the bishop is out). Against White\'s a4, b4 is a good outpost for Black\'s bishop or knight.',
      ),
    },
    notes: {
      'd4 d5 c4 c6': ['La Eslava: defendemos d5 con el peón de c, dejando libre la diagonal del alfil de c8.', 'The Slav: we defend d5 with the c-pawn, keeping the c8 bishop\'s diagonal open.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4': ['Ahora sí tomamos: las blancas tardan en recuperar el peón y ganamos tiempo para el alfil.', 'Now we take: White needs time to regain the pawn and we gain time for the bishop.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4': ['Las blancas impiden ...b5, que defendería el peón de c4.', 'White prevents ...b5, which would defend the c4 pawn.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5': ['El alfil sale a su mejor diagonal antes de cerrarla con ...e6: la idea central de la Eslava.', 'The bishop goes to its best diagonal before ...e6 closes it: the central idea of the Slav.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4': ['El alfil aprovecha la casilla b4, debilitada por a4, y clava el caballo.', 'The bishop uses the b4 square, weakened by a4, and pins the knight.'],
      'd4 d5 c4 c6 cxd5 cxd5': ['Eslava del Cambio: estructura simétrica. Desarrollamos todas las piezas antes de buscar más.', 'Exchange Slav: a symmetrical structure. We develop every piece before looking for more.'],
      'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5': ['Copiamos con cuidado: el alfil fuera de la cadena y todo desarrollado. Posición igualada.', 'We copy carefully: the bishop outside the chain and everything developed. An equal position.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6': ['La Semieslava: ...c6 y ...e6 forman un centro muy sólido y preparan ...dxc4 y ...b5.', 'The Semi-Slav: ...c6 and ...e6 form a very solid centre and prepare ...dxc4 and ...b5.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5': ['Variante Merano: ganamos tiempo atacando el alfil y preparamos ...Ab7 y ...c5.', 'Meran Variation: we gain time by attacking the bishop and prepare ...Bb7 and ...c5.'],
      'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6': ['...a6 prepara ...c5: con esa ruptura el alfil de b7 se convierte en una pieza excelente.', '...a6 prepares ...c5: with that break the b7 bishop becomes an excellent piece.'],
    },
    lines: [
      ln('main', L('Eslava principal (4...dxc4 5.a4 Af5)', 'Main Slav (4...dxc4 5.a4 Bf5)'), 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O', L('Tomamos en c4 cuando las blancas no pueden defenderlo con b3, sacamos el alfil a f5 y ocupamos b4.', 'We take on c4 when White cannot defend it with b3, bring the bishop to f5 and occupy b4.')),
      ln('exchange', L('Eslava del Cambio', 'Exchange Slav'), 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3 e6', L('Una estructura simétrica: desarrollamos igual que las blancas y nada malo puede pasar.', 'A symmetrical structure: we develop like White and nothing bad can happen.')),
      ln('meran', L('Semieslava: variante Merano', 'Semi-Slav: Meran Variation'), 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6', L('La versión dinámica: tomamos en c4, ganamos espacio con ...b5 y preparamos ...c5.', 'The dynamic version: we take on c4, gain space with ...b5 and prepare ...c5.')),
    ],
  },
  // ------------------------------------------------------------------ Nimzo-Indian
  {
    id: 'nimzo',
    side: 'black',
    name: L('Defensa Nimzoindia', 'Nimzo-Indian Defence'),
    eco: 'E20–E59',
    families: ['Nimzo-Indian Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Nimzoindia (1.d4 Cf6 2.c4 e6 3.Cc3 Ab4) clava el caballo de c3 para impedir e4. Las negras están dispuestas a cambiar el alfil por el caballo y dejar a las blancas con peones doblados. Es una de las defensas más respetadas: sólida, flexible y con mucho contenido estratégico.',
        'The Nimzo-Indian (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4) pins the c3 knight to stop e4. Black is willing to trade the bishop for the knight and leave White with doubled pawns. It is one of the most respected defences: solid, flexible and rich in strategy.',
      ),
      goals: [
        L('Impedir e4 controlando esa casilla con el caballo, el alfil y a veces ...d5 o ...b6-Ab7.', 'Stop e4 by controlling it with the knight, the bishop and sometimes ...d5 or ...b6-Bb7.'),
        L('Cambiar en c3 cuando los peones doblados queden débiles.', 'Take on c3 when the doubled pawns will be weak.'),
        L('Bloquear la posición si las blancas tienen la pareja de alfiles.', 'Block the position if White has the bishop pair.'),
      ],
      strengths: [
        L('Muy flexible: hay muchas formas de jugar según la respuesta blanca.', 'Very flexible: many ways to play depending on White\'s reply.'),
        L('Desarrollo rápido y enroque inmediato.', 'Quick development and immediate castling.'),
        L('Crea desequilibrios (alfiles contra caballos, peones doblados).', 'It creates imbalances (bishops against knights, doubled pawns).'),
      ],
      weaknesses: [
        L('Ceder la pareja de alfiles puede ser peligroso si la posición se abre.', 'Giving up the bishop pair can be dangerous if the position opens.'),
        L('Las blancas pueden evitarla con 3.Cf3 (India de Dama) o 3.g3 (Catalana).', 'White can avoid it with 3.Nf3 (Queen\'s Indian) or 3.g3 (Catalan).'),
      ],
      structure: L(
        'Si las negras cambian en c3, las blancas quedan con peones doblados en c3-c4: las negras los bloquean con ...c5, ...d6 y ...e5 y juegan contra ellos. Si no hay cambio, estructuras de Gambito de Dama con ...d5.',
        'If Black takes on c3, White gets doubled c3-c4 pawns: Black blocks them with ...c5, ...d6 and ...e5 and plays against them. With no exchange, Queen\'s Gambit structures with ...d5.',
      ),
    },
    notes: {
      'd4 Nf6 c4 e6': ['...e6 prepara ...d5 o ...Ab4 y deja salir el alfil de f8.', '...e6 prepares ...d5 or ...Bb4 and frees the f8 bishop.'],
      'd4 Nf6 c4 e6 Nc3 Bb4': ['La Nimzoindia: la clavada impide e4 y amenaza doblar los peones blancos.', 'The Nimzo-Indian: the pin stops e4 and threatens to double White\'s pawns.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 e3': ['Variante Rubinstein: las blancas se desarrollan con solidez y aceptan peones doblados si hace falta.', 'Rubinstein Variation: White develops solidly and accepts doubled pawns if needed.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5': ['Ocupamos el centro y controlamos e4 con el peón.', 'We occupy the centre and control e4 with the pawn.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5': ['Golpeamos d4: el juego se abre y nuestras piezas están mejor desarrolladas.', 'We hit d4: the game opens and our pieces are better developed.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3': ['Cambiamos ahora que la pareja de alfiles no es tan peligrosa y dejamos peones doblados.', 'We trade now that the bishop pair is not so dangerous, leaving doubled pawns.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 Qc2': ['Variante Clásica: la dama defiende c3 para evitar los peones doblados.', 'Classical Variation: the queen defends c3 to avoid doubled pawns.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6': ['Sin alfil de casillas negras, vigilamos e4 con el fianchetto ...Ab7.', 'Without the dark-squared bishop, we watch e4 with the ...Bb7 fianchetto.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 f3 h6 Bh4 d5': ['Atacamos c4 y abrimos líneas antes de que las blancas consoliden con e4.', 'We attack c4 and open lines before White consolidates with e4.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 a3': ['Variante Sämisch: las blancas fuerzan el cambio para quedarse con la pareja de alfiles.', 'Sämisch Variation: White forces the swap to keep the bishop pair.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5': ['Fijamos los peones doblados: c4 será nuestro blanco durante toda la partida.', 'We fix the doubled pawns: c4 will be our target for the whole game.'],
      'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O Ne2 b6 e4 Ne8': ['Una idea clásica: el caballo va a e8 para frenar f4-f5 y apoyar ...f5.', 'A classical idea: the knight goes to e8 to stop f4-f5 and support ...f5.'],
    },
    lines: [
      ln('rubinstein', L('Rubinstein (4.e3)', 'Rubinstein (4.e3)'), 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4', L('El sistema más sólido de las blancas. Ocupamos el centro con ...d5, golpeamos con ...c5 y cambiamos en c3 en el momento justo.', 'White\'s most solid system. We occupy the centre with ...d5, strike with ...c5 and take on c3 at the right moment.')),
      ln('classical', L('Clásica (4.Dc2)', 'Classical (4.Qc2)'), 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 f3 h6 Bh4 d5', L('Las blancas evitan los peones doblados; nosotros controlamos e4 con el fianchetto y abrimos el juego con ...d5.', 'White avoids doubled pawns; we control e4 with the fianchetto and open the game with ...d5.')),
      ln('samisch', L('Sämisch (4.a3)', 'Sämisch (4.a3)'), 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O Ne2 b6 e4 Ne8', L('Las blancas tienen la pareja de alfiles pero peones doblados. Bloqueamos y atacamos el peón de c4.', 'White has the bishop pair but doubled pawns. We blockade and attack the c4 pawn.')),
    ],
  },
  // ------------------------------------------------------------------ Queen's Indian / Bogo-Indian
  {
    id: 'queens-indian',
    side: 'black',
    name: L('India de Dama y Bogoindia', "Queen's Indian and Bogo-Indian"),
    eco: 'E11–E19',
    families: ["Queen's Indian Defense", 'Bogo-Indian Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Cuando las blancas evitan la Nimzoindia con 3.Cf3, las negras tienen dos defensas sólidas. En la India de Dama (3...b6) el alfil va a b7 o a6 para controlar e4. En la Bogoindia (3...Ab4+) el alfil da jaque para cambiar piezas y simplificar. Ambas son defensas tranquilas y muy fiables.',
        'When White avoids the Nimzo-Indian with 3.Nf3, Black has two solid defences. In the Queen\'s Indian (3...b6) the bishop goes to b7 or a6 to control e4. In the Bogo-Indian (3...Bb4+) the bishop checks to trade pieces and simplify. Both are quiet, very reliable defences.',
      ),
      goals: [
        L('Controlar e4 con el alfil de b7 y el caballo de f6.', 'Control e4 with the b7 bishop and the f6 knight.'),
        L('Atacar c4 con ...Aa6 para obligar a las blancas a defenderlo con piezas incómodas.', 'Attack c4 with ...Ba6 to force White to defend it with awkward pieces.'),
        L('Liberar el juego con ...c5 o ...d5 en el momento justo.', 'Free the game with ...c5 or ...d5 at the right time.'),
      ],
      strengths: [
        L('Muy sólidas: pocas debilidades y un plan claro.', 'Very solid: few weaknesses and a clear plan.'),
        L('El esquema encaja con la Nimzoindia: un repertorio completo contra 1.d4 2.c4.', 'The set-up fits with the Nimzo-Indian: a full repertoire against 1.d4 2.c4.'),
      ],
      weaknesses: [
        L('Menos ambiciosas que la India de Rey o la Benoni.', 'Less ambitious than the King\'s Indian or the Benoni.'),
        L('Las blancas pueden mantener una ligera ventaja de espacio sin riesgo.', 'White can keep a slight space edge at no risk.'),
      ],
      structure: L(
        'Peones negros en b6-e6 con el alfil en b7 o a6. El centro suele quedar flexible: ...d5 o ...d6 y ...c5 son las rupturas típicas.',
        'Black pawns on b6-e6 with the bishop on b7 or a6. The centre usually stays flexible: ...d5 or ...d6 and ...c5 are the typical breaks.',
      ),
    },
    notes: {
      'd4 Nf6 c4 e6 Nf3 b6': ['La India de Dama: el alfil irá a la gran diagonal para controlar e4.', 'The Queen\'s Indian: the bishop will go to the long diagonal to control e4.'],
      'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6': ['El alfil ataca c4: las blancas tienen que defenderlo de forma algo incómoda.', 'The bishop attacks c4: White has to defend it somewhat awkwardly.'],
      'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+': ['El jaque obliga al alfil a d2, donde estorba a las piezas blancas.', 'The check forces the bishop to d2, where it gets in the way of White\'s pieces.'],
      'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7': ['Tras Ad2 el alfil vuelve: ha cumplido su misión y no queremos cambiarlo.', 'After Bd2 the bishop returns: its job is done and we do not want to trade it.'],
      'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5': ['La estructura c6-d5 es muy sólida y el alfil de a6 presiona c4.', 'The c6-d5 structure is very solid and the a6 bishop presses c4.'],
      'd4 Nf6 c4 e6 Nf3 b6 a3': ['Variante Petrosian: las blancas impiden ...Ab4 y preparan Cc3 con d5 o e4.', 'Petrosian Variation: White prevents ...Bb4 and prepares Nc3 with d5 or e4.'],
      'd4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5': ['Ocupamos el centro y controlamos e4 con el peón.', 'We occupy the centre and control e4 with the pawn.'],
      'd4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5': ['El caballo recaptura para cambiar piezas y aliviar la posición.', 'The knight recaptures to trade pieces and ease the position.'],
      'd4 Nf6 c4 e6 Nf3 Bb4+': ['La Bogoindia: el jaque nos permite cambiar el alfil por el de las blancas o por un caballo.', 'The Bogo-Indian: the check lets us trade the bishop for White\'s bishop or a knight.'],
      'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7': ['La dama defiende el alfil sin cambiarlo: si las blancas cambian, nuestra dama queda activa.', 'The queen defends the bishop without trading: if White trades, our queen is active.'],
      'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6': ['Preparamos ...e5 para disputar el centro.', 'We prepare ...e5 to contest the centre.'],
    },
    lines: [
      ln('qid-ba6', L('India de Dama (4.g3 Aa6)', "Queen's Indian (4.g3 Ba6)"), 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5 Ne5 Nfd7 Nxd7 Nxd7 Nd2 O-O O-O', L('La línea principal moderna: atacamos c4 con el alfil y formamos un centro sólido con ...c6 y ...d5.', 'The modern main line: we attack c4 with the bishop and form a solid centre with ...c6 and ...d5.')),
      ln('petrosian', L('Variante Petrosian (4.a3)', 'Petrosian Variation (4.a3)'), 'd4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 e3 Be7 Bb5+ c6 Bd3', L('Contra a3 ocupamos el centro con ...d5 y recapturamos con el caballo para simplificar.', 'Against a3 we occupy the centre with ...d5 and recapture with the knight to simplify.')),
      ln('bogo', L('Bogoindia (3...Ab4+)', 'Bogo-Indian (3...Bb4+)'), 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6 Nc3 Bxc3 Bxc3 Ne4 Rc1 O-O Bg2 d6', L('Una alternativa más directa: el jaque y ...De7 llevan a una posición sencilla con planes claros (...e5).', 'A more direct alternative: the check and ...Qe7 lead to a simple position with clear plans (...e5).')),
    ],
  },
  // ------------------------------------------------------------------ Grünfeld
  {
    id: 'grunfeld',
    side: 'black',
    name: L('Defensa Grünfeld', 'Grünfeld Defence'),
    eco: 'D70–D99',
    families: ['Grünfeld Defense', 'Neo-Grünfeld Defense'],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'La Grünfeld (1.d4 Cf6 2.c4 g6 3.Cc3 d5) invita a las blancas a construir un gran centro con e4 para atacarlo después con el alfil de g7, ...c5 y ...Cc6. Es una defensa hipermoderna y muy dinámica: las negras ceden el centro a cambio de presión sobre d4. Es la favorita de Kaspárov y de muchos campeones.',
        'The Grünfeld (1.d4 Nf6 2.c4 g6 3.Nc3 d5) invites White to build a big centre with e4 and then attacks it with the g7 bishop, ...c5 and ...Nc6. It is a hypermodern, very dynamic defence: Black gives up the centre for pressure on d4. It was Kasparov\'s favourite and that of many champions.',
      ),
      goals: [
        L('Presionar d4 con el alfil de g7, ...c5, ...Cc6 y a veces ...Ag4.', 'Press d4 with the g7 bishop, ...c5, ...Nc6 and sometimes ...Bg4.'),
        L('Cambiar piezas para que el centro blanco sea un blanco y no una fuerza.', 'Trade pieces so White\'s centre becomes a target rather than a strength.'),
        L('Aprovechar la mayoría de peones del flanco de dama en el final.', 'Use the queenside pawn majority in the endgame.'),
      ],
      strengths: [
        L('Contrajuego activo y muy concreto.', 'Active, very concrete counterplay.'),
        L('Teoría sólida: es una de las defensas más fiables al máximo nivel.', 'Sound theory: one of the most reliable defences at the highest level.'),
      ],
      weaknesses: [
        L('Mucha teoría concreta, sobre todo en la variante del Cambio.', 'A lot of concrete theory, especially in the Exchange Variation.'),
        L('Si la presión sobre d4 no funciona, el centro blanco puede avanzar y aplastar.', 'If pressure on d4 fails, White\'s centre can advance and crush.'),
      ],
      structure: L(
        'Tras el Cambio, las blancas tienen peones en c3-d4-e4 y las negras presionan d4 desde g7, c5 y c6. Si las blancas avanzan d5, las negras tienen la casilla e5 y la gran diagonal.',
        'After the Exchange, White has pawns on c3-d4-e4 and Black presses d4 from g7, c5 and c6. If White pushes d5, Black gets the e5 square and the long diagonal.',
      ),
    },
    notes: {
      'd4 Nf6 c4 g6 Nc3 d5': ['La Grünfeld: retamos el centro de inmediato en lugar de preparar ...d6.', 'The Grünfeld: we challenge the centre at once instead of preparing ...d6.'],
      'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4': ['Variante del Cambio: las blancas construyen el gran centro con tiempo.', 'Exchange Variation: White builds the big centre with tempo.'],
      'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7': ['El alfil ya mira a d4 y a la torre de a1: la presión empieza.', 'The bishop already eyes d4 and the a1 rook: the pressure begins.'],
      'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5': ['El golpe principal contra d4.', 'The main strike against d4.'],
      'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be2 O-O O-O Nc6': ['Tercera pieza contra d4. Las blancas deben defenderlo con Ae3 o cerrar con d5.', 'A third piece against d4. White must defend it with Be3 or close with d5.'],
      'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3': ['Sistema Ruso: la dama presiona d5 y b7.', 'Russian System: the queen presses d5 and b7.'],
      'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4': ['Las blancas tienen el centro ideal; ahora lo atacaremos con las piezas.', 'White has the ideal centre; now we will attack it with our pieces.'],
      'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6': ['Variante Húngara: preparamos ...b5 para ganar tiempo contra la dama y ...c5.', 'Hungarian Variation: we prepare ...b5 to gain time against the queen, and ...c5.'],
      'd4 Nf6 c4 g6 Nc3 d5 Bf4': ['Las blancas presionan c7 y evitan el gran cambio en el centro.', 'White presses c7 and avoids the big central exchange.'],
      'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5': ['Contragolpe inmediato en el centro, con la ayuda del alfil de g7.', 'An immediate central counter-strike, helped by the g7 bishop.'],
      'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5': ['La dama clava el caballo de c3 y recuperará el peón de c5.', 'The queen pins the c3 knight and will regain the c5 pawn.'],
    },
    lines: [
      ln('exchange', L('Variante del Cambio', 'Exchange Variation'), 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be2 O-O O-O Nc6 Be3', L('La prueba más directa: las blancas tienen un gran centro y nosotros lo atacamos con el alfil, ...c5 y ...Cc6.', 'The most direct test: White has a big centre and we attack it with the bishop, ...c5 and ...Nc6.')),
      ln('russian', L('Sistema Ruso (5.Db3)', 'Russian System (5.Qb3)'), 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6', L('Cedemos el centro y preparamos ...b5 y ...c5 para minarlo.', 'We give up the centre and prepare ...b5 and ...c5 to undermine it.')),
      ln('bf4', L('Con 4.Af4', 'With 4.Bf4'), 'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Nf3 Qxc5', L('Contra Af4, el contragolpe ...c5 y ...Da5 nos da un juego activo.', 'Against Bf4, the ...c5 and ...Qa5 counter-strike gives us active play.')),
    ],
  },
  // ------------------------------------------------------------------ Dutch
  {
    id: 'dutch',
    side: 'black',
    name: L('Defensa Holandesa', 'Dutch Defence'),
    eco: 'A80–A99',
    families: ['Dutch Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Holandesa (1.d4 f5) controla la casilla e4 con un peón de flanco y prepara un ataque en el flanco de rey. Es una defensa combativa y desequilibrada: las negras juegan para ganar desde la primera jugada. Los esquemas principales son la Leningrado (con ...g6) y el Muro de Piedra (con ...e6, ...d5 y ...c6).',
        'The Dutch (1.d4 f5) controls e4 with a wing pawn and prepares a kingside attack. It is a fighting, unbalanced defence: Black plays to win from move one. The main set-ups are the Leningrad (with ...g6) and the Stonewall (with ...e6, ...d5 and ...c6).',
      ),
      goals: [
        L('Dominar e4 y atacar en el flanco de rey con ...De8-h5, ...g5 o ...f4.', 'Dominate e4 and attack on the kingside with ...Qe8-h5, ...g5 or ...f4.'),
        L('En la Leningrado, la ruptura ...e5 abre el alfil de g7.', 'In the Leningrad, the ...e5 break opens the g7 bishop.'),
        L('En el Muro de Piedra, el caballo en e4 es la pieza estrella.', 'In the Stonewall, the knight on e4 is the star piece.'),
      ],
      strengths: [
        L('Desequilibra la partida y saca a las blancas de la teoría habitual.', 'It unbalances the game and takes White out of the usual theory.'),
        L('Planes de ataque claros en el flanco de rey.', 'Clear attacking plans on the kingside.'),
      ],
      weaknesses: [
        L('...f5 debilita la diagonal e8-h5 y la casilla e6.', '...f5 weakens the e8-h5 diagonal and the e6 square.'),
        L('Los gambitos (Staunton con 2.e4) exigen saber defenderse.', 'Gambits (the Staunton with 2.e4) require knowing how to defend.'),
        L('En el Muro de Piedra, el alfil de c8 y la casilla e5 son debilidades.', 'In the Stonewall, the c8 bishop and the e5 square are weaknesses.'),
      ],
      structure: L(
        'Leningrado: peones f5-g6-d6 con el alfil en g7, parecido a una India de Rey. Muro de Piedra: peones c6-d5-e6-f5 con un caballo en e4 y la casilla e5 débil.',
        'Leningrad: pawns on f5-g6-d6 with the bishop on g7, like a King\'s Indian. Stonewall: pawns on c6-d5-e6-f5 with a knight on e4 and a weak e5 square.',
      ),
    },
    notes: {
      'd4 f5': ['La Holandesa: controlamos e4 con un peón y preparamos el ataque en el flanco de rey.', 'The Dutch: we control e4 with a pawn and prepare a kingside attack.'],
      'd4 f5 g3 Nf6 Bg2 g6': ['Leningrado: el alfil de g7 apoyará la ruptura ...e5.', 'Leningrad: the g7 bishop will support the ...e5 break.'],
      'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6': ['...d6 prepara ...e5, la ruptura que libera nuestro juego.', '...d6 prepares ...e5, the break that frees our game.'],
      'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8': ['La dama apoya ...e5 y puede ir a h5 para atacar.', 'The queen supports ...e5 and can go to h5 to attack.'],
      'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 a5': ['...a5 asegura la casilla c5 para el caballo (...Ca6-c5).', '...a5 secures c5 for the knight (...Na6-c5).'],
      'd4 f5 g3 Nf6 Bg2 e6': ['Esquema del Muro de Piedra: ...e6, ...d5 y ...c6.', 'Stonewall set-up: ...e6, ...d5 and ...c6.'],
      'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6': ['El alfil apunta a h2, el punto débil del enroque blanco.', 'The bishop aims at h2, the weak point of White\'s king.'],
      'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6': ['El Muro de Piedra completo: muy sólido; el caballo saltará a e4.', 'The complete Stonewall: very solid; the knight will jump to e4.'],
      'd4 f5 e4': ['Gambito Staunton: las blancas ofrecen un peón para abrir el juego.', 'Staunton Gambit: White offers a pawn to open the game.'],
      'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6': ['Desarrollo con presión sobre d4: el caballo no se esconde.', 'Development with pressure on d4: the knight does not hide.'],
      'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6 d5 Ne5 Qd4 Nf7': ['El caballo en f7 ataca el alfil de g5 y defiende h6 y d6.', 'The knight on f7 attacks the g5 bishop and defends h6 and d6.'],
    },
    lines: [
      ln('leningrad', L('Holandesa Leningrado', 'Leningrad Dutch'), 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 a5', L('Fianchetto, ...d6 y ...De8 para preparar ...e5: una India de Rey con el peón ya en f5.', 'Fianchetto, ...d6 and ...Qe8 to prepare ...e5: a King\'s Indian with the pawn already on f5.')),
      ln('stonewall', L('Muro de Piedra', 'Stonewall'), 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 b3 Qe7 Bb2 O-O', L('Una cadena de peones muy sólida y un plan claro: caballo a e4 y ataque en el flanco de rey.', 'A very solid pawn chain and a clear plan: knight to e4 and a kingside attack.')),
      ln('staunton', L('Contra el Gambito Staunton (2.e4)', 'Against the Staunton Gambit (2.e4)'), 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6 d5 Ne5 Qd4 Nf7 Bxf6 exf6 Nxe4 f5', L('Aceptamos el peón, desarrollamos con ...Cc6 y devolvemos el material con una posición activa.', 'We accept the pawn, develop with ...Nc6 and return the material with an active position.')),
    ],
  },
  // ------------------------------------------------------------------ Benoni
  {
    id: 'benoni',
    side: 'black',
    name: L('Defensa Benoni Moderna', 'Modern Benoni'),
    eco: 'A56–A79',
    families: ['Benoni Defense'],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'La Benoni Moderna (1.d4 Cf6 2.c4 c5 3.d5 e6) crea una estructura desequilibrada: las negras tienen una mayoría de peones en el flanco de dama y las blancas en el centro. Es una defensa muy agresiva, con el alfil de g7 sobre la gran diagonal y la ruptura ...b5 como idea principal.',
        'The Modern Benoni (1.d4 Nf6 2.c4 c5 3.d5 e6) creates an unbalanced structure: Black has a queenside pawn majority and White a central one. It is a very aggressive defence, with the g7 bishop on the long diagonal and the ...b5 break as the main idea.',
      ),
      goals: [
        L('Avanzar la mayoría del flanco de dama con ...a6 y ...b5.', 'Advance the queenside majority with ...a6 and ...b5.'),
        L('Usar el alfil de g7 y la columna e semiabierta (torre en e8).', 'Use the g7 bishop and the half-open e-file (rook on e8).'),
        L('Frenar el avance blanco e4-e5 con piezas.', 'Stop White\'s e4-e5 advance with pieces.'),
      ],
      strengths: [
        L('Juego muy dinámico y con opciones de ganar.', 'Very dynamic play with winning chances.'),
        L('Planes claros: ...b5 y presión en la gran diagonal.', 'Clear plans: ...b5 and pressure on the long diagonal.'),
      ],
      weaknesses: [
        L('El peón de d6 es retrasado y débil.', 'The d6 pawn is backward and weak.'),
        L('Las blancas tienen más espacio en el centro y pueden lanzar e5 o f4-f5.', 'White has more central space and can launch e5 or f4-f5.'),
      ],
      structure: L(
        'Peones blancos en d5-e4 y negros en c5-d6: las blancas tienen una mayoría central y las negras una en el flanco de dama. Las casillas clave son e5 (para las negras) y c4 (para las blancas).',
        'White pawns on d5-e4 and Black on c5-d6: White has a central majority and Black a queenside one. The key squares are e5 (for Black) and c4 (for White).',
      ),
    },
    notes: {
      'd4 Nf6 c4 c5': ['Atacamos d4 de inmediato: las blancas suelen avanzar d5 y ganar espacio.', 'We attack d4 immediately: White usually pushes d5 and gains space.'],
      'd4 Nf6 c4 c5 d5 e6': ['La Benoni Moderna: atacamos el peón de d5 para abrir la columna e.', 'The Modern Benoni: we attack the d5 pawn to open the e-file.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6': ['La estructura Benoni: mayoría negra en el flanco de dama contra mayoría blanca en el centro.', 'The Benoni structure: Black\'s queenside majority against White\'s central majority.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6': ['El fianchetto es esencial: el alfil de g7 será la pieza más importante.', 'The fianchetto is essential: the g7 bishop will be the most important piece.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8': ['La torre presiona e4 por la columna abierta y frena el avance e5.', 'The rook presses e4 along the open file and holds back e5.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8 Nd2 Na6': ['El caballo va a c7 o b4 para apoyar ...b5.', 'The knight heads for c7 or b4 to support ...b5.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3': ['Variante del fianchetto: las blancas protegen su rey y presionan la gran diagonal.', 'Fianchetto Variation: White protects the king and presses the long diagonal.'],
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 Bg7 Bg2 O-O O-O a6': ['Preparamos ...b5 con ...a6 y ...Cbd7 o ...Tb8.', 'We prepare ...b5 with ...a6 and ...Nbd7 or ...Rb8.'],
    },
    lines: [
      ln('classical', L('Clásica (6.e4 y Ae2)', 'Classical (6.e4 and Be2)'), 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8 Nd2 Na6', L('La línea principal: fianchetto, presión sobre e4 con la torre y el caballo hacia c7 para preparar ...b5.', 'The main line: fianchetto, pressure on e4 with the rook and the knight heading to c7 to prepare ...b5.')),
      ln('fianchetto', L('Variante del fianchetto', 'Fianchetto Variation'), 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 Bg7 Bg2 O-O O-O a6 a4 Nbd7', L('Contra el fianchetto blanco el juego es más lento: preparamos ...b5 y ...Te8.', 'Against White\'s fianchetto the game is slower: we prepare ...b5 and ...Re8.')),
    ],
  },
  // ------------------------------------------------------------------ Benko
  {
    id: 'benko',
    side: 'black',
    name: L('Gambito Benko', 'Benko Gambit'),
    eco: 'A57–A59',
    families: ['Benko Gambit'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Gambito Benko (1.d4 Cf6 2.c4 c5 3.d5 b5) sacrifica un peón del flanco de dama para abrir las columnas a y b. A cambio, las negras tienen una presión duradera que suele aumentar en el final. Es uno de los pocos gambitos completamente sólidos.',
        'The Benko Gambit (1.d4 Nf6 2.c4 c5 3.d5 b5) sacrifices a queenside pawn to open the a- and b-files. In return Black gets lasting pressure that often grows in the endgame. It is one of the few fully sound gambits.',
      ),
      goals: [
        L('Presionar a2 y b2 con las torres en las columnas a y b.', 'Press a2 and b2 with the rooks on the a- and b-files.'),
        L('Usar el alfil de g7 sobre la gran diagonal hasta b2.', 'Use the g7 bishop on the long diagonal down to b2.'),
        L('Cambiar piezas: la presión no desaparece en el final.', 'Trade pieces: the pressure does not vanish in the endgame.'),
      ],
      strengths: [
        L('Plan sencillo y muy claro: siempre se juega igual.', 'A simple, very clear plan: it is always played the same way.'),
        L('La compensación es estructural, no depende de un ataque al rey.', 'The compensation is structural, it does not depend on a king attack.'),
      ],
      weaknesses: [
        L('Se juega un peón menos: si la presión no funciona, el final es peor.', 'You are a pawn down: if the pressure fails, the endgame is worse.'),
        L('Las blancas pueden rechazar el gambito (por ejemplo con Cf3 o b6).', 'White can decline the gambit (for example with Nf3 or b6).'),
      ],
      structure: L(
        'Las columnas a y b abiertas para las torres negras, el alfil de g7 en la gran diagonal y el peón blanco extra en el flanco de dama, que las negras bloquean.',
        'Open a- and b-files for Black\'s rooks, the g7 bishop on the long diagonal and White\'s extra queenside pawn, which Black blockades.',
      ),
    },
    notes: {
      'd4 Nf6 c4 c5 d5 b5': ['El Gambito Benko: ofrecemos un peón para abrir las columnas del flanco de dama.', 'The Benko Gambit: we offer a pawn to open the queenside files.'],
      'd4 Nf6 c4 c5 d5 b5 cxb5 a6': ['Otro peón: si las blancas toman, nuestras torres tendrán dos columnas abiertas.', 'Another pawn: if White takes, our rooks will have two open files.'],
      'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6': ['El alfil recaptura y apunta a f1: impide el enroque normal de las blancas.', 'The bishop recaptures and aims at f1: it prevents White\'s normal castling.'],
      'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1': ['Cambiamos alfiles: el rey blanco tendrá que enrocar a mano.', 'We trade bishops: the White king will have to castle by hand.'],
      'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6': ['El fianchetto completa el plan: el alfil de g7 presionará la gran diagonal hasta a1.', 'The fianchetto completes the plan: the g7 bishop will press the long diagonal to a1.'],
      'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7 Kg2 O-O Nf3 Nbd7': ['El caballo irá a b6 o e5, y las torres a a8 y b8: presión máxima en el flanco de dama.', 'The knight will go to b6 or e5, and the rooks to a8 and b8: maximum queenside pressure.'],
      'd4 Nf6 c4 c5 d5 b5 Nf3': ['Las blancas rechazan el gambito y se desarrollan.', 'White declines the gambit and develops.'],
      'd4 Nf6 c4 c5 d5 b5 Nf3 g6 cxb5 a6 b6': ['Las blancas devuelven el peón para no abrir las columnas.', 'White returns the pawn to keep the files closed.'],
    },
    lines: [
      ln('accepted', L('Benko aceptado (línea principal)', 'Benko Accepted (main line)'), 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7 Kg2 O-O Nf3 Nbd7', L('El esquema típico: cambio de alfiles en f1, fianchetto y las torres a las columnas a y b.', 'The typical set-up: bishop trade on f1, fianchetto and the rooks to the a- and b-files.')),
      ln('declined', L('Benko rehusado (4.Cf3)', 'Benko Declined (4.Nf3)'), 'd4 Nf6 c4 c5 d5 b5 Nf3 g6 cxb5 a6 b6 d6 Nc3 Bg7 e4 O-O', L('Si las blancas devuelven el peón, nos desarrollamos con fianchetto y atacaremos el peón de b6.', 'If White returns the pawn, we develop with a fianchetto and attack the b6 pawn.')),
    ],
  },
  // ------------------------------------------------------------------ Pirc / Modern
  {
    id: 'pirc',
    side: 'black',
    name: L('Defensa Pirc y Moderna', 'Pirc and Modern Defence'),
    eco: 'B06–B09',
    families: ['Pirc Defense', 'Modern Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Pirc (1.e4 d6 2.d4 Cf6 3.Cc3 g6) y la Moderna (1.e4 g6) son defensas hipermodernas contra 1.e4: las negras dejan que las blancas ocupen el centro con e4 y d4 y luego lo atacan con el alfil de g7 y las rupturas ...e5 o ...c5. Son flexibles y llevan a posiciones poco teóricas.',
        'The Pirc (1.e4 d6 2.d4 Nf6 3.Nc3 g6) and the Modern (1.e4 g6) are hypermodern defences against 1.e4: Black lets White occupy the centre with e4 and d4 and then attacks it with the g7 bishop and the ...e5 or ...c5 breaks. They are flexible and lead to less theoretical positions.',
      ),
      goals: [
        L('Fianchetar el alfil de rey para presionar d4.', 'Fianchetto the king\'s bishop to press d4.'),
        L('Romper con ...e5 o ...c5 cuando el centro blanco esté poco apoyado.', 'Break with ...e5 or ...c5 when White\'s centre is poorly supported.'),
        L('Contrajugar en el flanco de dama con ...a6 y ...b5 (Moderna).', 'Counter on the queenside with ...a6 and ...b5 (Modern).'),
      ],
      strengths: [
        L('Muy flexible: evita la teoría de las defensas principales.', 'Very flexible: avoids the theory of the main defences.'),
        L('Posiciones complejas donde se puede jugar para ganar.', 'Complex positions where you can play to win.'),
      ],
      weaknesses: [
        L('Las blancas consiguen mucho espacio y pueden atacar con f4, Ae3-Dd2 y h4.', 'White gets a lot of space and can attack with f4, Be3-Qd2 and h4.'),
        L('Si las rupturas llegan tarde, la posición negra queda apretada.', 'If the breaks come too late, Black\'s position gets cramped.'),
      ],
      structure: L(
        'Las blancas con e4-d4 (a veces f4) contra d6-g6 y el alfil en g7. Tras ...e5 y d5, la posición se parece a una India de Rey; tras ...c5, a una Siciliana Dragón.',
        'White with e4-d4 (sometimes f4) against d6-g6 and the bishop on g7. After ...e5 and d5 it resembles a King\'s Indian; after ...c5, a Dragon Sicilian.',
      ),
    },
    notes: {
      'e4 d6': ['La Pirc empieza con ...d6: controla e5 y prepara ...Cf6.', 'The Pirc starts with ...d6: it controls e5 and prepares ...Nf6.'],
      'e4 d6 d4 Nf6': ['El caballo ataca e4 y obliga a las blancas a defenderlo.', 'The knight attacks e4 and forces White to defend it.'],
      'e4 d6 d4 Nf6 Nc3 g6': ['El fianchetto: el alfil de g7 atacará el centro blanco desde lejos.', 'The fianchetto: the g7 bishop will attack White\'s centre from afar.'],
      'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6': ['Variante Clásica: ...c6 prepara ...b5 o ...e5 con apoyo.', 'Classical Variation: ...c6 prepares ...b5 or a supported ...e5.'],
      'e4 d6 d4 Nf6 Nc3 g6 f4': ['Ataque Austriaco: las blancas levantan un centro enorme para atacar con e5.', 'Austrian Attack: White builds a huge centre to attack with e5.'],
      'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5': ['El contragolpe más directo: atacamos d4 antes de que avance e5.', 'The most direct counter-strike: we hit d4 before e5 arrives.'],
      'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5': ['La dama recupera el peón de c5 y presiona e4 a través del caballo de c3.', 'The queen regains the c5 pawn and presses e4 through the c3 knight.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3': ['Ataque 150: Ae3, Dd2 y h4 para cambiar el alfil de g7 y atacar.', '150 Attack: Be3, Qd2 and h4 to trade the g7 bishop and attack.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5': ['Contrajuego en el flanco de dama antes de enrocar: no le damos un blanco claro.', 'Queenside counterplay before castling: we give no clear target.'],
      'e4 g6': ['La Moderna: fianchetto inmediato, sin comprometer el caballo de g8.', 'The Modern: an immediate fianchetto, without committing the g8 knight.'],
      'e4 g6 d4 Bg7 Nc3 d6 Be3 a6': ['...a6 y ...b5: el contraataque típico de la Moderna en el flanco de dama.', '...a6 and ...b5: the typical Modern counter-attack on the queenside.'],
    },
    lines: [
      ln('classical', L('Pirc clásica (4.Cf3)', 'Classical Pirc (4.Nf3)'), 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4 Nbd7', L('Contra el desarrollo tranquilo, enrocamos y preparamos ...e5 con ...c6 y ...Cbd7.', 'Against quiet development, we castle and prepare ...e5 with ...c6 and ...Nbd7.')),
      ln('austrian', L('Ataque Austriaco (4.f4)', 'Austrian Attack (4.f4)'), 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 O-O Be3 Qa5', L('Contra el gran centro, golpeamos con ...c5 antes de que las blancas avancen e5.', 'Against the big centre we strike with ...c5 before White pushes e5.')),
      ln('150', L('Ataque 150 (4.Ae3)', '150 Attack (4.Be3)'), 'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 f3 Nbd7 h4 h5', L('Contra el plan de ataque Ae3-Dd2-h4, retrasamos el enroque y contraatacamos con ...b5.', 'Against the Be3-Qd2-h4 attacking plan, we delay castling and counter with ...b5.')),
      ln('modern', L('Defensa Moderna (1...g6)', 'Modern Defence (1...g6)'), 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 f4 b5 Nf3 Bb7 Bd3 c5', L('El fianchetto primero y el contraataque ...a6, ...b5 y ...c5 en el flanco de dama.', 'The fianchetto first and the ...a6, ...b5 and ...c5 queenside counter-attack.')),
    ],
  },
  // ------------------------------------------------------------------ Alekhine
  {
    id: 'alekhine',
    side: 'black',
    name: L('Defensa Alekhine', 'Alekhine Defence'),
    eco: 'B02–B05',
    families: ['Alekhine Defense'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Alekhine (1.e4 Cf6) provoca a las blancas: el caballo ataca e4 e invita a perseguirlo con e5, c4, d4 y hasta f4. Las negras ceden tiempo y espacio a cambio de un centro blanco sobreextendido, que luego atacan con ...d6, ...Cc6 y ...Ag4. Es una defensa provocadora y poco común.',
        'The Alekhine (1.e4 Nf6) provokes White: the knight attacks e4 and invites it to be chased with e5, c4, d4 and even f4. Black gives up time and space in return for an overextended White centre, which is then attacked with ...d6, ...Nc6 and ...Bg4. It is a provocative, uncommon defence.',
      ),
      goals: [
        L('Atacar el peón de e5 con ...d6 para debilitar el centro blanco.', 'Attack the e5 pawn with ...d6 to weaken White\'s centre.'),
        L('Presionar d4 con ...Cc6, ...Ag4 (cambiando el defensor de f3) y ...e6.', 'Press d4 with ...Nc6, ...Bg4 (trading the f3 defender) and ...e6.'),
        L('Cambiar en el momento justo para que los peones blancos avanzados queden débiles.', 'Trade at the right moment so White\'s advanced pawns become weak.'),
      ],
      strengths: [
        L('Saca a las blancas de su preparación desde la primera jugada.', 'It takes White out of their preparation on move one.'),
        L('Los peones blancos avanzados pueden volverse débiles con facilidad.', 'White\'s advanced pawns can easily become weak.'),
      ],
      weaknesses: [
        L('Las negras pierden tiempo con el caballo y tienen menos espacio.', 'Black loses time with the knight and has less space.'),
        L('Si las blancas mantienen el centro sin debilidades, quedan claramente mejor.', 'If White holds the centre without weaknesses, they are clearly better.'),
      ],
      structure: L(
        'Las blancas con peones en c4-d4-e5 (y a veces f4) y las negras con un caballo en b6 y peones en d6-e6. El centro blanco es grande pero difícil de mantener.',
        'White with pawns on c4-d4-e5 (sometimes f4) and Black with a knight on b6 and pawns on d6-e6. White\'s centre is big but hard to maintain.',
      ),
    },
    notes: {
      'e4 Nf6': ['La Alekhine: atacamos e4 e invitamos a las blancas a avanzar sus peones.', 'The Alekhine: we attack e4 and invite White to advance their pawns.'],
      'e4 Nf6 e5 Nd5': ['El caballo se coloca en el centro; las blancas seguirán persiguiéndolo.', 'The knight settles in the centre; White will keep chasing it.'],
      'e4 Nf6 e5 Nd5 d4 d6': ['Atacamos el peón de e5 inmediatamente: es la idea central de la defensa.', 'We attack the e5 pawn immediately: the central idea of the defence.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4': ['Variante Moderna: el alfil clava el caballo que defiende e5 y d4.', 'Modern Variation: the bishop pins the knight that defends e5 and d4.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6': ['Desarrollo sólido: ...e6 refuerza d5 y abre el alfil de f8.', 'Solid development: ...e6 supports d5 and opens the f8 bishop.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6': ['El caballo se retira a b6, desde donde presiona c4 y d5.', 'The knight retreats to b6, where it presses c4 and d5.'],
      'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6': ['Variante del Cambio: las blancas renuncian al peón de e5 para evitar que sea atacado.', 'Exchange Variation: White gives up the e5 pawn so it cannot be attacked.'],
      'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6': ['Recapturamos hacia el centro: los peones de d6 y e7 controlan casillas clave.', 'We recapture towards the centre: the d6 and e7 pawns control key squares.'],
      'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4': ['Ataque de los Cuatro Peones: el centro más ambicioso posible.', 'Four Pawns Attack: the most ambitious centre possible.'],
      'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6': ['Presionamos d4 y e5: el gran centro empieza a necesitar defensa.', 'We press d4 and e5: the big centre starts to need defending.'],
      'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5': ['El alfil sale antes de ...e6 y controla e4 y d3.', 'The bishop comes out before ...e6 and controls e4 and d3.'],
    },
    lines: [
      ln('modern', L('Variante Moderna (4.Cf3)', 'Modern Variation (4.Nf3)'), 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 Nc3 O-O Be3 d5', L('La línea más jugada: clavamos el caballo de f3 y presionamos el centro hasta poder cerrar con ...d5.', 'The most popular line: we pin the f3 knight and press the centre until we can close it with ...d5.')),
      ln('exchange', L('Variante del Cambio (5.exd6)', 'Exchange Variation (5.exd6)'), 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Be3 Bg7 Rc1 O-O b3', L('Las blancas cambian en d6; nosotros fianchetamos y presionamos d4 con el alfil de g7.', 'White exchanges on d6; we fianchetto and press d4 with the g7 bishop.')),
      ln('four-pawns', L('Cuatro Peones (5.f4)', 'Four Pawns (5.f4)'), 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6 Nf3 Be7', L('Contra el centro más ambicioso, presionamos d4 y e5 con todas las piezas.', 'Against the most ambitious centre we press d4 and e5 with every piece.')),
    ],
  },
  // ------------------------------------------------------------------ Petrov
  {
    id: 'petrov',
    side: 'black',
    name: L('Defensa Petrov', "Petrov's Defence"),
    eco: 'C42–C43',
    families: ["Petrov's Defense"],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'La Petrov (1.e4 e5 2.Cf3 Cf6) responde al ataque contra e5 con un contraataque contra e4. Es una de las defensas más sólidas que existen y lleva a posiciones simétricas y equilibradas. Es muy usada al máximo nivel para asegurar las tablas con negras, pero esconde algunas trampas.',
        'The Petrov (1.e4 e5 2.Nf3 Nf6) answers the attack on e5 with a counter-attack on e4. It is one of the most solid defences there is and leads to symmetrical, balanced positions. It is widely used at the top level to secure a draw with Black, but it hides a few traps.',
      ),
      goals: [
        L('Recuperar el peón de e4 tras ...d6 y llegar a una posición simétrica sin debilidades.', 'Regain the e4 pawn after ...d6 and reach a symmetrical position without weaknesses.'),
        L('Mantener el caballo en e4 mientras sea útil y cambiarlo cuando convenga.', 'Keep the knight on e4 while useful and trade it when convenient.'),
        L('Desarrollarse rápido y evitar las líneas de ataque de la Española o la Italiana.', 'Develop quickly and avoid the attacking lines of the Ruy Lopez or the Italian.'),
      ],
      strengths: [
        L('Extremadamente sólida.', 'Extremely solid.'),
        L('Evita la Española, la Italiana y la Escocesa.', 'Avoids the Ruy Lopez, the Italian and the Scotch.'),
      ],
      weaknesses: [
        L('Pocas opciones de ganar si las blancas juegan con calma.', 'Few winning chances if White plays calmly.'),
        L('Hay trampas tempranas: copiar al rival (3...Cxe4?) pierde material.', 'There are early traps: copying White (3...Nxe4?) loses material.'),
      ],
      structure: L(
        'Estructuras simétricas: peones en d4 y d5 o en d3 y d6 con las columnas centrales semiabiertas. La partida se decide por la actividad de las piezas.',
        'Symmetrical structures: pawns on d4 and d5 or on d3 and d6 with half-open central files. The game is decided by piece activity.',
      ),
    },
    notes: {
      'e4 e5 Nf3 Nf6': ['La Petrov: en vez de defender e5, contraatacamos e4.', 'The Petrov: instead of defending e5, we counter-attack e4.'],
      'e4 e5 Nf3 Nf6 Nxe5': ['Las blancas toman primero. Ahora no podemos copiar: hay que echar al caballo.', 'White takes first. Now we cannot copy: we must kick the knight.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6': ['¡Lo más importante! Expulsamos el caballo antes de tomar en e4.', 'The most important move! We kick the knight before taking on e4.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4': ['Ahora sí recuperamos el peón: material igualado.', 'Now we regain the pawn: material is level.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5': ['El peón sostiene el caballo de e4, que queda muy activo en el centro.', 'The pawn supports the e4 knight, which is very active in the centre.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4': ['El caballo ataca el alfil de d3, el que más presiona nuestro caballo de e4.', 'The knight attacks the d3 bishop, the piece pressing our e4 knight the most.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nxe4': ['¡Error! Copiar al rival parece lógico, pero cae en una trampa.', 'A mistake! Copying the opponent looks logical, but falls into a trap.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2': ['La dama ataca el caballo de e4 en la columna e, apuntando al rey.', 'The queen attacks the e4 knight on the e-file, aiming at the king.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6': ['El caballo se retira... pero deja la columna e abierta.', 'The knight retreats... but leaves the e-file open.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+': ['¡Jaque descubierto! La dama de e2 da jaque y el caballo ataca la dama negra: se gana la dama.', 'Discovered check! The e2 queen gives check and the knight attacks the Black queen: the queen is lost.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3': ['Las blancas cambian caballos y preparan el enroque largo: un plan agresivo.', 'White trades knights and prepares to castle long: an aggressive plan.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7': ['Desarrollo tranquilo: las blancas tienen peones doblados pero piezas activas.', 'Quiet development: White has doubled pawns but active pieces.'],
    },
    lines: [
      ln('classical', L('Clásica (3.Cxe5 d6)', 'Classical (3.Nxe5 d6)'), 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4 Be2 O-O', L('La línea principal: primero ...d6, después ...Cxe4, y un caballo fuerte en el centro.', 'The main line: first ...d6, then ...Nxe4, and a strong knight in the centre.')),
      ln('nc3', L('Con 5.Cc3', 'With 5.Nc3'), 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 Nc6 Qd2 Be6 O-O-O Qd7', L('Las blancas buscan un ataque con enroque largo; nos desarrollamos con calma y enrocamos también largo o corto.', 'White aims for an attack with long castling; we develop calmly and castle too.')),
      ln('copycat', L('Trampa: copiar con 3...Cxe4?', 'Trap: copying with 3...Nxe4?'), 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+', L('Juegas con blancas: castiga el error típico de la Petrov. Si las negras copian, el jaque descubierto gana la dama.', 'You play White: punish the typical Petrov mistake. If Black copies, the discovered check wins the queen.'), { trap: true, side: 'white' }),
    ],
  },
  // ------------------------------------------------------------------ Queen's Gambit Accepted
  {
    id: 'qga',
    side: 'black',
    name: L('Gambito de Dama Aceptado', "Queen's Gambit Accepted"),
    eco: 'D20–D29',
    families: [],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'En el Gambito de Dama Aceptado (1.d4 d5 2.c4 dxc4) las negras toman el peón, no para quedárselo, sino para desarrollarse con libertad mientras las blancas lo recuperan. Después atacan el centro con ...c5 y ...e6. Es una defensa clásica, activa y con planes claros.',
        'In the Queen\'s Gambit Accepted (1.d4 d5 2.c4 dxc4) Black takes the pawn, not to keep it, but to develop freely while White regains it. Then Black attacks the centre with ...c5 and ...e6. It is a classical, active defence with clear plans.',
      ),
      goals: [
        L('Atacar el centro con ...c5 tras ...Cf6 y ...e6.', 'Attack the centre with ...c5 after ...Nf6 and ...e6.'),
        L('Desarrollar el alfil de c8 a g4 o b7 (tras ...a6 y ...b5).', 'Develop the c8 bishop to g4 or b7 (after ...a6 and ...b5).'),
        L('Jugar contra el peón aislado de d4 si aparece.', 'Play against the isolated d4 pawn if it appears.'),
      ],
      strengths: [
        L('Desarrollo libre: ninguna pieza negra queda encerrada.', 'Free development: no Black piece is shut in.'),
        L('Planes simples y fáciles de aprender.', 'Simple, easy-to-learn plans.'),
      ],
      weaknesses: [
        L('Cede el centro: con 3.e4 las blancas ocupan d4 y e4.', 'It gives up the centre: with 3.e4 White occupies d4 and e4.'),
        L('Intentar mantener el peón de c4 suele salir mal.', 'Trying to keep the c4 pawn usually goes badly.'),
      ],
      structure: L(
        'Lo más habitual es el peón aislado blanco en d4 (tras ...c5 y ...cxd4): las negras lo bloquean en d5 y cambian piezas. Contra 3.e4, las negras golpean el centro con ...e5 o ...c5.',
        'Most common is White\'s isolated d4 pawn (after ...c5 and ...cxd4): Black blockades it on d5 and trades pieces. Against 3.e4, Black strikes the centre with ...e5 or ...c5.',
      ),
    },
    notes: {
      'd4 d5 c4 dxc4': ['Tomamos el peón para desarrollarnos con libertad mientras las blancas lo recuperan.', 'We take the pawn to develop freely while White regains it.'],
      'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6': ['Desarrollo clásico: ...e6 abre el alfil de f8 y prepara ...c5.', 'Classical development: ...e6 opens the f8 bishop and prepares ...c5.'],
      'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5': ['El golpe al centro: es la idea clave de la defensa.', 'The blow to the centre: the key idea of the defence.'],
      'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6': ['...a6 prepara ...b5 y ...Ab7, ganando espacio con tiempo.', '...a6 prepares ...b5 and ...Bb7, gaining space with tempo.'],
      'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Qxd1 Rxd1 Bxc5': ['Cambio de damas y posición simétrica: un final cómodo para las negras.', 'Queens off and a symmetrical position: a comfortable endgame for Black.'],
      'd4 d5 c4 dxc4 e4': ['Las blancas ocupan el centro de inmediato.', 'White occupies the centre at once.'],
      'd4 d5 c4 dxc4 e4 e5': ['Golpeamos el centro antes de que se consolide.', 'We strike the centre before it consolidates.'],
      'd4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6': ['Defendemos el peón de d4 con desarrollo: las blancas tienen actividad, nosotros un peón central.', 'We defend the d4 pawn with development: White has activity, we have a central pawn.'],
      'd4 d5 c4 dxc4 e3': ['Las blancas recuperan el peón con el alfil.', 'White regains the pawn with the bishop.'],
      'd4 d5 c4 dxc4 e3 e5': ['Golpe central inmediato aprovechando que el alfil de f1 aún no ha salido.', 'An immediate central strike, using the fact that the f1 bishop has not moved yet.'],
    },
    lines: [
      ln('classical', L('Clásica (3.Cf3 Cf6 4.e3)', 'Classical (3.Nf3 Nf6 4.e3)'), 'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Qxd1 Rxd1 Bxc5', L('El plan modelo: desarrollo, ...c5 y ...a6. Si las blancas cambian en c5, llegamos a un final equilibrado.', 'The model plan: development, ...c5 and ...a6. If White takes on c5, we reach a balanced endgame.')),
      ln('e4', L('Contra 3.e4', 'Against 3.e4'), 'd4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6', L('Contra el centro inmediato, contragolpe ...e5 y desarrollo rápido.', 'Against the immediate centre, the ...e5 counter-strike and quick development.')),
      ln('e3', L('Contra 3.e3', 'Against 3.e3'), 'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Be7 O-O O-O', L('Contra 3.e3, ...e5 de inmediato deja a las blancas con un peón aislado en d4.', 'Against 3.e3, an immediate ...e5 leaves White with an isolated d4 pawn.')),
    ],
  },
];

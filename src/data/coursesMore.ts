// More hand-written opening courses: theory, variations and why each key move is played.
// Original text by DeepChess. Moves are plain SAN strings; their explanations live in `notes`,
// keyed by the moves from the start. Validate with: node scripts/check-courses.mjs
import { L, ln, type CourseData } from './courses.ts';
import { MORE_COURSES_BLACK } from './coursesMoreBlack.ts';
import { EXTRA_WHITE } from './coursesExtraWhite.ts';
import { EXTRA_BLACK } from './coursesExtraBlack.ts';
import { VS_BLACK, VS_WHITE } from './coursesVs.ts';

const WHITE: CourseData[] = [
  // ------------------------------------------------------------------ English Opening
  {
    id: 'english',
    side: 'white',
    name: L('Apertura Inglesa', 'English Opening'),
    eco: 'A10–A39',
    families: ['English Opening'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Inglesa (1.c4) controla la casilla d5 desde el lateral, sin comprometer todavía los peones centrales. Es una apertura flexible y posicional: muchas veces las blancas juegan una Siciliana con un tiempo de más (con los colores invertidos) o transponen a aperturas de peón de dama.',
        'The English (1.c4) controls d5 from the side without committing the central pawns yet. It is a flexible, positional opening: White often plays a Sicilian with an extra tempo (colours reversed) or transposes into queen\'s pawn openings.',
      ),
      goals: [
        L('Dominar la casilla d5 con c4, Cc3 y el alfil fianchetado en g2.', 'Dominate d5 with c4, Nc3 and the fianchettoed g2 bishop.'),
        L('Presionar el flanco de dama con la gran diagonal, Tb1 y el avance b4-b5.', 'Press on the queenside with the long diagonal, Rb1 and the b4-b5 advance.'),
        L('Elegir el momento de jugar d4 o mantener el centro flexible con d3.', 'Choose when to play d4 or keep the centre flexible with d3.'),
      ],
      strengths: [
        L('Muy flexible: se adapta al estilo del rival y evita su preparación.', 'Very flexible: it adapts to the opponent and sidesteps their preparation.'),
        L('Posiciones estratégicas donde se gana por comprensión más que por memoria.', 'Strategic positions won by understanding more than memory.'),
        L('Contra 1...e5 es una Siciliana invertida con un tiempo de más.', 'Against 1...e5 it is a reversed Sicilian with an extra tempo.'),
      ],
      weaknesses: [
        L('Menos ambiciosa en el centro que 1.e4 o 1.d4: las negras pueden ocuparlo.', 'Less ambitious in the centre than 1.e4 or 1.d4: Black can occupy it.'),
        L('Muchas transposiciones posibles: hay que conocer varias estructuras.', 'Many possible transpositions: several structures must be known.'),
      ],
      avoids: [L('Evita las grandes teorías de la Siciliana, la Francesa o la India de Rey contra 1.d4.', 'Avoids the big theory of the Sicilian, French or the King\'s Indian against 1.d4.')],
      structure: L(
        'El alfil de g2, el peón de c4 y el caballo de c3 apuntan a d5. Contra ...e5 las blancas juegan d3 y a veces e4 o f4; contra la simétrica, la lucha está en el flanco de dama con b4.',
        'The g2 bishop, c4 pawn and c3 knight all aim at d5. Against ...e5 White plays d3 and sometimes e4 or f4; in the Symmetrical, the fight is on the queenside with b4.',
      ),
    },
    notes: {
      c4: ['La Inglesa: controla d5 desde el lateral y deja abiertas muchas opciones para el centro.', 'The English: controls d5 from the side and keeps many options open for the centre.'],
      'c4 e5': ['La respuesta más directa: las negras ocupan el centro. Es una Siciliana con colores invertidos.', 'The most direct answer: Black occupies the centre. It is a Sicilian with reversed colours.'],
      'c4 e5 Nc3': ['El caballo refuerza el control de d5 y vigila e4.', 'The knight strengthens control of d5 and watches e4.'],
      'c4 e5 Nc3 Nf6 g3': ['Preparamos el fianchetto: el alfil de g2 será la pieza clave sobre d5 y la gran diagonal.', 'We prepare the fianchetto: the g2 bishop will be the key piece on d5 and the long diagonal.'],
      'c4 e5 Nc3 Nf6 g3 d5': ['Las negras juegan una Siciliana Dragón invertida y ganan espacio en el centro.', 'Black plays a reversed Dragon Sicilian and gains space in the centre.'],
      'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2': ['El alfil presiona el caballo de d5 a lo largo de la gran diagonal.', 'The bishop pressures the d5 knight along the long diagonal.'],
      'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6': ['El caballo se retira lejos del alfil y vigila d5 y c4.', 'The knight retreats away from the bishop and watches d5 and c4.'],
      'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3': ['d3 sostiene el centro y prepara Ae3, Tc1 y la expansión con a4 o b4.', 'd3 supports the centre and prepares Be3, Rc1 and expansion with a4 or b4.'],
      'c4 c5': ['La Inglesa simétrica: las negras copian y evitan cualquier ventaja de espacio.', 'The Symmetrical English: Black copies and avoids any space edge.'],
      'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': ['Ambos alfiles en la gran diagonal: la lucha será por d5 y el flanco de dama.', 'Both bishops on the long diagonal: the fight will be over d5 and the queenside.'],
      'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 O-O Nge7': ['El caballo va a e7 para no tapar el alfil de g7 y apoyar ...d5.', 'The knight goes to e7 so it does not block the g7 bishop and supports ...d5.'],
      'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 O-O Nge7 d3': ['Preparamos Ad2, Tb1 y a3-b4 para abrir el flanco de dama, donde nuestro alfil de g2 es más fuerte.', 'We prepare Bd2, Rb1 and a3-b4 to open the queenside, where our g2 bishop is strongest.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6': ['Cuatro Caballos de la Inglesa: desarrollo natural por ambos lados.', 'Four Knights English: natural development on both sides.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4': ['El alfil clava el caballo de c3 y amenaza cambiarlo para doblar nuestros peones.', 'The bishop pins the c3 knight and threatens to trade it to double our pawns.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4': ['Las negras ganan espacio y expulsan el caballo de f3.', 'Black gains space and kicks the f3 knight.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4 Ng5': ['El caballo ataca e4, que ya es un peón avanzado y difícil de sostener.', 'The knight attacks e4, an advanced pawn that is hard to support.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4 Ng5 Bxc3 bxc3': ['Peones doblados, pero la columna b se abre y la pareja de alfiles compensa con creces.', 'Doubled pawns, but the b-file opens and the bishop pair more than compensates.'],
      'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4 Ng5 Bxc3 bxc3 Re8': ['La torre defiende e4. Las blancas seguirán con f3 o d3 para abrir el centro y activar los alfiles.', 'The rook defends e4. White will follow with f3 or d3 to open the centre and activate the bishops.'],
    },
    lines: [
      ln('reversed-sicilian', L('Contra 1...e5 (Siciliana invertida)', 'Against 1...e5 (Reversed Sicilian)'), 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O', L('Contra 1...e5 jugamos una Siciliana Dragón con un tiempo de más. El alfil de g2 y el control de d5 son la base de todo.', 'Against 1...e5 we play a Dragon Sicilian with an extra tempo. The g2 bishop and control of d5 are the base of everything.')),
      ln('symmetrical', L('Inglesa simétrica (1...c5)', 'Symmetrical English (1...c5)'), 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 O-O Nge7 d3 O-O', L('Contra la simétrica, desarrollo idéntico y lucha por el flanco de dama con b4.', 'Against the Symmetrical, identical development and a fight for the queenside with b4.')),
      ln('four-knights', L('Cuatro Caballos (1...Cf6 2.Cc3 e5)', 'Four Knights (1...Nf6 2.Nc3 e5)'), 'c4 Nf6 Nc3 e5 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4 Ng5 Bxc3 bxc3 Re8', L('Una línea muy jugada en la élite: cedemos la estructura a cambio de la pareja de alfiles y el ataque al peón de e4.', 'A line popular at the top: we give up structure for the bishop pair and pressure on the e4 pawn.')),
    ],
  },
  // ------------------------------------------------------------------ Catalan
  {
    id: 'catalan',
    side: 'white',
    name: L('Apertura Catalana', 'Catalan Opening'),
    eco: 'E00–E09',
    families: ['Catalan Opening'],
    level: 3,
    ideas: [],
    theory: {
      summary: L(
        'La Catalana combina el Gambito de Dama (d4 y c4) con el fianchetto del alfil de rey en g2. Ese alfil presiona la gran diagonal hasta b7 y el flanco de dama negro. Es una apertura posicional muy apreciada por los campeones (Kramnik, Carlsen): la presión es lenta pero duradera.',
        'The Catalan combines the Queen\'s Gambit (d4 and c4) with the king\'s bishop fianchettoed on g2. That bishop presses down the long diagonal to b7 and Black\'s queenside. It is a positional opening prized by world champions (Kramnik, Carlsen): the pressure is slow but lasting.',
      ),
      goals: [
        L('Usar el alfil de g2 contra el flanco de dama (b7, c6, a8).', 'Use the g2 bishop against the queenside (b7, c6, a8).'),
        L('Si las negras toman en c4, recuperar el peón con Dc2 o Da4 sin prisa.', 'If Black takes on c4, regain the pawn with Qc2 or Qa4 without hurry.'),
        L('Jugar e4 cuando sea posible para dominar el centro.', 'Play e4 whenever possible to dominate the centre.'),
      ],
      strengths: [
        L('Presión duradera con muy poco riesgo.', 'Lasting pressure with very little risk.'),
        L('El rey blanco está muy seguro detrás del fianchetto.', 'The White king is very safe behind the fianchetto.'),
        L('Los finales suelen favorecer a las blancas gracias al alfil de g2.', 'Endgames tend to favour White thanks to the g2 bishop.'),
      ],
      weaknesses: [
        L('Hay que estar dispuesto a sacrificar temporalmente el peón de c4.', 'You must be willing to give up the c4 pawn temporarily.'),
        L('Las negras pueden igualar con una defensa precisa y paciente.', 'Black can equalise with precise, patient defence.'),
      ],
      structure: L(
        'Peones blancos en c4-d4 y fianchetto g3-g2; las negras con e6-d5 (estructura del Gambito de Dama Rehusado). La lucha está en la gran diagonal y en la casilla c6, y la ruptura blanca típica es e4.',
        'White pawns on c4-d4 and a g3-g2 fianchetto; Black with e6-d5 (the Queen\'s Gambit Declined structure). The fight is on the long diagonal and the c6 square, and White\'s typical break is e4.',
      ),
    },
    notes: {
      'd4 Nf6 c4 e6 g3': ['La Catalana: en lugar de Cc3 preparamos el fianchetto. El alfil irá a g2 a presionar el flanco de dama negro.', 'The Catalan: instead of Nc3 we prepare the fianchetto. The bishop will go to g2 to pressure Black\'s queenside.'],
      'd4 Nf6 c4 e6 g3 d5': ['Las negras se plantan en el centro con la estructura del Gambito de Dama.', 'Black plants itself in the centre with the Queen\'s Gambit structure.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2': ['El alfil ya apunta a d5, b7 y a8: es la pieza más importante de la Catalana.', 'The bishop already aims at d5, b7 and a8: it is the most important piece of the Catalan.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4': ['Catalana abierta: las negras toman el peón y abren la diagonal de nuestro alfil a cambio.', 'Open Catalan: Black grabs the pawn and opens our bishop\'s diagonal in return.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2': ['La dama recuperará el peón de c4. No hay prisa: primero el rey a salvo.', 'The queen will regain the c4 pawn. No hurry: first the king is safe.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6': ['Las negras quieren defender el peón con ...b5.', 'Black wants to defend the pawn with ...b5.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6 Qxc4 b5': ['El peón de b5 gana tiempo y espacio, pero debilita c5 y c6.', 'The b5 pawn gains time and space, but weakens c5 and c6.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2': ['Seguiremos con Aa5 o Tc1 y Ce5: presión sobre c6 y c7, las casillas débiles.', 'We will follow with Ba5 or Rc1 and Ne5: pressure on c6 and c7, the weak squares.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 Be7': ['Catalana cerrada: las negras mantienen el peón de d5 y se desarrollan con solidez.', 'Closed Catalan: Black keeps the d5 pawn and develops solidly.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2': ['El caballo va a d2 para apoyar e4 sin bloquear el alfil de c1.', 'The knight goes to d2 to support e4 without blocking the c1 bishop.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 e4': ['¡La ruptura central! Con e4 las blancas ganan espacio y abren el juego para sus piezas mejor colocadas.', 'The central break! With e4 White gains space and opens the game for their better-placed pieces.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+': ['Un jaque para cambiar el alfil de casillas negras y simplificar.', 'A check to swap the dark-squared bishop and simplify.'],
      'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Be7': ['Tras Ad2 nuestro alfil queda algo peor colocado: por eso las negras vuelven a e7.', 'After Bd2 our bishop is slightly worse placed: that is why Black goes back to e7.'],
    },
    lines: [
      ln('open', L('Catalana abierta (4...dxc4)', 'Open Catalan (4...dxc4)'), 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2', L('Las negras toman el peón; lo recuperamos con calma con la dama y presionamos el flanco de dama debilitado por ...b5.', 'Black takes the pawn; we calmly regain it with the queen and press the queenside weakened by ...b5.')),
      ln('closed', L('Catalana cerrada (4...Ae7)', 'Closed Catalan (4...Be7)'), 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 e4', L('Si las negras mantienen d5, preparamos y jugamos la ruptura e4 para ganar el centro.', 'If Black holds d5, we prepare and play the e4 break to win the centre.')),
      ln('bb4', L('Con 4...Ab4+', 'With 4...Bb4+'), 'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Be7 Nf3 O-O O-O', L('El jaque intermedio busca simplificar; nos desarrollamos y enrocamos con la estructura intacta.', 'The intermediate check aims to simplify; we develop and castle with our structure intact.')),
    ],
  },
  // ------------------------------------------------------------------ King's Gambit
  {
    id: 'kings-gambit',
    side: 'white',
    name: L('Gambito de Rey', "King's Gambit"),
    eco: 'C30–C39',
    families: ["King's Gambit"],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Gambito de Rey (1.e4 e5 2.f4) es la apertura romántica por excelencia: las blancas ofrecen el peón de f4 para desviar el peón de e5, abrir la columna f y hacerse con el centro con d4. Es arriesgada, pero muy peligrosa si las negras no conocen las ideas.',
        'The King\'s Gambit (1.e4 e5 2.f4) is the romantic opening par excellence: White offers the f4 pawn to deflect the e5 pawn, open the f-file and take the centre with d4. It is risky, but very dangerous if Black does not know the ideas.',
      ),
      goals: [
        L('Ganar el centro con d4 y desarrollarse rápido.', 'Take the centre with d4 and develop quickly.'),
        L('Atacar f7 con el alfil de c4 y la torre en la columna f abierta tras el enroque.', 'Attack f7 with the c4 bishop and the rook on the open f-file after castling.'),
        L('Recuperar el peón de f4 cuando convenga (Axf4) o mantener la iniciativa.', 'Regain the f4 pawn when convenient (Bxf4) or keep the initiative.'),
      ],
      strengths: [
        L('Muy peligrosa en partidas rápidas: las negras deben jugar con precisión.', 'Very dangerous in fast games: Black must play precisely.'),
        L('Juego abierto y de ataque desde la segunda jugada.', 'Open, attacking play from move two.'),
      ],
      weaknesses: [
        L('Debilita al rey blanco: la diagonal e1-h4 queda abierta (...Dh4+).', 'It weakens the White king: the e1-h4 diagonal is open (...Qh4+).'),
        L('Con buena defensa, las negras igualan o quedan mejor.', 'With good defence Black equalises or gets the better game.'),
      ],
      structure: L(
        'Tras ...exf4 las blancas tienen el centro e4-d4 y la columna f semiabierta; las negras intentan mantener el peón de f4 con ...g5 o devolverlo con ...d5 para desarrollarse.',
        'After ...exf4 White has the e4-d4 centre and a half-open f-file; Black tries to keep the f4 pawn with ...g5 or to return it with ...d5 to develop.',
      ),
    },
    notes: {
      'e4 e5 f4': ['El Gambito de Rey: ofrecemos el peón para desviar el de e5 y jugar d4 con el centro libre.', 'The King\'s Gambit: we offer the pawn to deflect e5 and play d4 with a free centre.'],
      'e4 e5 f4 exf4': ['Gambito aceptado: las negras ganan un peón y dejan el centro a las blancas.', 'Gambit accepted: Black wins a pawn and leaves the centre to White.'],
      'e4 e5 f4 exf4 Nf3': ['El caballo impide el jaque ...Dh4+ y prepara d4.', 'The knight prevents the ...Qh4+ check and prepares d4.'],
      'e4 e5 f4 exf4 Nf3 g5': ['Las negras defienden el peón de f4 con otro peón: el gambito clásico.', 'Black defends the f4 pawn with another pawn: the classical gambit.'],
      'e4 e5 f4 exf4 Nf3 g5 h4': ['Golpeamos la cadena de peones antes de que se consolide.', 'We hit the pawn chain before it consolidates.'],
      'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5': ['Gambito Kieseritzky: el caballo se instala en e5 y presiona f7 y g4.', 'Kieseritzky Gambit: the knight settles on e5 and presses f7 and g4.'],
      'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nd3': ['El caballo se retira atacando f4: pronto recuperaremos el peón con Axf4.', 'The knight retreats attacking f4: soon we will regain the pawn with Bxf4.'],
      'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nd3 Nxe4 Bxf4': ['Material igualado y desarrollo rápido para las blancas: posición dinámica y equilibrada.', 'Material is level and White develops quickly: a dynamic, balanced position.'],
      'e4 e5 f4 exf4 Nf3 d5': ['La defensa moderna: las negras devuelven el peón para desarrollarse rápido.', 'The modern defence: Black returns the pawn to develop quickly.'],
      'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+': ['El jaque interfiere en el desarrollo negro y gana tiempo.', 'The check disrupts Black\'s development and gains time.'],
      'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 bxc6 Bc4': ['El alfil vuelve a la diagonal de f7, la debilidad negra de siempre.', 'The bishop returns to the f7 diagonal, Black\'s usual weakness.'],
      'e4 e5 f4 Bc5': ['Gambito rehusado clásico: el alfil impide el enroque blanco apuntando a g1.', 'Classical Declined: the bishop prevents White\'s castling by aiming at g1.'],
      'e4 e5 f4 Bc5 Nf3 d6 Nc3 Nf6 Bc4': ['Desarrollo normal: preparamos d3 y quizás f5 o fxe5 en el momento adecuado.', 'Normal development: we prepare d3 and maybe f5 or fxe5 at the right moment.'],
      'e4 e5 f4 Bc5 Nf3 d6 Nc3 Nf6 Bc4 Nc6 d3 Bg4 h3 Bxf3 Qxf3 exf4 Bxf4': ['La columna f se abre y tenemos la pareja de alfiles: la iniciativa es blanca.', 'The f-file opens and we have the bishop pair: the initiative is White\'s.'],
    },
    lines: [
      ln('kieseritzky', L('Aceptado: Gambito Kieseritzky (3...g5 4.h4)', 'Accepted: Kieseritzky Gambit (3...g5 4.h4)'), 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nd3 Nxe4 Bxf4', L('Si las negras defienden el peón con ...g5, rompemos la cadena con h4 y saltamos a e5.', 'If Black defends the pawn with ...g5, we break the chain with h4 and jump to e5.')),
      ln('modern', L('Aceptado: defensa moderna (3...d5)', 'Accepted: Modern Defence (3...d5)'), 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 bxc6 Bc4 Nd5', L('La defensa más sensata: las negras devuelven el peón. Ganamos tiempo con Ab5+ y apuntamos a f7.', 'The most sensible defence: Black returns the pawn. We gain time with Bb5+ and aim at f7.')),
      ln('declined', L('Rehusado clásico (2...Ac5)', 'Classical Declined (2...Bc5)'), 'e4 e5 f4 Bc5 Nf3 d6 Nc3 Nf6 Bc4 Nc6 d3 Bg4 h3 Bxf3 Qxf3 exf4 Bxf4', L('Si las negras rehúsan, nos desarrollamos y abrimos la columna f cuando el rey esté preparado.', 'If Black declines, we develop and open the f-file once the king is ready.')),
    ],
  },
  // ------------------------------------------------------------------ Vienna
  {
    id: 'vienna',
    side: 'white',
    name: L('Partida Vienesa', 'Vienna Game'),
    eco: 'C25–C29',
    families: ['Vienna Game', 'Vienna Gambit'],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'La Vienesa (1.e4 e5 2.Cc3) desarrolla el caballo de dama antes que el de rey para dejar libre el peón de f y jugar f4 con más fuerza que en el Gambito de Rey. Es una apertura con mucho veneno, sencilla de aprender y que evita la defensa Petrov.',
        'The Vienna (1.e4 e5 2.Nc3) develops the queen\'s knight before the king\'s knight to keep the f-pawn free and play f4 with more force than in the King\'s Gambit. It has plenty of venom, is easy to learn and avoids the Petrov.',
      ),
      goals: [
        L('Jugar f4 para abrir la columna f y atacar el flanco de rey.', 'Play f4 to open the f-file and attack on the kingside.'),
        L('Con g3 y Ag2, una partida posicional con presión en d5.', 'With g3 and Bg2, a positional game with pressure on d5.'),
        L('Apuntar el alfil de c4 a f7 como en la Italiana.', 'Aim the c4 bishop at f7 as in the Italian.'),
      ],
      strengths: [
        L('Flexible: se puede elegir entre un juego agresivo (f4) o tranquilo (g3).', 'Flexible: you can choose between aggressive (f4) or quiet (g3) play.'),
        L('Evita la Petrov y muchas líneas teóricas de 2.Cf3.', 'Avoids the Petrov and much 2.Nf3 theory.'),
      ],
      weaknesses: [
        L('Las negras pueden contraatacar en el centro con ...d5 a tiempo.', 'Black can counter-attack in the centre with a timely ...d5.'),
        L('El caballo en c3 bloquea el peón de c, así que c3 y d4 son más difíciles.', 'The c3 knight blocks the c-pawn, so c3 and d4 are harder.'),
      ],
      structure: L(
        'Tras f4 y fxe5 las blancas suelen tener un peón en e5 que gana espacio y una columna f semiabierta para la torre.',
        'After f4 and fxe5 White usually has a pawn on e5 that gains space and a half-open f-file for the rook.',
      ),
    },
    notes: {
      'e4 e5 Nc3': ['La Vienesa: el caballo controla d5 y deja libre el peón de f para un futuro f4.', 'The Vienna: the knight controls d5 and keeps the f-pawn free for a future f4.'],
      'e4 e5 Nc3 Nf6 f4': ['Gambito Vienés: atacamos e5 y abrimos la columna f.', 'Vienna Gambit: we attack e5 and open the f-file.'],
      'e4 e5 Nc3 Nf6 f4 d5': ['El mejor contragolpe: las negras abren el centro antes de que nos desarrollemos.', 'The best counter-strike: Black opens the centre before we develop.'],
      'e4 e5 Nc3 Nf6 f4 d5 fxe5': ['Ganamos espacio en e5 y expulsaremos el caballo de f6.', 'We gain space on e5 and will kick the f6 knight.'],
      'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4': ['El caballo se instala en el centro. Nuestro plan: Cf3, d4 y Ad3 para expulsarlo.', 'The knight settles in the centre. Our plan: Nf3, d4 and Bd3 to kick it out.'],
      'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3': ['Atacamos el caballo de e4 y apuntamos al enroque negro: e5 nos da espacio para el ataque.', 'We attack the e4 knight and aim at Black\'s king: e5 gives us space for the attack.'],
      'e4 e5 Nc3 Nf6 Bc4': ['El alfil apunta a f7: una Italiana con el caballo en c3.', 'The bishop aims at f7: an Italian with the knight on c3.'],
      'e4 e5 Nc3 Nf6 Bc4 Bc5 d3 d6 f4': ['f4 llega en el mejor momento, con las piezas ya desarrolladas.', 'f4 comes at the best moment, with the pieces already developed.'],
      'e4 e5 Nc3 Nc6 g3': ['La Vienesa con fianchetto: un juego posicional con el alfil de g2 sobre d5.', 'The Vienna with a fianchetto: positional play with the g2 bishop on d5.'],
      'e4 e5 Nc3 Nc6 g3 Bc5 Bg2 d6 Nge2': ['El caballo va a e2 para dejar libre el peón de f y apoyar d4 o f4.', 'The knight goes to e2 to keep the f-pawn free and support d4 or f4.'],
    },
    lines: [
      ln('gambit', L('Gambito Vienés (2...Cf6 3.f4)', 'Vienna Gambit (2...Nf6 3.f4)'), 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3', L('La línea más agresiva: f4 y un peón en e5 que da espacio para atacar el enroque.', 'The most aggressive line: f4 and an e5 pawn that gives space to attack the king.')),
      ln('bc4', L('Con 3.Ac4', 'With 3.Bc4'), 'e4 e5 Nc3 Nf6 Bc4 Bc5 d3 d6 f4 Nc6 Nf3 Bg4', L('Primero el alfil a c4 y después f4, con todas las piezas preparadas.', 'First the bishop to c4 and then f4, with every piece ready.')),
      ln('fianchetto', L('Con fianchetto (2...Cc6 3.g3)', 'With a fianchetto (2...Nc6 3.g3)'), 'e4 e5 Nc3 Nc6 g3 Bc5 Bg2 d6 Nge2 Nf6 O-O O-O d3', L('Una versión tranquila: fianchetto, Cge2 y el avance f4 cuando estemos listos.', 'A quiet version: fianchetto, Nge2 and the f4 push when ready.')),
    ],
  },
  // ------------------------------------------------------------------ Réti
  {
    id: 'reti',
    side: 'white',
    name: L('Apertura Réti', 'Réti Opening'),
    eco: 'A04–A09',
    families: ['Réti Opening', 'Zukertort Opening'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Réti (1.Cf3 y 2.c4) es la apertura hipermoderna clásica: las blancas no ocupan el centro con peones, sino que lo controlan a distancia con el caballo, el peón de c4 y el alfil fianchetado. Desafían el peón de d5 desde el lateral y esperan a ver qué hacen las negras.',
        'The Réti (1.Nf3 and 2.c4) is the classical hypermodern opening: White does not occupy the centre with pawns but controls it from afar with the knight, the c4 pawn and a fianchettoed bishop. It challenges d5 from the side and waits to see what Black does.',
      ),
      goals: [
        L('Presionar d5 con c4 y el alfil de g2.', 'Press d5 with c4 and the g2 bishop.'),
        L('Elegir la estructura según la respuesta negra: d4, d3 o b3 con doble fianchetto.', 'Choose the structure depending on Black\'s reply: d4, d3 or b3 with a double fianchetto.'),
        L('Si las negras avanzan ...d4, atacarlo con e3 o b4.', 'If Black pushes ...d4, attack it with e3 or b4.'),
      ],
      strengths: [
        L('Muy flexible y con muchas transposiciones.', 'Very flexible with many transpositions.'),
        L('Las negras no pueden construir un centro estable sin hacer concesiones.', 'Black cannot build a stable centre without concessions.'),
      ],
      weaknesses: [
        L('Pasiva si no se reacciona bien cuando las negras ocupan el centro.', 'Passive if you do not react well when Black occupies the centre.'),
        L('Hay que conocer muchas estructuras distintas.', 'You need to know many different structures.'),
      ],
      structure: L(
        'Alfil en g2 (a veces también en b2), peón en c4 y el centro abierto a las decisiones negras. La lucha se centra en d5 y e4.',
        'Bishop on g2 (sometimes also on b2), a pawn on c4 and a centre left to Black\'s decisions. The fight centres on d5 and e4.',
      ),
    },
    notes: {
      Nf3: ['Desarrollo flexible: controla e5 y d4 sin comprometer los peones.', 'Flexible development: controls e5 and d4 without committing the pawns.'],
      'Nf3 d5 c4': ['El golpe de la Réti: atacamos d5 desde el lateral.', 'The Réti blow: we attack d5 from the side.'],
      'Nf3 d5 c4 d4': ['Las negras ganan espacio, pero el peón de d4 será un blanco.', 'Black gains space, but the d4 pawn will become a target.'],
      'Nf3 d5 c4 d4 e3': ['Atacamos el peón avanzado inmediatamente.', 'We attack the advanced pawn immediately.'],
      'Nf3 d5 c4 d4 e3 Nc6 exd4 Nxd4 Nxd4 Qxd4 Nc3': ['Desarrollo con tiempo: la dama negra en el centro será atacada (d3, Ae3, Cb5).', 'Development with tempo: the Black queen in the centre will be attacked (d3, Be3, Nb5).'],
      'Nf3 d5 c4 e6 g3': ['Contra ...e6 hacemos el fianchetto: el alfil presionará d5.', 'Against ...e6 we fianchetto: the bishop will press on d5.'],
      'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3': ['Doble fianchetto: el alfil de b2 controlará e5 y la gran diagonal.', 'Double fianchetto: the b2 bishop will control e5 and the long diagonal.'],
      'Nf3 d5 c4 dxc4': ['Las negras toman el peón: lo recuperamos con e3 y Axc4.', 'Black takes the pawn: we regain it with e3 and Bxc4.'],
      'Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6 O-O c5 d4': ['Llegamos a un Gambito de Dama Aceptado con una posición cómoda.', 'We reach a Queen\'s Gambit Accepted with a comfortable position.'],
      'Nf3 Nf6 g3': ['Contra ...Cf6, fianchetto y un esquema tipo India de Rey invertida.', 'Against ...Nf6, fianchetto and a reversed King\'s Indian set-up.'],
      'Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d3 d6 e4': ['Ocupamos el centro ahora que el rey está a salvo.', 'We occupy the centre now that the king is safe.'],
    },
    lines: [
      ln('advance', L('Contra 2...d4', 'Against 2...d4'), 'Nf3 d5 c4 d4 e3 Nc6 exd4 Nxd4 Nxd4 Qxd4 Nc3', L('Si las negras avanzan, cambiamos el peón y nos desarrollamos atacando la dama.', 'If Black advances, we exchange the pawn and develop by attacking the queen.')),
      ln('double-fianchetto', L('Doble fianchetto (2...e6)', 'Double fianchetto (2...e6)'), 'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6 e3', L('Los dos alfiles apuntan al centro desde lejos: la idea más pura de la Réti.', 'Both bishops aim at the centre from afar: the purest Réti idea.')),
      ln('accepted', L('Contra 2...dxc4', 'Against 2...dxc4'), 'Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6 O-O c5 d4', L('Recuperamos el peón con naturalidad y llegamos a un Gambito de Dama Aceptado.', 'We regain the pawn naturally and reach a Queen\'s Gambit Accepted.')),
      ln('kia-setup', L('Contra 1...Cf6 (esquema indio)', 'Against 1...Nf6 (Indian set-up)'), 'Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d3 d6 e4 e5 Nc3 Nc6', L('Contra un esquema indio, fianchetto, enroque y e4: una India de Rey con un tiempo de más.', 'Against an Indian set-up, fianchetto, castle and e4: a King\'s Indian with an extra tempo.')),
    ],
  },
  // ------------------------------------------------------------------ King's Indian Attack
  {
    id: 'kia',
    side: 'white',
    name: L('Ataque Indio de Rey', "King's Indian Attack"),
    eco: 'A07–A08',
    families: ["King's Indian Attack"],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'El Ataque Indio de Rey es un sistema: Cf3, g3, Ag2, enroque, d3, Cbd2 y e4. Es la India de Rey con colores invertidos y un tiempo de más. Funciona contra casi todo (Francesa, Siciliana, Caro-Kann) y lleva a un ataque típico en el flanco de rey con e5, Cf1, h4 y Ah3.',
        'The King\'s Indian Attack is a system: Nf3, g3, Bg2, castle, d3, Nbd2 and e4. It is the King\'s Indian with reversed colours and an extra tempo. It works against almost everything (French, Sicilian, Caro-Kann) and leads to a typical kingside attack with e5, Nf1, h4 and Bh3.',
      ),
      goals: [
        L('Avanzar e5 para ganar espacio y expulsar el caballo de f6.', 'Push e5 to gain space and kick the f6 knight.'),
        L('Maniobrar Cd2-f1-h2-g4 y lanzar h4-h5 contra el enroque.', 'Manoeuvre Nd2-f1-h2-g4 and throw h4-h5 at the king.'),
        L('Mantener el centro cerrado mientras se ataca en el flanco de rey.', 'Keep the centre closed while attacking on the kingside.'),
      ],
      strengths: [
        L('El mismo esquema contra casi todas las defensas: muy poca teoría.', 'The same set-up against almost every defence: very little theory.'),
        L('Planes de ataque claros y fáciles de recordar.', 'Clear, easy-to-remember attacking plans.'),
      ],
      weaknesses: [
        L('Las negras consiguen el centro y un buen juego en el flanco de dama.', 'Black gets the centre and good queenside play.'),
        L('Si el ataque llega tarde, las negras rompen en el flanco de dama primero.', 'If the attack comes too late, Black breaks through on the queenside first.'),
      ],
      structure: L(
        'Peones blancos en d3-e4 (y luego e5), alfil en g2 y caballo en d2. Las negras suelen avanzar en el flanco de dama con ...b5-b4 mientras las blancas atacan al rey.',
        'White pawns on d3-e4 (later e5), bishop on g2 and knight on d2. Black usually advances on the queenside with ...b5-b4 while White attacks the king.',
      ),
    },
    notes: {
      'e4 e6 d3': ['Contra la Francesa, en lugar de d4 jugamos d3: el esquema del Ataque Indio de Rey.', 'Against the French, instead of d4 we play d3: the King\'s Indian Attack set-up.'],
      'e4 e6 d3 d5 Nd2': ['El caballo sostiene e4 sin bloquear el peón de c.', 'The knight supports e4 without blocking the c-pawn.'],
      'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3': ['Fianchetto: el rey estará muy seguro y el alfil apoya e4.', 'Fianchetto: the king will be very safe and the bishop supports e4.'],
      'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1': ['La torre refuerza e4 y prepara el avance e5.', 'The rook reinforces e4 and prepares the e5 push.'],
      'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5': ['¡El avance clave! Ganamos espacio y el caballo de f6 pierde su mejor casilla.', 'The key push! We gain space and the f6 knight loses its best square.'],
      'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7 Nf1': ['La maniobra típica: el caballo va a h2 o e3 y g4 para atacar el enroque.', 'The typical manoeuvre: the knight heads to h2 or e3 and g4 to attack the king.'],
      'e4 c5 Nf3 e6 d3': ['Contra la Siciliana, el mismo plan: d3, g3 y Cbd2.', 'Against the Sicilian, the same plan: d3, g3 and Nbd2.'],
      'Nf3 d5 g3': ['Empezamos por el fianchetto: el esquema se mantiene sea cual sea la respuesta.', 'We start with the fianchetto: the set-up stays the same whatever the reply.'],
      'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4': ['Con e4 chocamos en el centro: llegamos a una India de Rey con un tiempo de más.', 'With e4 we clash in the centre: a King\'s Indian with an extra tempo.'],
    },
    lines: [
      ln('vs-french', L('Contra la Francesa', 'Against the French'), 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7 Nf1', L('El modelo del sistema: e5 para ganar espacio y la maniobra Cf1 hacia el flanco de rey.', 'The model of the system: e5 to gain space and the Nf1 manoeuvre towards the kingside.')),
      ln('vs-sicilian', L('Contra la Siciliana (2...e6)', 'Against the Sicilian (2...e6)'), 'e4 c5 Nf3 e6 d3 Nc6 g3 d5 Nbd2 Nf6 Bg2 Be7 O-O O-O Re1', L('El mismo esquema evita toda la teoría de la Siciliana abierta.', 'The same set-up avoids all the Open Sicilian theory.')),
      ln('vs-d5', L('Con 1.Cf3 contra ...d5', 'With 1.Nf3 against ...d5'), 'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4', L('Empezando con 1.Cf3 llegamos al mismo esquema y rompemos con e4.', 'Starting with 1.Nf3 we reach the same set-up and break with e4.')),
    ],
  },
  // ------------------------------------------------------------------ Trompowsky
  {
    id: 'trompowsky',
    side: 'white',
    name: L('Ataque Trompowsky', 'Trompowsky Attack'),
    eco: 'A45',
    families: ['Trompowsky Attack'],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'El Trompowsky (1.d4 Cf6 2.Ag5) ataca de inmediato el caballo que defiende el centro. Las blancas amenazan Axf6 para doblar los peones negros. Es un arma sorpresa muy práctica: saca a las negras de sus sistemas favoritos (India de Rey, Nimzoindia, Grünfeld) desde la segunda jugada.',
        'The Trompowsky (1.d4 Nf6 2.Bg5) immediately attacks the knight that guards the centre. White threatens Bxf6 to double Black\'s pawns. It is a very practical surprise weapon: it takes Black out of their favourite systems (King\'s Indian, Nimzo, Grünfeld) on move two.',
      ),
      goals: [
        L('Cambiar en f6 si las negras dejan que su estructura se dañe.', 'Take on f6 if Black allows their structure to be damaged.'),
        L('Contra ...Ce4, perseguir el caballo con Af4 y f3.', 'Against ...Ne4, chase the knight with Bf4 and f3.'),
        L('Ocupar el centro con e4 apoyado por el caballo de c3.', 'Occupy the centre with e4 supported by the c3 knight.'),
      ],
      strengths: [
        L('Evita la preparación negra contra 1.d4 2.c4.', 'Avoids Black\'s preparation against 1.d4 2.c4.'),
        L('Teoría manejable y posiciones originales.', 'Manageable theory and original positions.'),
      ],
      weaknesses: [
        L('Ceder el alfil de casillas negras da la pareja de alfiles a las negras.', 'Giving up the dark-squared bishop hands Black the bishop pair.'),
        L('El punto b2 queda débil tras salir el alfil (...c5 y ...Db6).', 'b2 becomes weak after the bishop leaves (...c5 and ...Qb6).'),
      ],
      structure: L(
        'Si las blancas cambian en f6, las negras tienen peones doblados pero la pareja de alfiles. Contra ...Ce4, el juego gira en torno a la casilla e4 y al peón de d4.',
        'If White takes on f6, Black has doubled pawns but the bishop pair. Against ...Ne4, the game revolves around the e4 square and the d4 pawn.',
      ),
    },
    notes: {
      'd4 Nf6 Bg5': ['El Trompowsky: atacamos el caballo que controla e4 y amenazamos doblar los peones negros.', 'The Trompowsky: we attack the knight that controls e4 and threaten to double Black\'s pawns.'],
      'd4 Nf6 Bg5 Ne4': ['La respuesta más activa: el caballo ataca nuestro alfil y se instala en el centro.', 'The most active reply: the knight attacks our bishop and settles in the centre.'],
      'd4 Nf6 Bg5 Ne4 Bf4': ['El alfil se retira a una buena diagonal; pronto f3 expulsará al caballo.', 'The bishop retreats to a good diagonal; soon f3 will kick the knight.'],
      'd4 Nf6 Bg5 Ne4 Bf4 c5 f3': ['Expulsamos el caballo y preparamos e4.', 'We kick the knight and prepare e4.'],
      'd4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+': ['El jaque aprovecha que el alfil ya no defiende la diagonal a5-e1.', 'The check exploits that the bishop no longer guards the a5-e1 diagonal.'],
      'd4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 Nd2 cxd4 Nb3': ['El caballo gana tiempo atacando la dama: recuperaremos el peón con Dxd4.', 'The knight gains time attacking the queen: we will regain the pawn with Qxd4.'],
      'd4 Nf6 Bg5 e6': ['Las negras aceptan el cambio en f6 a cambio de la pareja de alfiles.', 'Black accepts the swap on f6 in return for the bishop pair.'],
      'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6': ['Cedemos el alfil, pero ganamos el centro con e4 y desarrollo rápido.', 'We give up the bishop, but take the centre with e4 and develop quickly.'],
      'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3 d6 Qd2': ['Preparamos el enroque largo y un ataque con f4 y e5.', 'We prepare castling long and an attack with f4 and e5.'],
      'd4 Nf6 Bg5 d5 Bxf6': ['Contra ...d5 cambiamos en f6 para dejar a las negras con peones doblados.', 'Against ...d5 we take on f6 to leave Black with doubled pawns.'],
      'd4 Nf6 Bg5 d5 Bxf6 exf6 e3 c6 c4': ['Atacamos el centro negro con c4: los peones de f6-f7 son lentos para defenderlo.', 'We attack Black\'s centre with c4: the f6-f7 pawns are slow to defend it.'],
    },
    lines: [
      ln('ne4', L('Contra 2...Ce4', 'Against 2...Ne4'), 'd4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 Nd2 cxd4 Nb3 Qb6 Qxd4', L('Perseguimos el caballo con Af4 y f3, y contra ...Da5+ nos defendemos ganando tiempo con Cb3.', 'We chase the knight with Bf4 and f3, and against ...Qa5+ we defend while gaining time with Nb3.')),
      ln('e6', L('Contra 2...e6', 'Against 2...e6'), 'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3 d6 Qd2 g5', L('Damos la pareja de alfiles a cambio de un centro grande y un desarrollo rápido.', 'We give the bishop pair in return for a big centre and quick development.')),
      ln('d5', L('Contra 2...d5', 'Against 2...d5'), 'd4 Nf6 Bg5 d5 Bxf6 exf6 e3 c6 c4 dxc4 Bxc4 Bd6 Nc3 O-O', L('Cambiamos en f6 y atacamos el centro con c4: la estructura negra queda menos flexible.', 'We take on f6 and attack the centre with c4: Black\'s structure becomes less flexible.')),
    ],
  },
];

export const MORE_COURSES: CourseData[] = [...WHITE, ...EXTRA_WHITE, ...VS_WHITE, ...MORE_COURSES_BLACK, ...EXTRA_BLACK, ...VS_BLACK];

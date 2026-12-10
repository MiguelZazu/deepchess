// Theory of the original hand-written courses (src/data/courses.ts) and notes for the extra lines
// added to them. Original text by DeepChess. The newer courses carry their theory themselves
// (src/data/coursesMore.ts).
import { L, type Theory } from './courses.ts';

export const THEORY: Record<string, Theory> = {
  italian: {
    summary: L(
      'Una de las aperturas más antiguas y lógicas: desarrollar rápido, apuntar con el alfil a f7 (la casilla más débil de las negras, defendida solo por el rey) y enrocar. Hoy se juega en la élite en su versión lenta: c3 y d3, sin abrir el centro de inmediato, buscando una partida de maniobras con muchas piezas en el tablero.',
      'One of the oldest and most logical openings: develop quickly, aim the bishop at f7 (Black\'s weakest square, defended only by the king) and castle. Today it is played at the top level in its slow version: c3 and d3, without opening the centre at once, aiming for a manoeuvring game with many pieces on the board.',
    ),
    goals: [
      L('Preparar d4 con c3 para hacerse con el centro en el momento justo.', 'Prepare d4 with c3 to take over the centre at the right moment.'),
      L('Llevar el caballo de b1 por d2 y f1 hasta g3 para atacar en el flanco de rey.', 'Bring the b1 knight via d2 and f1 to g3 to attack on the kingside.'),
      L('Ganar espacio en el flanco de dama con a4 y b4 si las negras se quedan pasivas.', 'Gain queenside space with a4 and b4 if Black stays passive.'),
      L('Aprovechar cualquier descuido sobre f7 (por ejemplo Cg5 cuando el alfil de c4 sigue apuntando).', 'Exploit any slip around f7 (for example Ng5 while the c4 bishop is still aiming there).'),
    ],
    strengths: [
      L('Fácil de aprender: las jugadas siguen principios claros de desarrollo.', 'Easy to learn: the moves follow clear development principles.'),
      L('Muy flexible: se puede jugar tranquila (Pianissimo) o agresiva (Evans, Ataque Max Lange).', 'Very flexible: it can be played quietly (Pianissimo) or aggressively (Evans, Max Lange Attack).'),
      L('Pocas líneas forzadas: importa más entender los planes que memorizar.', 'Few forcing lines: understanding the plans matters more than memorising.'),
    ],
    weaknesses: [
      L('Las negras igualan con facilidad si juegan con precisión; la ventaja blanca es pequeña.', 'Black equalises fairly easily with accurate play; White\'s edge is small.'),
      L('El alfil de c4 puede ser atacado con ...d5 o ...Ca5; conviene retirarlo a b3 a tiempo.', 'The c4 bishop can be hit by ...d5 or ...Na5; it should retreat to b3 in time.'),
      L('Con d3 el centro es menos ambicioso que en la Española.', 'With d3 the centre is less ambitious than in the Ruy Lopez.'),
    ],
    avoids: [
      L('Evita la teoría enorme de la Española y las defensas como la Berlinesa o la Marshall.', 'Avoids the huge Ruy Lopez theory and defences such as the Berlin or the Marshall.'),
    ],
    structure: L(
      'Peones blancos en e4, d3 y c3 contra e5 y d6: centro cerrado y estable. Las blancas juegan d4 cuando están listas o atacan en el flanco de rey; las negras buscan ...d5 o la ruptura ...f5 tras ...Ch5 en algunas líneas.',
      'White pawns on e4, d3 and c3 against e5 and d6: a closed, stable centre. White plays d4 when ready or attacks on the kingside; Black looks for ...d5, or the ...f5 break after ...Nh5 in some lines.',
    ),
  },
  'ruy-lopez': {
    summary: L(
      'La Apertura Española (o Ruy López) presiona indirectamente el peón de e5 atacando a su defensor, el caballo de c6. No gana un peón de inmediato, pero crea una tensión que dura toda la partida. Es la apertura con 1.e4 e5 más respetada y profunda: una de las favoritas de los campeones del mundo.',
      'The Ruy Lopez puts indirect pressure on the e5 pawn by attacking its defender, the c6 knight. It does not win a pawn at once, but it creates tension that lasts the whole game. It is the most respected and deepest 1.e4 e5 opening, a favourite of world champions.',
    ),
    goals: [
      L('Construir el centro ideal con c3 y d4, manteniendo el peón de e4.', 'Build the ideal centre with c3 and d4 while keeping the e4 pawn.'),
      L('Maniobrar el caballo Cb1-d2-f1-g3 y atacar en el flanco de rey.', 'Manoeuvre the knight Nb1-d2-f1-g3 and attack on the kingside.'),
      L('En la variante del Cambio, llegar a un final con mejor estructura de peones (4 contra 3 en el flanco de rey).', 'In the Exchange Variation, reach an endgame with the better pawn structure (4 against 3 on the kingside).'),
    ],
    strengths: [
      L('Presión duradera y sin riesgo: las blancas suelen tener la iniciativa durante muchas jugadas.', 'Lasting pressure at no risk: White usually keeps the initiative for a long time.'),
      L('Lleva a posiciones ricas donde el jugador que entiende mejor los planes se impone.', 'It leads to rich positions where the player who understands the plans better prevails.'),
      L('El alfil en b3 (tras Aa4-b3) apunta a f7 durante toda la partida.', 'The bishop on b3 (after Ba4-b3) aims at f7 for the whole game.'),
    ],
    weaknesses: [
      L('Mucha teoría: Berlinesa, Marshall, Abierta, Cerrada... cada una con sus matices.', 'A lot of theory: Berlin, Marshall, Open, Closed... each with its own nuances.'),
      L('El alfil de b5 puede ser expulsado con ...a6 y ...b5, ganando espacio para las negras.', 'The b5 bishop can be chased with ...a6 and ...b5, gaining space for Black.'),
      L('La trampa del Arca de Noé: si el alfil se queda en b3 sin casilla de escape, ...c5-c4 lo atrapa.', 'The Noah\'s Ark trap: if the bishop stays on b3 with no escape, ...c5-c4 traps it.'),
    ],
    structure: L(
      'Tras c3 y d4 aparece la tensión central típica (peones blancos e4-d4 contra e5-d6). Si las negras ceden el centro con ...exd4, las blancas tienen un centro móvil; si lo mantienen, la partida se decide con maniobras en ambos flancos.',
      'After c3 and d4 comes the typical central tension (White pawns e4-d4 against e5-d6). If Black gives up the centre with ...exd4, White gets a mobile centre; if Black holds it, the game is decided by manoeuvres on both wings.',
    ),
  },
  scotch: {
    summary: L(
      'La Escocesa abre el centro de inmediato con 3.d4. En vez de la presión lenta de la Española o la Italiana, las blancas cambian el peón de e5 y se quedan con un peón en e4 contra ninguno en el centro. Es directa, clara y la popularizó Kaspárov en los años 90.',
      'The Scotch opens the centre at once with 3.d4. Instead of the slow pressure of the Ruy Lopez or the Italian, White exchanges the e5 pawn and keeps a pawn on e4 against none in the centre. It is direct and clear, and Kasparov made it popular in the 1990s.',
    ),
    goals: [
      L('Aprovechar el peón de e4 para tener más espacio y piezas activas.', 'Use the e4 pawn for more space and active pieces.'),
      L('Contra ...Cf6, cambiar en c6 y avanzar e5 para expulsar el caballo y dañar la estructura negra.', 'Against ...Nf6, exchange on c6 and push e5 to chase the knight and damage Black\'s structure.'),
      L('Contra ...Ac5, defender el caballo de d4 con Ae3 y c3 y desarrollarse con tranquilidad.', 'Against ...Bc5, defend the d4 knight with Be3 and c3 and develop calmly.'),
    ],
    strengths: [
      L('Evita toda la teoría de la Española y de la Petrov.', 'Avoids all the Ruy Lopez and Petrov theory.'),
      L('Posiciones abiertas y fáciles de entender: piezas activas y planes claros.', 'Open, easy-to-understand positions: active pieces and clear plans.'),
      L('Pocas trampas para las blancas y pocas sorpresas.', 'Few traps for White and few surprises.'),
    ],
    weaknesses: [
      L('Al abrir el centro tan pronto, las negras se desarrollan con comodidad y con tiempo (atacando el caballo de d4).', 'By opening the centre so early, Black develops comfortably and with tempo (attacking the d4 knight).'),
      L('El caballo en d4 es un blanco: hay que dedicarle jugadas para defenderlo.', 'The d4 knight is a target: moves must be spent defending it.'),
    ],
    structure: L(
      'Peón blanco en e4 sin peón negro en e5: las blancas tienen más espacio. En la variante Mieses, las negras tienen peones doblados en c6-c7 pero la pareja de alfiles y la columna b abierta.',
      'A White pawn on e4 with no Black pawn on e5: White has more space. In the Mieses Variation Black has doubled pawns on c6-c7 but the bishop pair and the open b-file.',
    ),
  },
  london: {
    summary: L(
      'El Sistema Londres es un esquema más que una apertura: d4, Af4, e3, Cf3, c3, Cbd2 y Ad3, casi contra cualquier cosa. El alfil sale antes de e3 para no quedarse encerrado, y las blancas construyen una pirámide de peones muy sólida. Ideal para jugar sin estudiar mucha teoría.',
      'The London System is a set-up more than an opening: d4, Bf4, e3, Nf3, c3, Nbd2 and Bd3 against almost anything. The bishop comes out before e3 so it is not shut in, and White builds a very solid pawn pyramid. Ideal for playing without studying much theory.',
    ),
    goals: [
      L('Colocar el caballo en e5 y atacar en el flanco de rey (a veces con Dh5 o g4-g5).', 'Put a knight on e5 and attack on the kingside (sometimes with Qh5 or g4-g5).'),
      L('Mantener el centro d4-e3-c3 sin debilidades y desarrollarse siempre igual.', 'Keep the d4-e3-c3 centre free of weaknesses and develop the same way every time.'),
      L('Si las negras se descuidan, jugar e4 con Cbd2 y ganar el centro.', 'If Black is careless, play e4 with Nbd2 and win the centre.'),
    ],
    strengths: [
      L('Muy poca teoría: el mismo plan sirve contra casi todo.', 'Very little theory: the same plan works against almost everything.'),
      L('Posición sólida sin riesgo de perder rápido.', 'A solid position with no risk of losing quickly.'),
      L('El alfil de f4 queda fuera de la cadena de peones, a diferencia del Colle.', 'The f4 bishop sits outside the pawn chain, unlike in the Colle.'),
    ],
    weaknesses: [
      L('Poco ambiciosa: las negras igualan con facilidad si juegan con precisión.', 'Not very ambitious: Black equalises easily with precise play.'),
      L('El punto b2 queda débil al salir el alfil: ...c5 y ...Db6 es la reacción más incómoda.', 'b2 becomes weak once the bishop leaves: ...c5 and ...Qb6 is the most awkward reaction.'),
      L('Puede volverse predecible: los rivales saben qué esperar.', 'It can become predictable: opponents know what to expect.'),
    ],
    avoids: [
      L('Evita la teoría del Gambito de Dama, la India de Rey y la Grünfeld en sus líneas principales.', 'Avoids the main-line theory of the Queen\'s Gambit, King\'s Indian and Grünfeld.'),
    ],
    structure: L(
      'La pirámide c3-d4-e3 con el alfil en f4 fuera de ella. Las blancas atacan en el flanco de rey con Ce5, Ad3 y a veces h4; las negras buscan ...c5 y presión en el flanco de dama.',
      'The c3-d4-e3 pyramid with the bishop on f4 outside it. White attacks on the kingside with Ne5, Bd3 and sometimes h4; Black goes for ...c5 and queenside pressure.',
    ),
  },
  'queens-gambit': {
    summary: L(
      'El Gambito de Dama ofrece el peón de c4 para desviar el peón negro de d5 y hacerse con el centro. No es un gambito de verdad: si las negras toman y se aferran al peón, suelen perderlo de vuelta. Es la base de las aperturas de peón de dama y una de las más sólidas del ajedrez.',
      'The Queen\'s Gambit offers the c4 pawn to deflect Black\'s d5 pawn and take the centre. It is not a real gambit: if Black takes and clings to the pawn, they usually lose it back. It is the backbone of queen\'s pawn openings and one of the most solid in chess.',
    ),
    goals: [
      L('Presionar d5 con c4, Cc3 y Ag5 para que las negras cedan el centro.', 'Pressure d5 with c4, Nc3 and Bg5 so Black gives up the centre.'),
      L('Si las negras toman en c4, recuperar el peón con e3 y Axc4 y jugar e4.', 'If Black takes on c4, regain the pawn with e3 and Bxc4 and play e4.'),
      L('Ataque de minorías en el flanco de dama (b4-b5) en las posiciones del Cambio.', 'The minority attack on the queenside (b4-b5) in Exchange positions.'),
    ],
    strengths: [
      L('Muy sólido: las blancas rara vez sufren y mantienen una ventaja pequeña pero duradera.', 'Very solid: White rarely suffers and keeps a small but lasting edge.'),
      L('Planes claros y bien conocidos en todas las estructuras.', 'Clear, well-known plans in every structure.'),
    ],
    weaknesses: [
      L('Las defensas negras (Ortodoxa, Eslava, Semieslava) son muy sólidas.', 'Black\'s defences (Orthodox, Slav, Semi-Slav) are very solid.'),
      L('Hay que conocer bastante teoría para cada respuesta negra.', 'You need a fair amount of theory for each Black reply.'),
    ],
    structure: L(
      'Las estructuras típicas son el peón aislado en d4 o d5 (tras cambios en c4 o d5), la estructura Carlsbad (tras cxd5 exd5) con el ataque de minorías, y el centro cerrado de la Eslava.',
      'The typical structures are the isolated pawn on d4 or d5 (after exchanges on c4 or d5), the Carlsbad structure (after cxd5 exd5) with the minority attack, and the closed centre of the Slav.',
    ),
  },
  sicilian: {
    summary: L(
      'La Siciliana es la respuesta más combativa a 1.e4. Con 1...c5 las negras luchan por d4 desde el lateral y, tras d4 y ...cxd4, cambian un peón lateral por uno central: tienen dos peones centrales contra uno. El precio es dejar el desarrollo un poco atrás. Las posiciones son asimétricas y con ataques en flancos opuestos.',
      'The Sicilian is the most combative answer to 1.e4. With 1...c5 Black fights for d4 from the side and, after d4 and ...cxd4, swaps a wing pawn for a central one: two central pawns against one. The price is lagging a little in development. The positions are unbalanced, often with attacks on opposite wings.',
    ),
    goals: [
      L('Contraatacar en el flanco de dama por la columna c semiabierta y con ...b5.', 'Counter-attack on the queenside along the half-open c-file and with ...b5.'),
      L('Preparar la ruptura ...d5 (o ...e5 en la Najdorf) para liberar el juego.', 'Prepare the ...d5 break (or ...e5 in the Najdorf) to free the game.'),
      L('Aprovechar la mayoría central (d6-e6 o d6-e5) en el final.', 'Use the central majority (d6-e6 or d6-e5) in the endgame.'),
    ],
    strengths: [
      L('Juega para ganar con negras desde la primera jugada.', 'Plays to win with Black from the very first move.'),
      L('Estadísticamente la defensa con mejores resultados contra 1.e4.', 'Statistically the best-scoring defence against 1.e4.'),
      L('Posiciones desequilibradas donde el mejor preparado tiene ventaja.', 'Unbalanced positions where the better prepared player has the edge.'),
    ],
    weaknesses: [
      L('Muchísima teoría, sobre todo en la Siciliana abierta.', 'A huge amount of theory, especially in the Open Sicilian.'),
      L('El rey negro puede sufrir ataques rápidos (Ataque Inglés, Ag5 con f4).', 'The Black king can face quick attacks (English Attack, Bg5 with f4).'),
      L('Hay muchos sistemas anti-sicilianos (Alapin, Rossolimo, Smith-Morra) que conviene conocer.', 'There are many anti-Sicilian systems (Alapin, Rossolimo, Smith-Morra) you need to know.'),
    ],
    avoids: [
      L('Evita las posiciones simétricas y tranquilas de 1...e5, donde las blancas mantienen la iniciativa sin riesgo.', 'Avoids the symmetrical, quiet positions of 1...e5, where White keeps the initiative at no risk.'),
    ],
    structure: L(
      'En la Siciliana abierta las negras tienen peones en d6 y e6 (Scheveningen) o d6 y e5 (Najdorf con ...e5), y la columna c semiabierta. Las blancas tienen más espacio y suelen atacar en el flanco de rey con f4, g4 o enroque largo.',
      'In the Open Sicilian Black has pawns on d6 and e6 (Scheveningen) or d6 and e5 (Najdorf with ...e5), plus the half-open c-file. White has more space and usually attacks on the kingside with f4, g4 or by castling long.',
    ),
  },
  french: {
    summary: L(
      'La Francesa (1.e4 e6 2.d4 d5) es una defensa sólida y estratégica. Las negras atacan el peón de e4 con ...d5 y aceptan una posición algo cerrada a cambio de un centro muy firme. El precio es el alfil de c8, encerrado tras sus propios peones. La partida gira en torno a las cadenas de peones y sus rupturas.',
      'The French Defence (1.e4 e6 2.d4 d5) is a solid, strategic defence. Black attacks e4 with ...d5 and accepts a somewhat closed position in exchange for a very firm centre. The price is the c8 bishop, shut in behind its own pawns. The game revolves around pawn chains and their breaks.',
    ),
    goals: [
      L('Atacar la base de la cadena blanca con ...c5 (y a veces ...f6).', 'Attack the base of White\'s chain with ...c5 (and sometimes ...f6).'),
      L('Presionar d4 con ...Cc6, ...Db6 y ...Cge7-f5.', 'Pressure d4 with ...Nc6, ...Qb6 and ...Nge7-f5.'),
      L('Activar el alfil malo de c8 con ...b6 y ...Aa6, o por d7-e8-h5.', 'Activate the bad c8 bishop with ...b6 and ...Ba6, or via d7-e8-h5.'),
    ],
    strengths: [
      L('Estructura muy sólida y difícil de romper.', 'A very solid structure that is hard to break.'),
      L('Contraataque claro en el flanco de dama.', 'A clear counter-attack on the queenside.'),
      L('Las blancas no pueden atacar f7 tan fácilmente como en 1...e5.', 'White cannot attack f7 as easily as after 1...e5.'),
    ],
    weaknesses: [
      L('El alfil de c8 queda malo durante mucho tiempo.', 'The c8 bishop stays bad for a long time.'),
      L('Menos espacio: si las blancas mantienen e5 y d4, pueden atacar en el flanco de rey.', 'Less space: if White holds e5 and d4, they can attack on the kingside.'),
      L('La variante del Cambio lleva a posiciones simétricas y algo secas.', 'The Exchange Variation leads to symmetrical, rather dry positions.'),
    ],
    structure: L(
      'Tras e5 de las blancas aparecen dos cadenas enfrentadas: d4-e5 contra e6-d5. Regla de oro: se ataca la base de la cadena. Las negras golpean d4 con ...c5; las blancas atacan en el flanco de rey, donde tienen más espacio.',
      'After White\'s e5 two pawn chains face each other: d4-e5 against e6-d5. Golden rule: attack the base of the chain. Black hits d4 with ...c5; White attacks on the kingside, where they have more space.',
    ),
  },
  'caro-kann': {
    summary: L(
      'La Caro-Kann (1.e4 c6 y 2...d5) busca lo mismo que la Francesa, desafiar e4 con ...d5, pero sin encerrar el alfil de c8: primero sale el alfil (a f5 o g4) y después se juega ...e6. Es una de las defensas más sólidas contra 1.e4, con una estructura de peones muy sana.',
      'The Caro-Kann (1.e4 c6 and 2...d5) aims for the same as the French, challenging e4 with ...d5, but without shutting in the c8 bishop: the bishop comes out first (to f5 or g4) and only then ...e6. It is one of the most solid defences to 1.e4, with a very healthy pawn structure.',
    ),
    goals: [
      L('Desarrollar el alfil de c8 fuera de la cadena antes de jugar ...e6.', 'Develop the c8 bishop outside the chain before playing ...e6.'),
      L('Llegar a posiciones con buena estructura donde los finales favorezcan a las negras.', 'Reach positions with a good structure where endgames favour Black.'),
      L('En la variante del Avance, atacar d4 con ...c5 y presionar con ...Cc6 y ...Db6.', 'In the Advance, hit d4 with ...c5 and press with ...Nc6 and ...Qb6.'),
    ],
    strengths: [
      L('Muy sólida: pocas posiciones donde las negras pierdan rápido.', 'Very solid: few positions where Black loses quickly.'),
      L('El alfil de c8 se queda activo, a diferencia de la Francesa.', 'The c8 bishop stays active, unlike in the French.'),
      L('Estructura de peones sin debilidades, buena para los finales.', 'A pawn structure without weaknesses, good for endgames.'),
    ],
    weaknesses: [
      L('Algo pasiva: el contrajuego llega más tarde que en la Siciliana.', 'Somewhat passive: counterplay comes later than in the Sicilian.'),
      L('El alfil en f5 o g6 puede ser hostigado (h4-h5 en la Clásica, g4 en el Avance).', 'The bishop on f5 or g6 can be harassed (h4-h5 in the Classical, g4 in the Advance).'),
      L('Las blancas consiguen más espacio con facilidad.', 'White easily gets more space.'),
    ],
    structure: L(
      'En la Clásica, las negras quedan con peones en c6 y e6 sin peón en d: estructura «Caro-Kann» muy sólida, con el centro blanco en d4. En el Avance, cadenas enfrentadas como en la Francesa, pero con el alfil ya fuera.',
      'In the Classical Black ends up with pawns on c6 and e6 and no d-pawn, a very solid "Caro-Kann" structure against White\'s d4. In the Advance, the chains face each other as in the French, but with the bishop already outside.',
    ),
  },
  scandinavian: {
    summary: L(
      'La Escandinava (1.e4 d5) ataca el peón de e4 desde la primera jugada. Tras 2.exd5 Dxd5 la dama sale pronto, cosa que normalmente es mala, pero aquí vuelve a a5 o d6 y las negras construyen una posición sólida tipo Caro-Kann. Es simple, directa y evita mucha teoría.',
      'The Scandinavian (1.e4 d5) attacks the e4 pawn on move one. After 2.exd5 Qxd5 the queen comes out early, which is usually bad, but here she retreats to a5 or d6 and Black builds a solid Caro-Kann-like position. It is simple, direct and avoids a lot of theory.',
    ),
    goals: [
      L('Desarrollar el alfil de c8 a f5 o g4 antes de ...e6.', 'Develop the c8 bishop to f5 or g4 before ...e6.'),
      L('Formar la estructura c6-e6, muy sólida, y enrocar.', 'Set up the c6-e6 structure, very solid, and castle.'),
      L('En la Moderna (2...Cf6), recuperar el peón con el caballo y desarrollarse rápido.', 'In the Modern (2...Nf6), regain the pawn with the knight and develop fast.'),
    ],
    strengths: [
      L('Las negras deciden el tipo de partida desde la jugada 1.', 'Black decides the type of game from move 1.'),
      L('Poca teoría y planes que se repiten.', 'Little theory and repeating plans.'),
      L('Sin peón en e4, las blancas no pueden construir un gran centro con facilidad.', 'With no e4 pawn, White cannot easily build a big centre.'),
    ],
    weaknesses: [
      L('La dama pierde tiempos al ser atacada (Cc3, Af4, Cb5...).', 'The queen loses time when attacked (Nc3, Bf4, Nb5...).'),
      L('Las blancas se desarrollan con ventaja de tiempo y espacio.', 'White develops with a lead in time and space.'),
    ],
    structure: L(
      'Las blancas tienen el peón de d4 y las negras c6 y e6: una estructura parecida a la Caro-Kann. Las negras buscan ...c5 o ...e5 para cambiar el peón de d4.',
      'White has the d4 pawn and Black c6 and e6: a structure similar to the Caro-Kann. Black looks for ...c5 or ...e5 to exchange the d4 pawn.',
    ),
  },
  'kings-indian': {
    summary: L(
      'La India de Rey es una defensa hipermoderna: las negras dejan que las blancas levanten un gran centro (c4, d4, e4) y luego lo atacan. El alfil fianchetado en g7 presiona el centro y, tras ...e5 y el cierre del centro, empieza una carrera: las blancas atacan en el flanco de dama y las negras lanzan los peones contra el rey blanco.',
      'The King\'s Indian is a hypermodern defence: Black lets White build a big centre (c4, d4, e4) and then attacks it. The fianchettoed g7 bishop presses on the centre and, after ...e5 and the centre closes, a race begins: White attacks on the queenside and Black throws pawns at the White king.',
    ),
    goals: [
      L('Golpear el centro con ...e5 (o ...c5).', 'Hit the centre with ...e5 (or ...c5).'),
      L('Si las blancas cierran con d5, atacar en el flanco de rey con ...Ce8/...Ch5, ...f5, ...f4 y ...g5.', 'If White closes with d5, attack on the kingside with ...Ne8/...Nh5, ...f5, ...f4 and ...g5.'),
      L('Usar el alfil de g7, muy fuerte cuando se abre la diagonal.', 'Use the g7 bishop, very strong once the diagonal opens.'),
    ],
    strengths: [
      L('Juego muy dinámico y de ataque para las negras.', 'Very dynamic, attacking play for Black.'),
      L('El esquema es el mismo contra casi cualquier sistema blanco.', 'The set-up is the same against almost any White system.'),
      L('Clásica de los grandes atacantes: Fischer, Kaspárov, Radjábov.', 'A classic of great attackers: Fischer, Kasparov, Radjabov.'),
    ],
    weaknesses: [
      L('Las blancas consiguen mucho espacio y pueden atacar primero en el flanco de dama.', 'White gets a lot of space and can attack first on the queenside.'),
      L('Si el ataque negro no funciona, la posición puede quedar pasiva.', 'If Black\'s attack fails, the position can become passive.'),
      L('Algunos sistemas (Sämisch, Cuatro Peones) exigen conocer teoría concreta.', 'Some systems (Sämisch, Four Pawns) demand concrete theory.'),
    ],
    structure: L(
      'Tras ...e5 y d5, el centro queda cerrado: cadenas d5-e4 contra d6-e5. Las blancas atacan con c5 en el flanco de dama y las negras con ...f5-f4 y ...g5-g4 en el de rey. Gana quien llegue antes.',
      'After ...e5 and d5 the centre is closed: chains d5-e4 against d6-e5. White attacks with c5 on the queenside and Black with ...f5-f4 and ...g5-g4 on the kingside. Whoever gets there first wins.',
    ),
  },
  'qgd-black': {
    summary: L(
      'El Gambito de Dama Rehusado (1.d4 d5 2.c4 e6) es la defensa clásica por excelencia: las negras mantienen el peón de d5 con ...e6 y se desarrollan con ...Cf6, ...Ae7 y enroque. Es muy sólida y se ha jugado en todos los campeonatos del mundo. El reto es liberar el alfil de c8.',
      'The Queen\'s Gambit Declined (1.d4 d5 2.c4 e6) is the classical defence par excellence: Black holds d5 with ...e6 and develops with ...Nf6, ...Be7 and castles. It is very solid and has been played in every world championship. The challenge is to free the c8 bishop.',
    ),
    goals: [
      L('Mantener el punto d5 y completar el desarrollo sin debilidades.', 'Hold d5 and complete development without weaknesses.'),
      L('Liberar el juego con ...c5 o ...e5 en el momento adecuado.', 'Free the game with ...c5 or ...e5 at the right moment.'),
      L('Activar el alfil de c8 con ...b6 y ...Ab7 (Tartakower).', 'Activate the c8 bishop with ...b6 and ...Bb7 (Tartakower).'),
    ],
    strengths: [
      L('Una de las defensas más sólidas que existen.', 'One of the most solid defences there is.'),
      L('Planes claros y muy estudiados.', 'Clear, well-studied plans.'),
      L('Funciona también contra la Catalana y el Londres con pocos cambios.', 'It also works against the Catalan and the London with few changes.'),
    ],
    weaknesses: [
      L('Algo pasiva: las negras suelen defenderse durante un tiempo.', 'Somewhat passive: Black often has to defend for a while.'),
      L('El alfil de c8 cuesta de activar.', 'The c8 bishop is hard to activate.'),
      L('En la variante del Cambio, las blancas tienen el ataque de minorías sin riesgo.', 'In the Exchange Variation White has the minority attack at no risk.'),
    ],
    structure: L(
      'La estructura Carlsbad (tras cxd5 exd5): las blancas atacan en el flanco de dama con b4-b5 y las negras buscan actividad en el flanco de rey o el salto ...Ce4. Si las negras juegan ...dxc4, se llega a posiciones con peón aislado.',
      'The Carlsbad structure (after cxd5 exd5): White attacks on the queenside with b4-b5 and Black looks for kingside activity or the ...Ne4 jump. If Black plays ...dxc4, isolated-pawn positions arise.',
    ),
  },
};

// Notes for the lines added to the original courses (their moves are a plain string).
export const THEORY_NOTES: Record<string, [string, string]> = {
  // First moves shared by many openings
  e4: ['El peón de rey ocupa el centro, controla d5 y f5 y abre camino a la dama y al alfil de f1.', 'The king\'s pawn takes the centre, controls d5 and f5 and opens lines for the queen and the f1 bishop.'],
  d4: ['El peón de dama ocupa el centro y controla e5 y c5. Al estar defendido por la dama, es más difícil de atacar que e4.', 'The queen\'s pawn takes the centre and controls e5 and c5. Defended by the queen, it is harder to attack than e4.'],
  'e4 e5': ['Las negras ocupan su parte del centro y frenan el avance d4.', 'Black takes its share of the centre and holds back d4.'],
  'e4 e5 Nf3': ['El caballo se desarrolla atacando el peón de e5: desarrollo con amenaza.', 'The knight develops by attacking the e5 pawn: development with a threat.'],
  'e4 e5 Nf3 Nc6': ['La defensa más natural del peón de e5, desarrollando una pieza.', 'The most natural defence of the e5 pawn, developing a piece.'],
  'd4 d5': ['Respuesta simétrica: las negras ocupan el centro y frenan e4.', 'A symmetrical reply: Black takes the centre and holds back e4.'],
  'd4 d5 c4': ['El Gambito de Dama: el peón de c ataca d5 para desviarlo del centro.', 'The Queen\'s Gambit: the c-pawn attacks d5 to deflect it from the centre.'],
  'd4 Nf6': ['Las defensas indias: el caballo impide e4 sin comprometer todavía los peones.', 'The Indian defences: the knight stops e4 without committing the pawns yet.'],
  'd4 Nf6 c4': ['Ganamos espacio y controlamos d5: la forma más ambiciosa de seguir.', 'We gain space and control d5: the most ambitious continuation.'],
  'd4 Nf6 c4 e6 Nc3': ['El caballo apoya el avance e4. Las negras deben decidir cómo impedirlo.', 'The knight supports the e4 push. Black must decide how to stop it.'],
  'd4 Nf6 c4 e6 Nf3': ['Las blancas evitan la clavada ...Ab4 de la Nimzoindia.', 'White avoids the ...Bb4 pin of the Nimzo-Indian.'],
  'd4 Nf6 c4 g6': ['Preparamos el fianchetto: el alfil de g7 atacará el centro desde lejos.', 'We prepare the fianchetto: the g7 bishop will attack the centre from afar.'],
  'd4 Nf6 c4 g6 Nc3': ['El caballo apoya e4: las blancas quieren un gran centro.', 'The knight supports e4: White wants a big centre.'],
  'd4 Nf6 c4 c5 d5': ['Las blancas ganan espacio avanzando: el peón de d5 corta el juego negro en dos.', 'White gains space by advancing: the d5 pawn cuts Black\'s game in two.'],
  'e4 c6 d4': ['Las blancas ocupan el centro con dos peones.', 'White occupies the centre with two pawns.'],
  'e4 e6 d4': ['Las blancas construyen el centro ideal con e4 y d4.', 'White builds the ideal centre with e4 and d4.'],
  'e4 d6 d4': ['Las blancas aceptan la invitación y ocupan el centro con dos peones.', 'White accepts the invitation and occupies the centre with two pawns.'],
  'e4 d6 d4 Nf6 Nc3': ['El caballo defiende e4 con desarrollo.', 'The knight defends e4 while developing.'],
  'e4 Nf6 e5': ['Las blancas aceptan la provocación y expulsan el caballo ganando espacio.', 'White accepts the provocation and kicks the knight, gaining space.'],
  'e4 Nf6 e5 Nd5 d4': ['El centro crece: el peón de d4 sostiene e5.', 'The centre grows: the d4 pawn supports e5.'],
  // Sicilian: Smith-Morra and Grand Prix
  'e4 c5 d4': ['Las blancas abren el centro de inmediato: es la entrada a la Siciliana abierta o al Gambito Smith-Morra.', 'White opens the centre at once: the way into the Open Sicilian or the Smith-Morra Gambit.'],
  'e4 c5 d4 cxd4 c3': ['Gambito Smith-Morra: las blancas ofrecen un peón para desarrollarse rápido y abrir columnas.', 'Smith-Morra Gambit: White offers a pawn to develop quickly and open files.'],
  'e4 c5 d4 cxd4 c3 dxc3': ['Aceptar el gambito es lo más directo: las negras ganan un peón pero van retrasadas en desarrollo.', 'Accepting is the most direct: Black wins a pawn but falls behind in development.'],
  'e4 c5 d4 cxd4 c3 dxc3 Nxc3': ['El caballo recupera la casilla c3 con desarrollo: a cambio del peón, las blancas tienen columnas c y d abiertas.', 'The knight retakes on c3 with development: for the pawn, White gets the open c- and d-files.'],
  'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6': ['La pequeña cadena d6-e6 cierra la diagonal del alfil de c4 hacia f7: la defensa más sólida.', 'The small d6-e6 chain blunts the c4 bishop\'s diagonal towards f7: the most solid defence.'],
  'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1': ['La torre a la columna d abierta presiona el peón retrasado de d6: es la idea típica del gambito.', 'The rook on the open d-file presses the backward d6 pawn: the typical idea of the gambit.'],
  'e4 c5 Nc3': ['Siciliana cerrada: las blancas renuncian a d4 por ahora y preparan un ataque en el flanco de rey.', 'Closed Sicilian: White gives up d4 for now and prepares a kingside attack.'],
  'e4 c5 Nc3 Nc6 f4': ['Ataque Grand Prix: f4 prepara Cf3, Ac4 o Ab5 y el avance f5 contra el enroque negro.', 'Grand Prix Attack: f4 prepares Nf3, Bc4 or Bb5 and the f5 push against Black\'s castled king.'],
  'e4 c5 Nc3 Nc6 f4 g6': ['El fianchetto encaja muy bien: el alfil de g7 vigila la gran diagonal y la casilla d4.', 'The fianchetto fits well: the g7 bishop watches the long diagonal and the d4 square.'],
  'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5': ['El alfil amenaza cambiar en c6 para doblar los peones negros y quitar un defensor de d4 y e5.', 'The bishop threatens to take on c6 to double Black\'s pawns and remove a defender of d4 and e5.'],
  'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4': ['El caballo salta a d4, la casilla que dejó la falta de peón blanco en d4, y evita el cambio en c6.', 'The knight jumps to d4, the hole left by the missing White d-pawn, and avoids the swap on c6.'],
  // French: Classical / Steinitz
  'e4 e6 d4 d5 Nc3 Nf6': ['La Francesa Clásica: el caballo presiona e4 y se prepara para la lucha central.', 'The Classical French: the knight presses e4 and prepares for the central fight.'],
  'e4 e6 d4 d5 Nc3 Nf6 e5': ['Variante Steinitz: las blancas ganan espacio expulsando el caballo; a cambio, la base d4 será atacada.', 'Steinitz Variation: White gains space by kicking the knight; in return, the d4 base will be attacked.'],
  'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4': ['f4 refuerza e5 y prepara Cf3: un centro muy ambicioso.', 'f4 supports e5 and prepares Nf3: a very ambitious centre.'],
  'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5': ['El golpe típico contra la base de la cadena blanca.', 'The typical strike against the base of White\'s chain.'],
  'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3': ['El alfil defiende d4, el punto que las negras atacan con todo.', 'The bishop defends d4, the point Black attacks with everything.'],
  'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 cxd4 Nxd4 Bc5': ['El alfil se cambia por el defensor de d4 o fuerza más concesiones: plena actividad negra.', 'The bishop trades off d4\'s defender or forces more concessions: full Black activity.'],
  // Caro-Kann: Two Knights and Panov
  'e4 c6 Nc3 d5 Nf3': ['Variante de los dos caballos: las blancas se desarrollan rápido y evitan los planes habituales con d4.', 'Two Knights Variation: White develops quickly and sidesteps the usual d4 set-ups.'],
  'e4 c6 Nc3 d5 Nf3 Bg4': ['El alfil sale antes de ...e6, como manda la Caro-Kann, y clava el caballo.', 'The bishop comes out before ...e6, as the Caro-Kann demands, and pins the knight.'],
  'e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3': ['Ceder la pareja de alfiles a cambio de una estructura sólida y un desarrollo cómodo.', 'Giving up the bishop pair for a solid structure and comfortable development.'],
  'e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6': ['Las negras forman c6-d5-e6 y desarrollan el alfil de f8; el centro aguanta.', 'Black sets up c6-d5-e6 and develops the f8 bishop; the centre holds.'],
  'e4 c6 d4 d5 exd5 cxd5 c4': ['Ataque Panov: las blancas aceptan un peón aislado en d4 a cambio de piezas muy activas.', 'Panov Attack: White accepts an isolated d4 pawn in return for very active pieces.'],
  'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6': ['...e6 sostiene d5 y prepara ...Ae7: las negras bloquearán el peón aislado.', '...e6 holds d5 and prepares ...Be7: Black will blockade the isolated pawn.'],
  'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5': ['El caballo se instala en d5, delante del peón aislado: la casilla ideal de bloqueo.', 'The knight settles on d5, in front of the isolated pawn: the ideal blockading square.'],
  // King's Indian: Fianchetto
  'd4 Nf6 c4 g6 Nf3 Bg7 g3': ['Variante del fianchetto: las blancas también fianchetan, la línea más posicional contra la India de Rey.', 'Fianchetto Variation: White fianchettoes too, the most positional line against the King\'s Indian.'],
  'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5': ['La ruptura clásica: las negras atacan d4 y abren la diagonal de su alfil.', 'The classical break: Black attacks d4 and opens the bishop\'s diagonal.'],
  'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 exd4 Nxd4 Re8': ['La torre presiona e4 y el alfil de g7 mira a d4: las negras tienen juego activo en un centro abierto.', 'The rook presses e4 and the g7 bishop eyes d4: Black has active play in an open centre.'],
};

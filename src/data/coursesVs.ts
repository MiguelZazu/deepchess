// Courses that close the usual holes of a repertoire: what to play against the Scandinavian, the
// Pirc and Modern, the Alekhine and other rare replies to 1.e4, the Petrov and the gambits after
// 2.Nf3, the Dutch and other rare replies to 1.d4 and, with Black, against the flank openings.
// Original text by DeepChess. Every line is checked by scripts/check-courses.mjs (legality) and
// scripts/check-courses-engine.mjs (Stockfish).
import { L, ln, type CourseData } from './courses.ts';

export const VS_WHITE: CourseData[] = [
  // ------------------------------------------------------------------ against the Scandinavian
  {
    id: 'vs-scandinavian',
    side: 'white',
    name: L('Contra la Escandinava', 'Against the Scandinavian'),
    eco: 'B01',
    families: [],
    level: 1,
    ideas: [],
    theory: {
      summary: L(
        'Contra 1...d5 tomamos (2.exd5) y, si la dama negra recaptura, la atacamos con 3.Cc3 para ganar tiempo. Después, desarrollo normal: d4, Cf3, Ac4 o Ad3 y enroque. Contra 2...Cf6 jugamos d4 y c4 para quedarnos con un centro de peones grande.',
        'Against 1...d5 we take (2.exd5) and, if Black\'s queen recaptures, we attack it with 3.Nc3 to gain time. Then normal development: d4, Nf3, Bc4 or Bd3 and castling. Against 2...Nf6 we play d4 and c4 to keep a big pawn centre.',
      ),
      goals: [
        L('Ganar tiempos atacando la dama negra con las piezas que de todos modos queremos desarrollar.', 'Gain time by attacking Black\'s queen with pieces we want to develop anyway.'),
        L('Ocupar el centro con d4 (y c4 contra 2...Cf6) y desarrollarse rápido.', 'Take the centre with d4 (and c4 against 2...Nf6) and develop quickly.'),
        L('Aprovechar la ventaja de desarrollo antes de que las negras terminen de organizarse.', 'Use the lead in development before Black gets organised.'),
      ],
      strengths: [
        L('Planes sencillos y casi siempre los mismos, sin mucha teoría.', 'Simple plans that are almost always the same, without much theory.'),
        L('Las blancas quedan con más espacio y desarrollo más rápido.', 'White ends up with more space and faster development.'),
      ],
      weaknesses: [
        L('La estructura negra (c6-e6) es muy sólida: la ventaja es pequeña si no se juega con energía.', 'Black\'s structure (c6-e6) is very solid: the edge is small unless White plays energetically.'),
        L('Contra 2...Cf6 3.d4 Cxd5 4.c4 el centro grande también puede ser un blanco.', 'Against 2...Nf6 3.d4 Nxd5 4.c4 the big centre can also become a target.'),
      ],
      structure: L(
        'Normalmente peón blanco en d4 contra peones negros en c6 y e6: las blancas tienen más espacio y la columna e semiabierta; las negras, una posición sólida sin debilidades.',
        'Usually a white pawn on d4 against black pawns on c6 and e6: White has more space and the half-open e-file; Black has a solid position with no weaknesses.',
      ),
    },
    notes: {
      'e4 d5 exd5 Qxd5 Nc3': ['Desarrollamos el caballo atacando la dama: ganamos un tiempo.', 'We develop the knight attacking the queen: we gain a tempo.'],
      'e4 d5 exd5 Qxd5 Nc3 Qa5 d4': ['Centro con d4. El alfil de c1 ya ve el flanco de dama.', 'Centre with d4. The c1 bishop now sees the queenside.'],
      'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4': ['El alfil a su mejor diagonal, apuntando a f7.', 'The bishop to its best diagonal, aiming at f7.'],
      'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2': ['Ad2 quita la clavada del caballo de c3 y amenaza con Cd5, descubriendo un ataque a la dama.', 'Bd2 breaks the pin on the c3 knight and threatens Nd5, uncovering an attack on the queen.'],
      'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2': ['La dama a e2 prepara el enroque largo y el empuje d5 en el momento justo.', 'The queen on e2 prepares long castling and the d5 push at the right moment.'],
      'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3': ['Preguntamos al alfil: si cambia en f3, nos quedamos con la pareja de alfiles.', 'We question the bishop: if it takes on f3, we keep the bishop pair.'],
      'e4 d5 exd5 Qxd5 Nc3 Qd6 d4': ['Contra ...Dd6 el mismo plan: centro y desarrollo. La dama en d6 se puede atacar con Cb5 o Af4.', 'Against ...Qd6 the same plan: centre and development. The queen on d6 can be hit by Nb5 or Bf4.'],
      'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3': ['Fianchetto: el alfil en g2 presionará la gran diagonal hasta b7.', 'Fianchetto: the bishop on g2 will press down the long diagonal to b7.'],
      'e4 d5 exd5 Qxd5 Nc3 Qd8 d4': ['La dama negra se ha vuelto a casa: tenemos dos tiempos de ventaja. Ocupamos el centro.', 'Black\'s queen has gone home: we are two tempi up. We take the centre.'],
      'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 e6 Bd3': ['Ad3 y enroque: piezas apuntando al flanco de rey.', 'Bd3 and castling: pieces aiming at the kingside.'],
      'e4 d5 exd5 Qxd5 Nc3 Qe5+': ['Jaque sin mucho sentido: la dama queda expuesta en la columna e.', 'A check that does not achieve much: the queen is exposed on the e-file.'],
      'e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2': ['Tapamos desarrollando. Pronto Cf3 ganará otro tiempo contra la dama.', 'We block while developing. Soon Nf3 will gain another tempo on the queen.'],
      'e4 d5 exd5 Nf6 d4': ['Contra 2...Cf6 no defendemos el peón: ocupamos el centro y lo recuperarán, pero a costa de tiempo.', 'Against 2...Nf6 we do not defend the pawn: we take the centre and they will win it back, but at a cost in time.'],
      'e4 d5 exd5 Nf6 d4 Nxd5 c4': ['Echamos al caballo y formamos un centro grande con c4 y d4.', 'We kick the knight and form a big centre with c4 and d4.'],
      'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb6 Nf3': ['Desarrollo sencillo: Cf3, Cc3, Ae3 y enroque, defendiendo bien el centro.', 'Simple development: Nf3, Nc3, Be3 and castling, keeping the centre well defended.'],
      'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb4 a3': ['El caballo de b4 no tiene casillas: lo echamos y además amenaza d5.', 'The b4 knight has no squares: we kick it and d5 is coming too.'],
    },
    lines: [
      ln('qa5', L('3...Da5 con ...c6 y ...Af5', '3...Qa5 with ...c6 and ...Bf5'), 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7 a3', L('La línea principal. Desarrollamos todo, quitamos la clavada con Ad2 y enrocamos largo: la amenaza Cd5 obliga a las negras a tener cuidado.', 'The main line. We develop everything, break the pin with Bd2 and castle long: the Nd5 threat keeps Black on guard.')),
      ln('qa5-bg4', L('3...Da5 con ...Ag4', '3...Qa5 with ...Bg4'), 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6 Bd2 Nbd7 Bc4', L('Si el alfil sale a g4, h3 le obliga a decidir. Con la pareja de alfiles y la dama activa en f3 estamos mejor.', 'If the bishop goes to g4, h3 makes it decide. With the bishop pair and an active queen on f3 we are better.')),
      ln('qd6', L('3...Dd6', '3...Qd6'), 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4 h3 Bxf3 Qxf3 c6 Be3', L('La dama en d6 es moderna. Fianchetto, h3 contra el alfil para quedarnos con la pareja de alfiles, y Ae3 para enrocar largo.', 'The queen on d6 is the modern choice. Fianchetto, h3 against the bishop to keep the bishop pair, and Be3 to castle long.')),
      ln('qd8', L('3...Dd8', '3...Qd8'), 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 e6 Bd3 Be7 O-O O-O Qe2', L('La retirada más modesta: dos tiempos de ventaja para nosotros. Desarrollo armónico y piezas hacia el flanco de rey.', 'The most modest retreat: two tempi for us. Harmonious development and pieces towards the kingside.')),
      ln('qe5', L('3...De5+', '3...Qe5+'), 'e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 c6 Nf3 Qc7 d4 Bf5 O-O e6 Re1', L('Un jaque habitual en partidas rápidas. Tapamos con Ae2, ganamos tiempo con Cf3, enrocamos y Te1 prepara la ruptura d5 contra el rey negro, aún en el centro.', 'A common check in fast games. We block with Be2, gain time with Nf3, castle, and Re1 prepares the d5 break against Black\'s king, still in the centre.')),
      ln('nf6', L('2...Cf6 3.d4 Cxd5 4.c4', '2...Nf6 3.d4 Nxd5 4.c4'), 'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb6 Nf3 g6 Nc3 Bg7 h3 O-O Be3', L('Las negras recuperan el peón con el caballo y lo echamos con c4. Centro grande y desarrollo sólido.', 'Black wins the pawn back with the knight and we kick it with c4. Big centre and solid development.')),
      ln('nf6-nb4', L('2...Cf6 con 4...Cb4', '2...Nf6 with 4...Nb4'), 'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb4 a3 N4c6 d5 Ne5 Nc3', L('El caballo a b4 se queda sin casillas: a3, d5 y lo vamos persiguiendo mientras desarrollamos.', 'The knight on b4 runs out of squares: a3, d5 and we keep chasing it while we develop.')),
    ],
  },
  // ------------------------------------------------------------------ against the Pirc and Modern
  {
    id: 'vs-pirc',
    side: 'white',
    name: L('Contra la Pirc y la Moderna', 'Against the Pirc and Modern'),
    eco: 'B06–B09',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'La Pirc (1...d6 y ...Cf6) y la Moderna (1...g6) dejan que las blancas ocupen el centro para atacarlo después. Usamos un plan único y agresivo, el «Ataque 150»: Cc3, Ae3, Dd2, a veces f3, enroque largo y la idea Ah6 para cambiar el alfil de g7 y atacar el rey con h4-h5.',
        'The Pirc (1...d6 and ...Nf6) and the Modern (1...g6) let White take the centre in order to attack it later. We use one aggressive plan, the "150 Attack": Nc3, Be3, Qd2, sometimes f3, long castling and the idea Bh6 to trade the g7 bishop and attack the king with h4-h5.',
      ),
      goals: [
        L('Ae3 y Dd2 para cambiar el alfil de g7 con Ah6: sin él, el enroque negro queda débil.', 'Be3 and Qd2 to trade the g7 bishop with Bh6: without it, Black\'s castled king is weak.'),
        L('Enrocar largo y lanzar los peones h y g contra el rey negro.', 'Castle long and throw the h- and g-pawns at Black\'s king.'),
        L('Mantener el centro (e4-d4) firme para que el ataque funcione.', 'Keep the centre (e4-d4) firm so the attack works.'),
      ],
      strengths: [
        L('El mismo esquema sirve contra la Pirc, la Moderna y muchos sistemas con ...g6.', 'The same set-up works against the Pirc, the Modern and many ...g6 systems.'),
        L('Ataque directo y fácil de entender.', 'A direct attack that is easy to understand.'),
      ],
      weaknesses: [
        L('Si las negras contraatacan rápido en el flanco de dama (...b5, ...Da5), el rey blanco también sufre.', 'If Black counter-attacks fast on the queenside (...b5, ...Qa5), White\'s king is in danger too.'),
        L('Exige jugar con precisión: es una carrera de ataques.', 'It demands precise play: it is a race of attacks.'),
      ],
      structure: L(
        'Peones blancos en e4 y d4 (a veces f3) contra el «fianchetto» negro con d6 y g6. Las negras esperan romper con ...e5 o ...c5.',
        'White pawns on e4 and d4 (sometimes f3) against Black\'s fianchetto with d6 and g6. Black hopes to break with ...e5 or ...c5.',
      ),
    },
    notes: {
      'e4 d6 d4 Nf6 Nc3 g6 Be3': ['El «Ataque 150»: Ae3 y Dd2 para cambiar el alfil de g7 con Ah6.', 'The "150 Attack": Be3 and Qd2 to trade the g7 bishop with Bh6.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2': ['La dama y el alfil en la misma diagonal: amenazamos Ah6.', 'Queen and bishop on the same diagonal: Bh6 is the threat.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 O-O O-O-O': ['Enroque largo: los reyes en flancos opuestos, así que podemos lanzar los peones.', 'Long castling: the kings on opposite wings, so we can throw our pawns forward.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 O-O O-O-O c6 h4': ['¡Al ataque! h4-h5 abrirá la columna h contra el rey.', 'Attack! h4-h5 will open the h-file against the king.'],
      'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3': ['f3 sujeta e4 y prepara g4: así el caballo de f6 no puede molestar.', 'f3 holds e4 and prepares g4: this way the f6 knight cannot bother us.'],
      'e4 d6 d4 Nf6 Nc3 c6 Be3': ['Contra la Pirc checa (...c6) mantenemos el mismo esquema.', 'Against the Czech Pirc (...c6) we keep the same set-up.'],
      'e4 d6 d4 Nf6 Nc3 e5 Nf3': ['Contra ...e5 temprano (la «Defensa Lion») no cambiamos: desarrollamos y mantenemos la tensión.', 'Against an early ...e5 (the "Lion Defence") we do not trade: we develop and keep the tension.'],
      'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4': ['El alfil apunta a f7, el punto débil cuando las negras tardan en enrocar.', 'The bishop aims at f7, the weak point while Black is slow to castle.'],
      'e4 g6 d4 Bg7 Nc3 d6 Be3': ['Contra la Moderna, el mismo plan: Ae3, Dd2 y la idea Ah6.', 'Against the Modern, the same plan: Be3, Qd2 and the idea Bh6.'],
      'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 h4': ['Sin el caballo en f6 el empuje h4-h5 es aún más fuerte.', 'Without a knight on f6 the h4-h5 push is even stronger.'],
      'e4 g6 d4 Bg7 Nc3 c6 Be3': ['Contra ...c6 y ...d5 (Gurgenidze) también desarrollamos con Ae3, sin prisa.', 'Against ...c6 and ...d5 (Gurgenidze) we also develop with Be3, calmly.'],
    },
    lines: [
      ln('pirc-150', L('Pirc: Ataque 150 con enroque largo', 'Pirc: 150 Attack with long castling'), 'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 O-O O-O-O c6 h4 b5 f3 Qa5 Kb1', L('El plan completo: Ae3, Dd2, enroque largo y h4. Las negras contraatacan con ...b5 y ...Da5, y Rb1 pone el rey a salvo.', 'The whole plan: Be3, Qd2, long castling and h4. Black counter-attacks with ...b5 and ...Qa5, and Kb1 puts the king in safety.')),
      ln('pirc-c6', L('Pirc: ...c6 y ...b5 sin enrocar', 'Pirc: ...c6 and ...b5 without castling'), 'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 a3 Nbd7 g4 Nb6 Bd3', L('Si las negras no enrocan y atacan rápido en el flanco de dama, sujetamos con f3 y a3 y ganamos espacio con g4.', 'If Black delays castling and attacks fast on the queenside, we hold with f3 and a3 and gain space with g4.')),
      ln('czech', L('Pirc checa (3...c6)', 'Czech Pirc (3...c6)'), 'e4 d6 d4 Nf6 Nc3 c6 Be3 e5 Nf3 Nbd7 Qd2 Be7 Be2 O-O O-O', L('Con ...c6 y ...e5 las negras juegan de forma clásica. Desarrollo sólido y enroque corto: tenemos más espacio.', 'With ...c6 and ...e5 Black plays classically. Solid development and short castling: we have more space.')),
      ln('lion', L('Defensa Lion (3...e5)', 'Lion Defence (3...e5)'), 'e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4', L('Una Philidor por otro orden. Ac4 contra f7, enroque y a4 para impedir ...b5.', 'A Philidor by another move order. Bc4 against f7, castling and a4 to stop ...b5.')),
      ln('modern', L('Moderna (1...g6) con ...a6', 'Modern (1...g6) with ...a6'), 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 h4 h5 Nh3 b5 Ng5', L('Contra la Moderna atacamos con h4. Si las negras frenan con ...h5, el caballo va de h3 a g5, una casilla excelente.', 'Against the Modern we attack with h4. If Black stops it with ...h5, the knight goes from h3 to g5, an excellent square.')),
      ln('modern-c6', L('Moderna con ...c6', 'Modern with ...c6'), 'e4 g6 d4 Bg7 Nc3 c6 Be3 d6 h3 b5 Bd3 Nf6 Nf3 O-O O-O', L('Contra ...c6 y ...b5 jugamos tranquilo: h3 para que ningún alfil ni caballo negro llegue a g4, desarrollo y enroque.', 'Against ...c6 and ...b5 we play calmly: h3 so no black bishop or knight reaches g4, development and castling.')),
    ],
  },
  // ------------------------------------------------------------------ Alekhine and other rare replies to 1.e4
  {
    id: 'vs-rare-e4',
    side: 'white',
    name: L('Contra la Alekhine y defensas raras a 1.e4', 'Against the Alekhine and rare replies to 1.e4'),
    eco: 'B00 / B02–B05',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Respuestas menos comunes a 1.e4: la Alekhine (1...Cf6), la Nimzowitsch (1...Cc6), la Owen (1...b6) y la San Jorge (1...a6). Todas ceden el centro. La receta es la misma: ocuparlo con calma (d4, Cf3), desarrollarse y enrocar, sin dejarse provocar.',
        'Less common replies to 1.e4: the Alekhine (1...Nf6), the Nimzowitsch (1...Nc6), the Owen (1...b6) and the St George (1...a6). All of them give up the centre. The recipe is the same: take it calmly (d4, Nf3), develop and castle, without being provoked.',
      ),
      goals: [
        L('Contra la Alekhine: ganar espacio con e5 y d4, pero con un centro que se pueda mantener (el sistema moderno con Cf3).', 'Against the Alekhine: gain space with e5 and d4, but with a centre that can be held (the modern system with Nf3).'),
        L('Contra la Owen y la San Jorge: Ad3 defiende e4 y el centro e4-d4 se queda fuerte.', 'Against the Owen and the St George: Bd3 defends e4 and the e4-d4 centre stays strong.'),
        L('Desarrollarse antes de buscar el ataque.', 'Develop before looking for an attack.'),
      ],
      strengths: [
        L('Pocas jugadas que memorizar: desarrollo natural.', 'Few moves to memorise: natural development.'),
        L('Las blancas tienen más espacio en todas las líneas.', 'White has more space in every line.'),
      ],
      weaknesses: [
        L('Si se exagera con los peones (como el Ataque de los Cuatro Peones en la Alekhine), el centro se vuelve un blanco.', 'Overdoing the pawns (like the Four Pawns Attack in the Alekhine) makes the centre a target.'),
        L('Las negras buscan posiciones poco conocidas: hay que pensar, no recitar.', 'Black looks for little-known positions: you must think, not recite.'),
      ],
      structure: L(
        'Contra la Alekhine, peones en e5 y d4 (a veces c4); contra las demás, centro clásico e4-d4.',
        'Against the Alekhine, pawns on e5 and d4 (sometimes c4); against the others, a classical e4-d4 centre.',
      ),
    },
    notes: {
      'e4 Nf6 e5 Nd5 d4 d6 Nf3': ['El sistema moderno: desarrollamos y defendemos e5 con piezas en vez de peones.', 'The modern system: we develop and defend e5 with pieces instead of pawns.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2': ['Rompemos la clavada sin complicaciones.', 'We break the pin without complications.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4': ['Ahora sí, c4: el caballo tiene que retirarse a b6 y ganamos espacio.', 'Now c4: the knight must retreat to b6 and we gain space.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4': ['Contra el fianchetto, el alfil a c4 presiona el caballo de d5 y f7.', 'Against the fianchetto, the bishop on c4 presses the d5 knight and f7.'],
      'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bf5 Bd3': ['Ofrecemos el cambio de alfiles: el alfil de f5 es la mejor pieza de las negras.', 'We offer the bishop trade: the f5 bishop is Black\'s best piece.'],
      'e4 Nc6 Nf3': ['Contra la Nimzowitsch, Cf3 es lo más flexible: si ...e5, estamos en una partida abierta normal.', 'Against the Nimzowitsch, Nf3 is the most flexible: after ...e5 it is a normal open game.'],
      'e4 Nc6 Nf3 d6 d4': ['Centro completo. Las negras tienen una especie de Pirc con el caballo en c6.', 'The full centre. Black has a kind of Pirc with the knight on c6.'],
      'e4 b6 d4': ['Ocupamos el centro: la Owen deja e4 y d4 para nosotros.', 'We take the centre: the Owen leaves e4 and d4 to us.'],
      'e4 b6 d4 Bb7 Bd3': ['Defendemos e4 con el alfil. No hay que temer al alfil de b7 mientras e4 esté firme.', 'We defend e4 with the bishop. There is nothing to fear from the b7 bishop while e4 stands firm.'],
      'e4 a6 d4 b5 Nf3': ['Contra la San Jorge, desarrollo tranquilo. El peón de b5 puede ser atacado con a4.', 'Against the St George, calm development. The b5 pawn can be attacked with a4.'],
    },
    lines: [
      ln('alekhine', L('Alekhine: sistema moderno (4...Ag4)', 'Alekhine: modern system (4...Bg4)'), 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 Nc3 O-O Be3', L('La línea principal: Cf3 y Ae2, enroque y c4 cuando el caballo ya no puede volver al centro. Mucho espacio sin riesgo.', 'The main line: Nf3 and Be2, castling and c4 once the knight cannot come back to the centre. Lots of space without risk.')),
      ln('alekhine-dxe5', L('Alekhine: 4...Ag4 5.Ae2 dxe5', 'Alekhine: 4...Bg4 5.Be2 dxe5'), 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5 Nxe5 Bxe2 Qxe2 Nc6 Nxc6 bxc6 c4 Nb6 Be3', L('Si las negras cambian en e5, recuperamos con el caballo, cambiamos piezas y su estructura queda con peones doblados. Ojo: tras c4, Ae3 defiende el peón de d4.', 'If Black takes on e5, we recapture with the knight, trade pieces and Black is left with doubled pawns. Careful: after c4, Be3 defends the d4 pawn.')),
      ln('alekhine-g6', L('Alekhine con 4...g6', 'Alekhine with 4...g6'), 'e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4 Nb6 Bb3 Bg7 Qe2 Nc6 O-O O-O h3', L('Contra el fianchetto, Ac4-b3 y De2: mantenemos e5 con piezas y enrocamos.', 'Against the fianchetto, Bc4-b3 and Qe2: we hold e5 with pieces and castle.')),
      ln('alekhine-bf5', L('Alekhine con 4...Af5', 'Alekhine with 4...Bf5'), 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Be7 c4 Nb6 Nc3', L('Cambiamos el buen alfil negro con Ad3, enrocamos y echamos el caballo con c4.', 'We trade Black\'s good bishop with Bd3, castle and kick the knight with c4.')),
      ln('nimzowitsch', L('Nimzowitsch (1...Cc6)', 'Nimzowitsch (1...Nc6)'), 'e4 Nc6 Nf3 d6 d4 Nf6 Nc3 Bg4 Be2 e6 O-O Be7 h3 Bh5 Re1 O-O', L('Desarrollo clásico con centro e4-d4. Las negras quedan algo apretadas.', 'Classical development with an e4-d4 centre. Black is somewhat cramped.')),
      ln('owen', L('Owen (1...b6)', 'Owen (1...b6)'), 'e4 b6 d4 Bb7 Bd3 e6 c3 Nf6 Qe2 Be7 Nf3 d6 O-O Nbd7 c4 O-O Nc3', L('Ad3, c3 y De2 hacen de e4 una roca. Después, c4 y Cc3 para ganar espacio.', 'Bd3, c3 and Qe2 turn e4 into a rock. Then c4 and Nc3 to gain space.')),
      ln('st-george', L('San Jorge (1...a6)', 'St George (1...a6)'), 'e4 a6 d4 b5 Nf3 Bb7 Nbd2 e6 a4 b4 Bd3 c5 O-O', L('Defendemos e4 con Cbd2, atacamos el peón de b5 con a4 y enrocamos.', 'We defend e4 with Nbd2, attack the b5 pawn with a4 and castle.')),
    ],
  },
  // ------------------------------------------------------------------ Petrov and gambits after 2.Nf3
  {
    id: 'vs-e5-rare',
    side: 'white',
    name: L('Contra la Petrov y los gambitos tras 2.Cf3', 'Against the Petrov and the gambits after 2.Nf3'),
    eco: 'C40–C43',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Tras 1.e4 e5 2.Cf3 no todos juegan 2...Cc6. La Petrov (2...Cf6) contraataca e4; el gambito Stafford, el Elefante (2...d5), el Letón (2...f5) y la Damiano (2...f6) buscan trampas rápidas. Aprende las respuestas seguras y los golpes que castigan los errores típicos.',
        'After 1.e4 e5 2.Nf3 not everyone plays 2...Nc6. The Petrov (2...Nf6) counter-attacks e4; the Stafford Gambit, the Elephant (2...d5), the Latvian (2...f5) and the Damiano (2...f6) look for quick traps. Learn the safe answers and the blows that punish the typical mistakes.',
      ),
      goals: [
        L('Contra la Petrov: tomar en e5 y, tras ...d6, retirar el caballo a f3 antes de recuperar.', 'Against the Petrov: take on e5 and, after ...d6, retreat the knight to f3 before recapturing.'),
        L('Contra los gambitos: aceptar el material cuando es seguro y devolverlo si hace falta para desarrollarse.', 'Against the gambits: accept the material when it is safe and give it back if needed to develop.'),
        L('No caer en las trampas: en el Stafford, nada de d4 ni Cc3 sin pensar.', 'Do not fall for the traps: in the Stafford, no thoughtless d4 or Nc3.'),
      ],
      strengths: [
        L('Contra los gambitos dudosos las blancas quedan con ventaja clara.', 'Against the dubious gambits White ends up clearly better.'),
        L('Las trampas que aprendes ganan muchas partidas rápidas.', 'The traps you learn win plenty of fast games.'),
      ],
      weaknesses: [
        L('La Petrov es muy sólida: la ventaja blanca es pequeña.', 'The Petrov is very solid: White\'s edge is small.'),
        L('Hay que recordar varias respuestas distintas.', 'You have to remember several different answers.'),
      ],
      structure: L(
        'Posiciones abiertas: lo importante es el desarrollo y la seguridad del rey, más que la estructura de peones.',
        'Open positions: development and king safety matter more than the pawn structure.',
      ),
    },
    notes: {
      'e4 e5 Nf3 Nf6 Nxe5': ['Tomamos el peón. Las negras no pueden copiar: 3...Cxe4? pierde por De2.', 'We take the pawn. Black cannot copy: 3...Nxe4? loses to Qe2.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3': ['Primero el caballo atrás. Si las negras toman en e4, recuperamos con d4 y Ad3.', 'First the knight goes back. If Black takes on e4, we continue with d4 and Bd3.'],
      'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4': ['Centro y espacio. El caballo de e4 parece fuerte, pero lo atacaremos con Ad3 y c4.', 'Centre and space. The e4 knight looks strong, but we will attack it with Bd3 and c4.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2': ['¡La dama ataca el caballo, y si se retira, Cc6+ descubierto gana la dama negra!', 'The queen attacks the knight, and if it retreats, the discovered Nc6+ wins Black\'s queen!'],
      'e4 e5 Nf3 Nf6 Nxe5 Nc6': ['El gambito Stafford: las negras dan un peón para atacar rápido con trampas.', 'The Stafford Gambit: Black gives a pawn for a quick attack full of traps.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3': ['Lo más seguro: defendemos e4 y cerramos la diagonal del alfil de c5 hacia nuestro rey.', 'The safest: we defend e4 and prepare to block the c5 bishop\'s diagonal towards our king.'],
      'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2': ['Ae2 tapa la diagonal a5-e1 y prepara el enroque. Con calma estamos un peón arriba.', 'Be2 covers the a5-e1 diagonal and prepares castling. Calmly, we are a pawn up.'],
      'e4 e5 Nf3 d5 exd5': ['Contra el gambito del Elefante, tomamos: el peón de d5 molesta mucho.', 'Against the Elephant Gambit we take: the d5 pawn is very annoying for Black.'],
      'e4 e5 Nf3 d5 exd5 e4 Qe2': ['Atacamos el peón de e4 y lo clavamos contra el rey negro.', 'We attack the e4 pawn and pin it against Black\'s king.'],
      'e4 e5 Nf3 f5 Nxe5': ['Contra el gambito Letón, tomamos en e5: el caballo central es muy fuerte.', 'Against the Latvian Gambit we take on e5: the central knight is very strong.'],
      'e4 e5 Nf3 f6 Nxe5': ['¡Sacrificio! Si 3...fxe5, Dh5+ y el rey negro queda al descubierto.', 'A sacrifice! If 3...fxe5, Qh5+ and Black\'s king is exposed.'],
    },
    lines: [
      ln('petrov', L('Petrov: 3.Cxe5 d6 4.Cf3', 'Petrov: 3.Nxe5 d6 4.Nf3'), 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 c4 Nb4 Be2 O-O Nc3', L('La Petrov clásica. Recuperamos el peón, ocupamos el centro con d4 y atacamos el caballo de e4 con c4 y Cc3.', 'The classical Petrov. We win the pawn back, take the centre with d4 and attack the e4 knight with c4 and Nc3.')),
      ln('petrov-trap', L('Error común: 3...Cxe4? en la Petrov', 'Common mistake: 3...Nxe4? in the Petrov'), 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5', L('Copiar con 3...Cxe4 es un error: De2 ataca el caballo y amenaza Cc6+ descubierto. Ganamos un peón limpio.', 'Copying with 3...Nxe4 is a mistake: Qe2 attacks the knight and threatens a discovered Nc6+. We win a clean pawn.'), { trap: true }),
      ln('stafford', L('Gambito Stafford (3...Cc6)', 'Stafford Gambit (3...Nc6)'), 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 c3 Bg4 f3 Be6 d4', L('La forma segura: d3, Ae2 y c3 cierran todas las trampas. Luego f3 y d4 echan las piezas negras y nos quedamos con el peón.', 'The safe way: d3, Be2 and c3 shut every trap. Then f3 and d4 push Black\'s pieces back and we keep the pawn.')),
      ln('elephant', L('Gambito del Elefante (2...d5)', 'Elephant Gambit (2...d5)'), 'e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 d3 Qxd5 Nbd2 Nc6 dxe4', L('Contra 3...e4, De2 clava el peón y d3 lo elimina. Salimos con un peón de más.', 'Against 3...e4, Qe2 pins the pawn and d3 removes it. We come out a pawn up.')),
      ln('elephant-qxd5', L('Elefante con 3...Dxd5', 'Elephant with 3...Qxd5'), 'e4 e5 Nf3 d5 exd5 Qxd5 Nc3 Qc5 Qe2 Nc6 d4 Nxd4 Nxd4 Qxd4 Nb5', L('Si la dama recaptura, la atacamos con Cc3 y, tras los cambios, Cb5 amenaza Cxc7+.', 'If the queen recaptures, we attack it with Nc3 and, after the trades, Nb5 threatens Nxc7+.')),
      ln('latvian', L('Gambito Letón (2...f5)', 'Latvian Gambit (2...f5)'), 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 Ne3 Nf6 Bc4', L('Tomamos en e5, ocupamos el centro y desarrollamos rápido: el rey negro queda débil por el avance ...f5.', 'We take on e5, take the centre and develop fast: Black\'s king is weak after ...f5.')),
      ln('damiano', L('Error común: la Damiano (2...f6 3.Cxe5 fxe5?)', 'Common mistake: the Damiano (2...f6 3.Nxe5 fxe5?)'), 'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ g6 Qxe5+ Qe7 Qxh8 Nf6', L('2...f6 debilita al rey. Si las negras aceptan el caballo, Dh5+ y Dxe5+ ganan la torre de h8.', '2...f6 weakens the king. If Black takes the knight, Qh5+ and Qxe5+ win the h8 rook.'), { trap: true }),
    ],
  },
  // ------------------------------------------------------------------ Dutch and rare replies to 1.d4
  {
    id: 'vs-d4-rare',
    side: 'white',
    name: L('Contra la Holandesa y respuestas raras a 1.d4', 'Against the Dutch and rare replies to 1.d4'),
    eco: 'A40–A43 / A80–A99',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Contra la Holandesa (1...f5) usamos el fianchetto: g3, Ag2, Cf3, enroque y c4. El alfil de g2 apunta a la diagonal que las negras debilitan con ...f5. Además: cómo castigar el gambito Englund (1...e5), qué hacer contra la Benoni antigua (1...c5) y contra 1...b6.',
        'Against the Dutch (1...f5) we use the fianchetto: g3, Bg2, Nf3, castling and c4. The g2 bishop aims along the diagonal Black weakens with ...f5. Also: how to punish the Englund Gambit (1...e5), what to do against the Old Benoni (1...c5) and against 1...b6.',
      ),
      goals: [
        L('Contra la Holandesa: fianchetto, c4 y la ruptura e4 (o d5) para abrir el juego.', 'Against the Dutch: fianchetto, c4 and the e4 (or d5) break to open the game.'),
        L('Contra el Englund: quedarnos con el peón y no caer en la trampa de ...Db4+ y ...Dxb2.', 'Against the Englund: keep the pawn and avoid the ...Qb4+ and ...Qxb2 trap.'),
        L('Contra ...c5: avanzar d5 y ganar espacio.', 'Against ...c5: advance d5 and gain space.'),
      ],
      strengths: [
        L('El fianchetto es un sistema seguro contra todas las formas de la Holandesa.', 'The fianchetto is a safe system against every form of the Dutch.'),
        L('Las líneas raras son fáciles de castigar si conoces la idea.', 'The rare lines are easy to punish if you know the idea.'),
      ],
      weaknesses: [
        L('La Holandesa Leningrado da posiciones dinámicas: hay que conocer los planes.', 'The Leningrad Dutch gives dynamic positions: you need to know the plans.'),
        L('El orden de jugadas importa: contra el Englund, un error de una jugada cuesta la partida.', 'Move order matters: against the Englund, a one-move mistake costs the game.'),
      ],
      structure: L(
        'Contra la Holandesa, peones blancos en d4 y c4 con el alfil en g2; la casilla e4 es la clave de toda la lucha.',
        'Against the Dutch, white pawns on d4 and c4 with the bishop on g2; the e4 square is the key to the whole fight.',
      ),
    },
    notes: {
      'd4 f5 g3': ['Fianchetto: el alfil de g2 aprovechará la diagonal que ...f5 ha debilitado.', 'Fianchetto: the g2 bishop will exploit the diagonal weakened by ...f5.'],
      'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4': ['c4 gana espacio y prepara Cc3 y d5 o e4.', 'c4 gains space and prepares Nc3 and d5 or e4.'],
      'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5': ['d5 gana espacio y le quita al caballo negro las casillas c6 y e6.', 'd5 gains space and takes the c6 and e6 squares away from Black\'s knight.'],
      'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 Ne5': ['Contra el Muro de Piedra, el caballo a e5, la casilla que las negras ya no pueden controlar con peones.', 'Against the Stonewall, the knight goes to e5, the square Black can no longer control with pawns.'],
      'd4 e5 dxe5': ['Contra el gambito Englund, tomamos: el peón de más es nuestro.', 'Against the Englund Gambit we take: the extra pawn is ours.'],
      'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4': ['Defendemos e5 con el alfil.', 'We defend e5 with the bishop.'],
      'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2': ['Tapamos el jaque. Si ...Dxb2, nada de Ac3?? (...Ab4! y la trampa funciona): Cc3 es lo correcto.', 'We block the check. If ...Qxb2, no Bc3?? (...Bb4! and the trap works): Nc3 is the right move.'],
      'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3': ['¡Cc3! Ahora amenazamos Tb1 encerrando la dama negra.', 'Nc3! Now Rb1 threatens to trap Black\'s queen.'],
      'd4 c5 d5': ['Contra la Benoni antigua, avanzamos: ganamos espacio y el peón de d5 corta el juego negro.', 'Against the Old Benoni we advance: we gain space and the d5 pawn cuts Black\'s position in two.'],
      'd4 c5 d5 e5 e4': ['Centro fijo: las negras tienen poco espacio y su alfil de f8 queda pasivo.', 'A fixed centre: Black has little space and the f8 bishop is passive.'],
      'd4 b6 e4': ['Contra 1...b6 ocupamos el centro con los dos peones.', 'Against 1...b6 we take the centre with both pawns.'],
    },
    lines: [
      ln('leningrad', L('Holandesa Leningrado (...g6)', 'Leningrad Dutch (...g6)'), 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5', L('Fianchetto contra fianchetto. c4, Cc3 y d5: ganamos espacio y quitamos las casillas al caballo de b8.', 'Fianchetto against fianchetto. c4, Nc3 and d5: we gain space and take squares away from the b8 knight.')),
      ln('stonewall', L('Holandesa Muro de Piedra (...e6 y ...d5)', 'Stonewall Dutch (...e6 and ...d5)'), 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 Ne5 Nbd7 Bf4', L('El Muro de Piedra deja un agujero en e5. El caballo se instala allí y Af4 cambia el mejor alfil negro.', 'The Stonewall leaves a hole on e5. The knight settles there and Bf4 trades Black\'s best bishop.')),
      ln('classical', L('Holandesa clásica (...e6 y ...Ae7)', 'Classical Dutch (...e6 and ...Be7)'), 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3', L('Desarrollo completo y c4. Prepararemos la ruptura e4 para abrir el centro.', 'Full development and c4. We will prepare the e4 break to open the centre.')),
      ln('englund', L('Gambito Englund (1...e5)', 'Englund Gambit (1...e5)'), 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5', L('Tomamos, defendemos con Af4 y, tras ...Db4+ y ...Dxb2, la jugada correcta es Cc3. Tb1 y Cd5 ponen a la dama negra en apuros.', 'We take, defend with Bf4 and, after ...Qb4+ and ...Qxb2, the right move is Nc3. Rb1 and Nd5 put Black\'s queen in trouble.')),
      ln('old-benoni', L('Benoni antigua (1...c5 2.d5 e5)', 'Old Benoni (1...c5 2.d5 e5)'), 'd4 c5 d5 e5 e4 d6 Nc3 Nf6 Nf3 Be7 Bb5+ Nbd7 a4 O-O O-O', L('Centro cerrado y mucho espacio. Ab5+ y a4 frenan el juego negro en el flanco de dama.', 'A closed centre and lots of space. Bb5+ and a4 slow Black\'s queenside play.')),
      ln('benoni-d6', L('1...c5 2.d5 d6 y ...g6', '1...c5 2.d5 d6 and ...g6'), 'd4 c5 d5 d6 e4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O', L('Contra la Benoni con ...g6 jugamos un centro clásico con e4 y desarrollo sencillo.', 'Against the Benoni with ...g6 we play a classical centre with e4 and simple development.')),
      ln('benoni-nf6', L('1...c5 2.d5 Cf6', '1...c5 2.d5 Nf6'), 'd4 c5 d5 Nf6 Nc3 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O', L('Sin c4 evitamos el gambito Benko: Cc3 y e4 dan un centro clásico, como contra 2...d6.', 'Without c4 we avoid the Benko Gambit: Nc3 and e4 give a classical centre, as against 2...d6.')),
      ln('horwitz', L('1...e6 con esquema Londres', '1...e6 with a London set-up'), 'd4 e6 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 d5 Nbd2 Bd6 Bg3 O-O Bd3', L('1...e6 suele transponer a otras aperturas. Con Cf3, Af4, e3 y c3 tenemos un sistema sólido que sirve contra casi todo.', '1...e6 usually transposes to other openings. With Nf3, Bf4, e3 and c3 we have a solid system that works against almost anything.')),
      ln('english-def', L('1...b6 (Defensa Inglesa)', '1...b6 (English Defence)'), 'd4 b6 e4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7 O-O', L('Centro con e4 y d4, Ad3 y c3 para sujetarlo. Como en la Owen, e4 es nuestra roca.', 'Centre with e4 and d4, Bd3 and c3 to hold it. As in the Owen, e4 is our rock.')),
    ],
  },
];

export const VS_BLACK: CourseData[] = [
  // ------------------------------------------------------------------ against the flank openings
  {
    id: 'vs-flank',
    side: 'black',
    name: L('Contra la Inglesa, la Réti y aperturas de flanco', 'Against the English, the Réti and flank openings'),
    eco: 'A01–A29',
    families: [],
    level: 2,
    ideas: [],
    theory: {
      summary: L(
        'Cuando las blancas no empiezan con e4 ni d4, ocupamos nosotros el centro. Contra la Inglesa (1.c4) jugamos 1...e5, una Siciliana con un tiempo menos pero sana. Contra la Réti (1.Cf3) y 1.g3, 1...d5 con ...c6 y ...Ag4. Contra 1.b3 y 1.f4, centro con ...e5 o ...d5 y desarrollo rápido.',
        'When White does not start with e4 or d4, we take the centre ourselves. Against the English (1.c4) we play 1...e5, a Sicilian a tempo down but sound. Against the Réti (1.Nf3) and 1.g3, 1...d5 with ...c6 and ...Bg4. Against 1.b3 and 1.f4, a centre with ...e5 or ...d5 and quick development.',
      ),
      goals: [
        L('Ocupar el centro con peones: si las blancas no lo hacen, lo hacemos nosotros.', 'Take the centre with pawns: if White does not, we do.'),
        L('Contra la Inglesa, el caballo a d5 y luego a b6, desarrollo con ...Ae7 y enroque.', 'Against the English, the knight to d5 and then b6, development with ...Be7 and castling.'),
        L('Contra la Réti, el triángulo c6-d5 y el alfil fuera (...Ag4) antes de ...e6.', 'Against the Réti, the c6-d5 triangle and the bishop out (...Bg4) before ...e6.'),
      ],
      strengths: [
        L('Planes claros y clásicos contra aperturas que buscan sacarte de la teoría.', 'Clear, classical plans against openings that try to take you out of theory.'),
        L('Mucho espacio central para las negras.', 'Plenty of central space for Black.'),
      ],
      weaknesses: [
        L('Las blancas juegan con un tiempo más: hay que respetar su presión en la gran diagonal.', 'White is a tempo up: respect the pressure on the long diagonal.'),
        L('Un centro grande también se puede atacar: no lo adelantes sin apoyo.', 'A big centre can also be attacked: do not push it without support.'),
      ],
      structure: L(
        'Contra la Inglesa, peón negro en e5 contra c4 blanco (estructura de Siciliana al revés). Contra la Réti, peones negros en c6 y d5, sólidos.',
        'Against the English, a black pawn on e5 against White\'s c4 (a reversed Sicilian structure). Against the Réti, black pawns on c6 and d5, solid.',
      ),
    },
    notes: {
      'c4 e5': ['Contra la Inglesa ocupamos el centro: es una Siciliana al revés.', 'Against the English we take the centre: it is a reversed Sicilian.'],
      'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5': ['La ruptura central: el peón de d5 cambia por c4 y nuestro caballo llega al centro.', 'The central break: the d5 pawn swaps for c4 and our knight reaches the centre.'],
      'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6': ['El caballo se retira a b6, lejos de la diagonal del alfil de g2.', 'The knight retreats to b6, away from the g2 bishop\'s diagonal.'],
      'c4 e5 g3 Nf6 Bg2 d5': ['Contra el fianchetto, ...d5 inmediato: centro y espacio.', 'Against the fianchetto, an immediate ...d5: centre and space.'],
      'Nf3 d5': ['Contra la Réti tomamos el centro con ...d5.', 'Against the Réti we take the centre with ...d5.'],
      'Nf3 d5 g3 Nf6 Bg2 c6': ['El triángulo c6-d5: sólido, y deja salir al alfil de c8 por f5 o g4.', 'The c6-d5 triangle: solid, and it lets the c8 bishop out via f5 or g4.'],
      'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4': ['El alfil sale antes de ...e6. Presiona el caballo de f3, que defiende e5 y d4.', 'The bishop comes out before ...e6. It presses the f3 knight, which guards e5 and d4.'],
      'Nf3 d5 c4 c6': ['Contra 2.c4, ...c6 defiende d5 como en la Eslava.', 'Against 2.c4, ...c6 defends d5 as in the Slav.'],
      'b3 e5': ['Contra la Larsen, ...e5 ocupa el centro y cierra la diagonal del alfil de b2.', 'Against the Larsen, ...e5 takes the centre and blocks the b2 bishop\'s diagonal.'],
      'b3 e5 Bb2 Nc6': ['Defendemos e5 desarrollando.', 'We defend e5 while developing.'],
      'f4 d5': ['Contra la Bird, ...d5 controla e4, la casilla clave de las blancas.', 'Against the Bird, ...d5 controls e4, White\'s key square.'],
      'f4 d5 Nf3 Nf6 e3 g6': ['Fianchetto: el alfil de g7 apunta a la diagonal que ha debilitado f4.', 'Fianchetto: the g7 bishop aims along the diagonal f4 has weakened.'],
    },
    lines: [
      ln('english-4n', L('Inglesa: cuatro caballos con g3', 'English: four knights with g3'), 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 d3 Be7 Be3 O-O a3 Re8', L('Siciliana dragón al revés: ...d5, el caballo a b6, desarrollo con ...Ae7 y enroque. Las negras tienen un centro cómodo.', 'A reversed Dragon: ...d5, the knight to b6, development with ...Be7 and castling. Black has a comfortable centre.')),
      ln('english-g3', L('Inglesa con 2.g3', 'English with 2.g3'), 'c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nf3 Nc6 O-O Nb6 d3 Be7 Nc3 Be6 a3 O-O', L('Contra el fianchetto inmediato, ...d5 y el mismo esquema: caballos a c6 y b6, ...Ae7, ...Ae6 y enroque.', 'Against the immediate fianchetto, ...d5 and the same scheme: knights to c6 and b6, ...Be7, ...Be6 and castling.')),
      ln('english-nc3-g3', L('Inglesa con 2.Cc3 y 3.g3', 'English with 2.Nc3 and 3.g3'), 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 d3 Be7 Nf3 Nc6 Be3 h6 O-O O-O', L('Igual idea con otro orden. ...h6 evita que un caballo o alfil blanco llegue a g5.', 'The same idea in another order. ...h6 keeps a white knight or bishop off g5.')),
      ln('reti-g3', L('Réti con fianchetto (2.g3)', 'Réti with a fianchetto (2.g3)'), 'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 h3 Bh5 Nbd2 e5', L('Triángulo c6-d5, el alfil a g4 y luego ...e5: las negras se quedan con el centro.', 'The c6-d5 triangle, the bishop to g4 and then ...e5: Black keeps the centre.')),
      ln('reti-c4', L('Réti con 2.c4', 'Réti with 2.c4'), 'Nf3 d5 c4 c6 e3 Nf6 Nc3 e6 d4 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7', L('Si las blancas juegan d4 se llega a una Semieslava: tomamos en c4, ...b5 gana tiempo y el alfil va a b7.', 'If White plays d4 we reach a Semi-Slav: we take on c4, ...b5 gains time and the bishop goes to b7.')),
      ln('larsen', L('Larsen (1.b3)', 'Larsen (1.b3)'), 'b3 e5 Bb2 Nc6 c4 Nge7 e3 d5 cxd5 Nxd5 a3 Bd6', L('...e5 y ...Cc6 cierran el alfil de b2; el caballo de g8 por e7 llega a d5 sin estorbar al peón de f.', '...e5 and ...Nc6 blunt the b2 bishop; the g8 knight goes via e7 to d5 without blocking the f-pawn.')),
      ln('bird', L('Bird (1.f4)', 'Bird (1.f4)'), 'f4 d5 Nf3 Nf6 e3 g6 c4 e6 Nc3 c5 cxd5 exd5 Bb5+ Nbd7 O-O Bg7', L('...d5 controla e4 y el fianchetto aprovecha la diagonal que dejó libre f4.', '...d5 controls e4 and the fianchetto exploits the diagonal left open by f4.')),
    ],
  },
];

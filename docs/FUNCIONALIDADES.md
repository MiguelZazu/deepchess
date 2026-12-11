# DeepChess: todas las funcionalidades

DeepChess es una app para analizar tus partidas y entrenar (problemas, cálculo y aperturas). Stockfish 19 se ejecuta en tu propio dispositivo, sin servidor.

## Plataformas

- **Web**: https://miguelzazu.github.io/deepchess/
  - Se puede instalar como app desde el navegador («Instalar» o «Añadir a pantalla de inicio»).
  - Funciona sin conexión.
  - Se actualiza sola cuando se publica una versión.
- **Android**: APK en las releases de GitHub.
- **Windows**: instalador y versión portable (.exe) en las releases de GitHub.
- **Idiomas**: español e inglés (Ajustes → Apariencia → Idioma). Al principio se elige según el idioma del dispositivo.
- **Diseño**:
  - En PC hay una barra lateral con tus cuentas.
  - En el móvil hay una barra superior con menú desplegable y tableros a pantalla completa.

## Inicio

- **Vincular cuentas de Chess.com y Lichess**: solo hace falta el nombre de usuario, porque se leen las partidas públicas con la API oficial. Se pueden vincular varias cuentas y desvincularlas.
- **Pegar PGN**: analiza cualquier partida copiada de otro sitio.
- **Tablero libre**: abre el tablero de análisis vacío para mover piezas y explorar.
- **Análisis recientes**: tus últimas 24 partidas analizadas, para volver a ellas al instante.

## Partidas (de cada cuenta vinculada)

- Lista de tus partidas con rival, resultado, ritmo, apertura y fecha.
- **Filtros por ritmo**: Todas, Bala, Blitz, Rápidas, Clásicas (en Lichess) y Diarias.
- **Buscador** por rival o apertura.
- **Cargar partidas anteriores**: carga mes a mes.
- **Recargar**: avisa de cuántas partidas nuevas hay («Ya estás al día» si no hay ninguna).
- **Tu precisión** en cada partida que ya hayas analizado en DeepChess.
- Enlace al perfil del jugador en Chess.com o Lichess.

## Análisis de partidas

**Revisión de partida:** Stockfish analiza todas las jugadas, con la profundidad del perfil elegido en Ajustes, y muestra:
- **Precisión** de cada jugador.
- **Clasificación de cada jugada**, con icono y color:
  - buenas: brillante, gran jugada, mejor, excelente, buena, teórica (de apertura), forzada;
  - malas: imprecisión, error, fallo (dejar escapar la ventaja), error grave.
- **Gráfico de evaluación** de toda la partida. Pulsando en él saltas a esa jugada.
- **Barra de evaluación** junto al tablero.
- **Entrenador**: una frase por jugada («Cf3 es un error. Lo mejor era…»), con mate en N cuando lo hay.
- **Flecha de la mejor jugada** y botón «Explorar la mejor línea».

**Navegación y tablero:**
- Moverte por la partida con ← → o pulsando las jugadas de la lista.
- **Explorar variantes**: mueve piezas en cualquier momento para probar otra línea. «Volver a la partida» te devuelve a la original.
- **Motor en vivo**:
  - análisis continuo de la posición, con varias líneas (número configurable);
  - profundidad y tiempo máximo;
  - flechas;
  - «Jugar esta línea».
- Girar el tablero (tecla F), copiar el FEN, reiniciar el tablero y volver a analizar.
- **Editar posición**: coloca la posición que quieras y analízala.
  - Mueve piezas arrastrándolas y quítalas sacándolas del tablero, con clic derecho o con la goma.
  - Añade piezas desde la paleta, arrastrándolas o eligiéndolas y pulsando casillas.
  - Elige el turno y los enroques (solo se permiten los posibles).
  - Botones de posición inicial, vaciar tablero y girar.
  - FEN editable y copiable.
  - Pegar un FEN (pone esa posición) o un PGN (abre la partida entera).
  - Avisa si la posición es imposible: falta un rey, peones en la primera o última fila, o el bando que no mueve está en jaque.
  - Parte de la posición que estés viendo, también en mitad de una partida.
- Las revisiones se guardan (hasta 150) para abrirlas al instante. La precisión se conserva siempre.

## Entrenamiento

### Problemas
- **8.047 problemas** de la base de datos libre de Lichess.
- **Nivel adaptativo** tipo Elo:
  - sube si aciertas a la primera;
  - baja si fallas, pides pista o ves la solución;
  - los problemas se eligen según tu nivel.
- **21 temas**: mate en 1, 2 y 3+, ataque doble, clavada, enfilada, ataque descubierto, sacrificio, pieza colgada, pieza atrapada, desviación, mate del pasillo, mate de la coz, coronación, jugada tranquila, defensa, apertura, medio juego, finales, finales de torres y finales de peones.
- **Dificultad** ajustable respecto a tu nivel.
- **Pista** en dos pasos: primero la pieza, después la jugada. También «Solución», «Repetir» y «Saltar».
- **Estadísticas**: nivel, nivel máximo, resueltos, fallados, racha y mejor racha. También puedes reiniciar el nivel.
- Problemas de varias jugadas: el rival responde y sigues hasta el final.

### Contrarreloj
- Cuatro modos:
  - **3 minutos**: 3 fallos y se acaba;
  - **5 minutos**: misma regla;
  - **Supervivencia**: sin reloj, 3 vidas;
  - **Racha**: sin reloj, un fallo y termina.
- Los problemas empiezan fáciles y se van complicando.
- Récord por modo e historial de partidas.

### Cálculo (tipo chessriddle)
- **Cálculo**: el tablero no se mueve. Calculas toda la línea, tus jugadas y las del rival, y la envías entera.
- **Visualización**: las primeras jugadas solo están escritas; las imaginas y sigues desde ahí.
- **Sin piezas**: el tablero está vacío y solo tienes la lista de piezas.
- **Evaluación**: dices quién está mejor y por cuánto, y Stockfish lo comprueba.
- Tres niveles (fácil, medio y difícil), con aciertos, racha y mejor racha por modo.

## Aperturas

### Cursos: 58 cursos y 221 variantes con explicaciones
- **Con blancas (27)**:
  - aperturas: Italiana, Española, Escocesa, Londres, Gambito de Dama, Inglesa, Catalana, Gambito de Rey, Vienesa, Réti, Ataque Indio de Rey, Trompowsky, Cuatro Caballos, Colle, Ataque Torre, Jobava, Bird, Larsen, Blackmar-Diemer, Gambito Monchess (1.d4 d5 2.e4 dxe4 3.f3) y Gambito Alien contra la Caro-Kann (con el Gambito Marciano);
  - contra defensas concretas: Siciliana (Alapin), Francesa (Avance), Caro-Kann (Avance), Escandinava, Pirc/Moderna, Alekhine y raras a 1.e4, Petrov y gambitos (Stafford, Elefante, Letón, Damiano), Holandesa y raras a 1.d4.
- **Con negras (29)**:
  - Siciliana (más Dragón, Dragón Acelerado, Sveshnikov y Taimanov), Francesa, Caro-Kann, Escandinava, India de Rey, Gambito de Dama Rehusado, Eslava/Semieslava, Nimzoindia, India de Dama/Bogoindia, Grünfeld, Holandesa, Benoni, Benko, Pirc/Moderna, Alekhine, Petrov, Gambito de Dama Aceptado, Berlinesa, Marshall, Philidor, Tarrasch, Budapest, Albin y Chigorin;
  - contra la Inglesa, la Réti y las aperturas de flanco.
- **Teoría de cada curso**: resumen, ideas clave, objetivos y planes, puntos fuertes y débiles, estructura típica y qué evita.
- **157 desvíos del rival**: qué hacer si el rival se sale de la teoría. Si un desvío acaba en otra variante del curso, se avisa con «¡Transposición!».
- **Seis formas de trabajar cada variante**:
  - **Aprender**: guiado, con la explicación de cada jugada. Si te equivocas, te corrige y te marca la buena.
  - **Practicar**: de memoria, sin ayudas (la pista cuenta como error).
  - **Entender**: preguntas «¿por qué se juega esta jugada?».
  - **Árbol**: todas las variantes del curso en forma de árbol; pulsa una rama para practicarla.
  - **Problemas de la apertura**: tácticas típicas de esa apertura.
  - **Jugar desde aquí**: sigues la partida contra Stockfish desde el final de la variante.
- **Repaso espaciado**: cada variante aprendida vuelve a salir a los 1, 3, 7, 18, 45… días. Si la fallas, vuelve a empezar.
- **Modo aleatorio (racha)**: variantes al azar de tus cursos, con racha y mejor racha.
- En la práctica, la racha y la práctica del repertorio, si juegas una jugada de teoría de otra variante (o de otro curso de tu repertorio) no cuenta como error, pero te pide la de la variante que toca: así se practican todas, no solo la favorita.
- **Más aperturas de la base de datos**: 3.865 aperturas con nombre (lichess chess-openings), para practicar sin teoría escrita.

### Mapa de aperturas
- 920 posiciones de las primeras jugadas con:
  - el porcentaje de partidas que juega cada respuesta;
  - la valoración de Stockfish;
  - el nombre de la apertura;
  - qué conviene hacer a cada bando y su estilo (sólida, agresiva, gambito…);
  - los cursos que la cubren.
- Se navega jugada a jugada o moviendo piezas en el tablero.

### Repertorio
- Eliges tus aperturas con blancas y con negras: las que tienen teoría y también las de la base de datos (con sus primeras jugadas para distinguirlas).
- **Cobertura**: qué porcentaje de las partidas reales sigue tu repertorio.
- **Huecos**: las respuestas del rival que ningún curso cubre, ordenadas por frecuencia.
- **Practicar este repertorio**: variantes al azar, con más peso para las más frecuentes.

### Tus aperturas
- Lee tus últimas partidas de Chess.com o Lichess.
- Te dice cuántas siguen un curso del catálogo y en qué jugada te saliste de la teoría («jugaste X en lugar de Y»).
- «Practicar esa rama» lleva directo a la variante.

## Ajustes

- **Motor**:
  - perfiles (Por defecto, Preciso, Profundo, Máximo) o valores a mano;
  - Stockfish 19 Lite (unos 2 MB) o Stockfish 19 completo (unos 95 MB, se descarga la primera vez);
  - hilos de CPU, memoria hash;
  - profundidad y tiempo de la revisión y del análisis en vivo;
  - número de líneas, flechas.
- **Apariencia**:
  - 12 temas (Oscuro, Medianoche, Grafito, Bosque, AMOLED, Café, Océano, Vino, Claro, Sepia, Nieve y Personalizado con tus colores);
  - color de acento, 14 tipos de letra, radio de las esquinas, paneles de cristal;
  - imagen de fondo con oscurecido;
  - idioma.
- **Tablero**:
  - 12 combinaciones de colores (Pizarra, Torneo, Madera, Azul…) o tus colores;
  - coordenadas;
  - resaltado de la última jugada (estilo e intensidad);
  - colores de las flechas e iconos de clasificación;
  - premove (mover por adelantado);
  - imagen de tablero completo o texturas de casillas subidas por ti.
- **Piezas**:
  - 31 juegos de piezas;
  - recolorear piezas (relleno y contorno de cada bando);
  - subir tus propias piezas en PNG, una a una o un juego completo.
- **Sonido**:
  - 8 tipos (Clásico, Tablero, Madera, Suave, Efectos, Piano, 8 bits y Futurista) más sonidos propios (MP3, WAV u OGG);
  - volumen, activar o desactivar.
- **Datos**:
  - borrar análisis guardados y espacio ocupado;
  - restablecer la apariencia o todos los ajustes;
  - **sincronizar con Google Drive**;
  - créditos y licencias.
- Vista previa en vivo de todos los cambios de apariencia.

## Sincronización con Google Drive

- Guarda **todo** en una carpeta oculta de tu propio Google Drive: progreso, repertorio, cuentas, ajustes, análisis guardados, imágenes y sonidos subidos.
- Solo el número de hilos del motor es propio de cada dispositivo.
- Sin servidor propio y gratis. La app solo ve sus propios archivos.
- Si usas dos dispositivos a la vez, el progreso de los dos se suma. En lo demás gana el cambio más reciente.
- Se sincroniza al abrir la app, unos segundos después de cada cambio y al cerrar. También hay un botón «Sincronizar ahora».
- Funciona en las tres versiones. En la web se inicia sesión en la página de Google, en Android con el selector de cuentas del sistema, y en Windows se abre tu navegador para iniciar sesión y vuelves a la app ya conectado.
- Política de privacidad: https://miguelzazu.github.io/deepchess/privacy.html

## Privacidad

- No hay cuentas de DeepChess, ni anuncios, ni analítica, ni cookies de seguimiento.
- Todo se guarda en tu dispositivo y, si lo activas, en tu Google Drive.

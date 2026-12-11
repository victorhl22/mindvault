# Anàlisi UX — BeSoccer

## 1. Context

BeSoccer és una aplicació mòbil i plataforma web d'informació esportiva especialitzada en futbol que ofereix marcadors en temps real, estadístiques detallades, alineacions, classificacions i notícies. Està adreçada tant a aficionats casuals que volen saber el resultat del seu equip com a seguidors intensius que consulten múltiples lligues internacionals. Personalment la faig servir per seguir resultats en directe, revisar estadístiques clau d'un partit (possessió, xuts a porta, targetes) i consultar la classificació de diferents competicions.

## 2. Model IPO

| Entrada | Procés | Sortida |
| --- | --- | --- |
| Toc sobre un partit concret al llistat principal del dia. | El sistema consulta la base de dades en temps real per recuperar el marcador actualitzat, el minut de joc, els esdeveniments (gols, targetes, canvis) i les estadístiques del matx. | Vista de detall del partit amb el marcador destacat a la capçalera, cronologia d'esdeveniments i pestanyes d'alineacions i estadístiques. |
| Escriptura del nom d'un equip o jugador a la barra de cerca (per exemple, «FC Barcelona»). | El cercador filtra i indexa coincidències dins del catàleg de clubs, futbolistes i competicions ordenant-les per rellevància. | Llista desplegable instantània amb l'escut o fotografia, nom i categoria de cada coincidència per accedir directament a la seva fitxa. |
| Toc sobre la icona de l'estrella o campana a la fitxa d'un equip. | L'aplicació desa la preferència al perfil de l'usuari, reordena la llista de competicions i subscriu el dispositiu a les notificacions *push* d'aquest club. | Canvi visual de la icona a estat actiu, fixació dels seus partits a la part superior de la pantalla d'inici i recepció d'alertes en directe. |
| Selecció d'un dia al calendari horitzontal superior o activació del filtre «En directe». | La interfície filtra la consulta de partits programats descartant els que no coincideixen amb la data o l'estat seleccionat. | Actualització immediata del llistat central mostrant únicament els enfrontaments del dia triat o els que s'estan jugant en aquell moment. |

## 3. Usabilitat segons ISO 9241-11

| Dimensió | Nota (1-5) | Justificació (un fet observable) |
| --- | --- | --- |
| Eficàcia | 5 | L'usuari completa sense errors la consulta de qualsevol marcador, alineació o classificació: cada fila de partit mostra un estat inequívoc (hora d'inici, minut en joc en verd o «Fin.» en gris) i permet accedir a totes les dades sense enllaços trencats ni ambigüitats. |
| Eficiència | 4 | Es pot consultar el resultat d'un equip favorit en 1 sol toc des de la pantalla d'inici gràcies al bloc superior d'equips fixats, tot i que l'aparició de bàners publicitaris entre lligues o a la part inferior obliga a fer desplaçament extra i provoca algun toc accidental. |
| Satisfacció | 4 | L'ús recurrent durant les jornades de lliga, la configuració granular de les alertes (només gols o inici i final) i el mode fosc redueixen la fatiga visual, penalitzada lleugerament per la presència de publicitat a la versió gratuïta. |

## 4. Tres decisions de factors humans

1. **Codificació redundant per color i text (Percepció visual i accessibilitat)**
* **Quina és:** Combinar el color verd brillant amb el minut exacte de joc (ex. `64'`) per als partits en directe, enfront del text gris estàtic per als finalitzats o l'hora per als pendents.
* **On es veu:** Al llistat general de partits de la pantalla d'inici i al marcador superior de cada fitxa de partit.
* **Per què funciona:** Aprofita el processament preatentiu del sistema visual humà fent ressaltar els partits actius sense esforç cognitiu, i garanteix la comprensió per a persones amb daltonisme en no dependre exclusivament del color sinó també d'un indicador textual (`'`, `Desc.`, `Fin.`).


2. **Agrupació jeràrquica i divulgació progressiva (*Chunking* i memòria de treball)**
* **Quina és:** Organitzar un gran volum de dades esportives en blocs desplegables per competició i en pestanyes temàtiques separades dins de cada enfrontament.
* **On es veu:** A la pantalla principal (els partits s'agrupen sota capçaleres col·lapsables per lliga i país) i dins d'un partit (pestanyes independents per a *Directe*, *Alineacions*, *Estadístiques* i *Classificació*).
* **Per què funciona:** Evita saturar la memòria de treball de l'usuari (limitada a uns 5–7 elements simultanis) mostrant primer la informació essencial i permetent aprofundir únicament en les dades que necessita consultar.


3. **Ancoratge de favorits i navegació a la zona del polze (Ergonomia física i Llei de Fitts)**
* **Quina és:** Situar la barra de navegació principal a la vora inferior de la pantalla i fixar els equips o lligues favorites a la part superior de la llista amb files d'alçada àmplia.
* **On es veu:** A la barra inferior (*Partits*, *Notícies*, *Explorar*, *Favorits*) i al bloc superior «Els meus equips» de la pantalla d'inici.
* **Per què funciona:** Redueix la distància i l'esforç motor en l'ús amb una sola mà al mòbil (segons la Llei de Fitts, els objectius més propers i amplis es seleccionen més ràpidament i amb menys errors) i elimina cerques repetitives per als equips habituals.



## 5. Què en prendré per a MindVault

1. **Jerarquia visual clara i etiquetes diferenciades a `NoteCard`:** Igual que BeSoccer separa visualment el marcador, l'estat del partit i la competició, a MindVault cada targeta de nota (`NoteCard`) mantindrà un contrast clar entre el títol (`<h3>`), una vista prèvia breu del contingut i una etiqueta visual diferenciada (`tag`), permetent identificar la categoria d'una nota d'un sol cop d'ull.
2. **Filtratge directe en un sol clic des de `NoteStats`:** Inspirant-nos en l'ancoratge de favorits i el filtre «En directe» de BeSoccer, el component `NoteStats` (que ja recompta les notes per etiqueta) podrà actuar com a selector ràpid per filtrar `NoteList` amb un únic clic sobre qualsevol etiqueta i tornar a mostrar-les totes fàcilment.
3. **Divulgació progressiva i estats buits explícits:** De la mateixa manera que BeSoccer oculta les estadístiques avançades en pestanyes secundàries i informa clarament quan no hi ha partits en una data, a MindVault mantindrem la vista principal neta sense formularis ni dades sobreres a la vista i conservarem missatges d'estat buit clars (com *«Encara no tens cap nota.»*) perquè l'usuari entengui sempre l'estat de l'aplicació.

## 6. Comparació amb OneFootball

| Criteri | BeSoccer | OneFootball |
| --- | --- | --- |
| Eficàcia (una tasca concreta) | **Tasca: cercar la mitjana de gols per partit d'un jugador concret aquesta temporada.** Completa la tasca al 100 % sense errors ni càlculs externs: dins la fitxa del jugador, l'apartat «Estadístiques» mostra una columna específica amb la ràtio exacta de gols per partit (ex. `0,85 gols/partit`) i gols cada 90 minuts. | **La mateixa tasca:** només la completa parcialment. La fitxa del jugador mostra el recompte absolut de partits jugats i gols totals, però no calcula ni ensenya la mitjana de gols per partit, obligant l'usuari a fer la divisió manualment. |
| Eficiència (la mateixa tasca: quants passos?) | **3 passos (~6 segons):** (1) toc a la icona de cerca superior; (2) escriptura del nom del jugador i toc al primer resultat; (3) toc a «Estadístiques» per llegir directament la mitjana a la primera fila. | **5 passos i càlcul mental (~18 segons):** (1) toc a «Explorar» a la barra inferior; (2) toc al quadre de cerca i escriptura del nom; (3) selecció del perfil; (4) desplaçament vertical passant notícies fins a la taula de temporada; (5) càlcul mental dividint gols entre partits. |
| Satisfacció (un fet observable) | Manté una puntuació de 4,6 estrelles a Google Play amb més de 500.000 ressenyes on els usuaris destaquen de manera recurrent la profunditat estadística i la comoditat de consultar ràtios avançades sense sortir de l'aplicació. | Tot i tenir bona nota global (4,5–4,6 estrelles), a les ressenyes d'usuaris que busquen dades es repeteixen queixes per la manca d'estadístiques detallades i per l'excés de notícies i vídeos que interrompen la consulta ràpida. |
| Un factor humà (per exemple, la visibilitat de l'estat) | **Reducció de la càrrega cognitiva extrínseca:** BeSoccer processa les dades brutes i mostra mètriques derivades (mitjanes i percentatges) en taules netes i alineades, evitant que l'usuari hagi de retenir xifres a la memòria de treball per operar-les. | **Sobrecàrrega visual i esforç mental innecessari:** barreja targetes editorials, vídeos i xifres bàsiques a la mateixa vista de perfil, i en ometre ràtios calculades trasllada a la memòria de treball de l'usuari l'operació aritmètica. |

**Conclusió:** BeSoccer guanya clarament en tots quatre criteris (eficàcia, eficiència, satisfacció i baixa càrrega cognitiva) perquè entrega la dada derivada exacta en només 3 passos sense obligar l'usuari a fer càlculs mentals ni filtrar notícies; per a MindVault me n'emporto el principi de mostrar recomptes i resums ja calculats a la interfície en una vista neta i lliure de soroll.

---

En resumen, para completar tu análisis y dejar **BeSoccer** claramente por encima de **OneFootball**:

* **Ganadora en todos los criterios:** **BeSoccer**, porque resuelve la consulta de la media de goles directamente como dato calculado en 3 toques, mientras que OneFootball solo ofrece los totales brutos mezclados con noticias y obliga al usuario a dividir mentalmente.
* **Qué te llevas para MindVault:** Entregar siempre los datos procesados y listos para leer (como los contadores por etiqueta en `NoteStats`) en una pantalla despejada, sin obligar al usuario a hacer esfuerzos mentales ni navegar entre elementos irrelevantes.
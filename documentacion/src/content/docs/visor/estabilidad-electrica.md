---
title: Estabilidad eléctrica y límites de penetración eólica
description: Cuánta generación eólica nueva admite cada subestación de alta tensión del SIN sin perder estabilidad ni seguridad, y cómo leer las capas eléctricas del visor.
sidebar:
  order: 1
  label: Capas eléctricas de estabilidad
Autor: Claudia Caro-Ruiz, Joaquín Caicedo, Silvio Andrés Salazar-Martínez y César Nieto-Londoño
Institución: UPB
Tipo: modelo
Estado: en-revision
Fecha: 2026-11-30
Revisor: "Julián Andrés Castillo G."
---

**Versión de datos:** 2026-11-23 · **Cobertura:** SIN 500 kV – 230 kV – 220 kV, Colombia · **Institución:** Universidad
Pontificia Bolivariana

Las capas de estabilidad eléctrica del visor indican cuánta generación eólica nueva puede conectarse en cada subestación
de alta tensión sin que la red pierda estabilidad de voltaje, de ángulo o de frecuencia, ni seguridad ante la salida de
líneas. El indicador central es el **límite de penetración de potencia eólica** (WPPL, _Wind Power Penetration Limit_),
expresado en MW y calculado para cada barra.

Un buen recurso de viento no basta para que un proyecto sea viable: la potencia que realmente puede entregarse depende
de la capacidad de la red para absorberla en el punto de conexión. Por eso, en lugar de un único límite para todo el
sistema, el WPPL se calcula barra por barra y se define respecto a la capacidad de generación que puede conectarse, no
como porcentaje de la demanda. Así puede combinarse con las capas de recurso eólico y con los criterios geoespaciales
del sistema multicriterio.

La metodología y los resultados para la región Caribe están en el artículo de referencia de Caro-Ruiz et al. (2026)
[[1]](#r1). Esta página describe los datos de entrada, los cálculos, las variables que se despliegan en el mapa y las
condiciones bajo las cuales deben interpretarse.

:::note[En resumen]
Para cada subestación se conecta un generador eólico virtual, se aumenta su potencia con flujos de carga AC y se
registran los límites de voltaje (P-V y Q-V), de ángulo, de frecuencia y de cargabilidad de líneas ante contingencias
N-1 y N-2. Un árbol de decisión jerárquico asigna el WPPL como el límite más restrictivo y ordena las barras según su
seguridad.
:::

## Conjuntos de datos

El análisis se construye sobre un modelo abierto del Sistema Interconectado Nacional (SIN) hecho con la herramienta
pandapower [[3]](#r3). La tabla resume los datos de entrada y su origen.

| Conjunto de datos | Contenido | Fuente | Uso en el análisis |
|---|---|---|---|
| Infraestructura eléctrica | Subestaciones, líneas, transformadores y unidades de generación de 500, 230 y 220 kV | UPME, Visor de infraestructura [[4]](#r4) | Topología y georreferenciación del modelo |
| Parámetros técnicos | R, X, G por km, corriente máxima, potencia y tensión de cortocircuito de transformadores | XM, PARATEC [[5]](#r5) | Parámetros eléctricos de líneas y transformadores |
| Demanda | Curva de demanda nacional 2025 y potencia nominal de transformadores 230/115 kV | XM / UPME, escenario de demanda media-alta | Cargas equivalentes por barra (ver [Demanda y generación](#demanda-y-generación)) |
| Generación | Capacidad instalada por planta y barra | UPME y PARATEC | Generadores existentes del caso base |
| Coordenadas | Latitud y longitud de cada subestación | UPME | Despliegue en el mapa |

### Modelo de red

La red se reconstruye por subáreas operativas, cada una con sus barras, líneas, transformadores, generadores y cargas,
sobre una red a 60 Hz con potencia base de 100 MVA. Luego las subáreas se ensamblan en una red nacional y se conectan
mediante las líneas entre áreas. El balance de potencia lo cierra una barra de referencia (_slack_), que compensa la
diferencia entre generación programada, demanda y pérdidas.

| Ámbito | Barras | Subáreas | Niveles de tensión |
|---|--:|---|---|
| Región Caribe (artículo de referencia) | 36 | Atlántico, Bolívar, Córdoba-Sucre, Cerromatoso, Guajira-Cesar-Magdalena (GCM) | 500, 230 y 220 kV |
| SIN (capas de la plataforma) | ≈ 117 | 17 subáreas definidas; las capas cubren entre 9 y 16 según el análisis | 500, 230 y 220 kV |

_Tabla 1. Ámbito del modelo. El número de barras con resultados varía por capa (ver
[Capas en la plataforma](#capas-en-la-plataforma))._

La red de 115 kV y las tensiones inferiores no se modelan: en cada interfaz 230/115 kV el transformador se reemplaza por
una carga equivalente.

### Demanda y generación

Como día representativo se eligió el 26 de febrero de 2025, cuya energía diaria fue la más cercana a la mediana de 2025
(demanda horaria mínima, mediana y máxima de 7,91, 9,93 y 10,95 GW). Se tomó la demanda de las 12:00 y se repartió entre
las cargas en proporción a la potencia nominal de cada transformador 230/115 kV:

<p class="ecuacion"><span>L<sub>i</sub> = D(h̄) · P<sub>i</sub><sup>T,nom</sup> / Σ<sub>j</sub> P<sub>j</sub><sup>T,nom</sup></span><span>(1)</span></p>

Una demanda media de 10 500 MW equivale a cerca del 78 % de la capacidad máxima de los transformadores, por lo que las
cargas se escalan con un factor por subárea: GCM 0,4; Atlántico 0,7; Bolívar 0,78; Córdoba-Sucre 0,4; Cerromatoso 0,78.
La generación se representa con la capacidad instalada de cada planta, no con un despacho económico.

### Georreferenciación

Cada barra del modelo se asocia a una subestación de la UPME, con sus coordenadas de latitud y longitud en grados
decimales (WGS84). Así cada resultado se ubica en el mapa sobre su subestación.

## Metodología

El cálculo tiene cuatro etapas (Figura 1): modelado de la red, generación de escenarios con generadores eólicos
virtuales, evaluación de indicadores de estabilidad y seguridad, y asignación del WPPL con su ranking. Los generadores
virtuales se representan como inyecciones de potencia activa (barras PQ) que se conectan una barra a la vez y se evalúan
en simulaciones sucesivas.

<figure class="diagrama">
<svg viewBox="0 0 820 230" role="img" aria-label="Flujo de la metodología en cuatro etapas">
 <defs><marker id="flecha-wppl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="sv-acc"/></marker></defs>
 <g font-size="14">
  <rect x="6" y="40" width="170" height="150" rx="8" class="sv-box"/>
  <text x="91" y="70" text-anchor="middle" font-weight="700" class="sv-t">1. Modelo de red</text>
  <text x="91" y="98" text-anchor="middle" class="sv-m">pandapower</text>
  <text x="91" y="118" text-anchor="middle" class="sv-m">datos UPME y XM</text>
  <text x="91" y="138" text-anchor="middle" class="sv-m">17 subáreas</text>
  <rect x="216" y="40" width="170" height="150" rx="8" class="sv-box"/>
  <text x="301" y="70" text-anchor="middle" font-weight="700" class="sv-t">2. Escenarios</text>
  <text x="301" y="98" text-anchor="middle" class="sv-m">generador eólico</text>
  <text x="301" y="118" text-anchor="middle" class="sv-m">virtual por barra</text>
  <text x="301" y="138" text-anchor="middle" class="sv-m">1 MW a 2400 MW</text>
  <rect x="426" y="20" width="200" height="190" rx="8" class="sv-box"/>
  <text x="526" y="48" text-anchor="middle" font-weight="700" class="sv-t">3. Indicadores</text>
  <text x="526" y="76" text-anchor="middle" class="sv-m">curvas P-V → VBPPL</text>
  <text x="526" y="98" text-anchor="middle" class="sv-m">curvas Q-V → QBPPL</text>
  <text x="526" y="120" text-anchor="middle" class="sv-m">curvas P-δ → ABPPL</text>
  <text x="526" y="142" text-anchor="middle" class="sv-m">tiempo crítico → FBPPL</text>
  <text x="526" y="164" text-anchor="middle" class="sv-m">contingencias N-1, N-2</text>
  <rect x="666" y="40" width="148" height="150" rx="8" class="sv-acc"/>
  <text x="740" y="70" text-anchor="middle" font-weight="700" class="sv-on">4. WPPL</text>
  <text x="740" y="98" text-anchor="middle" class="sv-on">árbol de decisión</text>
  <text x="740" y="118" text-anchor="middle" class="sv-on">ranking de</text>
  <text x="740" y="138" text-anchor="middle" class="sv-on">barras</text>
  <path d="M178 115H212M388 115H422M628 115H662" class="sv-l" stroke-width="2" marker-end="url(#flecha-wppl)"/>
 </g>
</svg>
<figcaption>Figura 1. Etapas del cálculo del límite de penetración eólica (WPPL). Adaptado de Caro-Ruiz et al. (2026) <a href="#r1">[1]</a>.</figcaption>
</figure>

Los resultados de cada etapa guardan los límites de cada variable, sus valores de operación y la inyección admisible por
subestación. Los indicadores no se suman con pesos: un criterio que limita no puede compensarse con un valor favorable
de otro.

### Estabilidad de voltaje: curvas P-V

En operación normal la tensión de las barras debe mantenerse entre 0,95 y 1,05 p.u. [[6]](#r6). El procedimiento es
análogo a un estudio de cargabilidad, pero el parámetro que crece es la potencia activa del generador eólico virtual y no
la demanda:

1. **Caso base.** Se fija la condición inicial con la carga, la generación y la red existentes; en las barras sin
   generación se agrega un generador ficticio de potencia despreciable.
2. **Barrido de generación.** Se aumenta la potencia con un factor λ y, tras cada flujo de carga AC, se registra la
   tensión de todas las barras.
3. **Límite.** El último punto aceptable antes de violar los límites de tensión o de perder convergencia define el
   **VBPPL** (_Voltage-Based Power Penetration Limit_) de la barra.

Para cada subárea se define una potencia de referencia P<sub>base</sub>. La potencia adicional es λ·P<sub>base</sub>, y
la máxima asociada a las restricciones de tensión es:

<p class="ecuacion"><span>P<sub>max</sub> = P<sub>base</sub> (1 + λ)</span><span>(2)</span></p>

λ es un factor de incremento, no el nivel de penetración: con P<sub>base</sub> = 650 MW y λ = 0,4, la inyección
adicional es 260 MW y la total 910 MW. En las capas de la plataforma λ va de 0 a 1 en pasos de 0,05 y P<sub>base</sub>
toma valores entre 200 y 650 MW según la subárea.

### Estabilidad de voltaje: curvas Q-V

Las curvas Q-V relacionan la tensión de una barra con la potencia reactiva que se le inyecta o absorbe [[7]](#r7). Cada
punto candidato se representa con un generador estático en una barra PQ. Los códigos de red suelen exigir a los parques
eólicos un soporte reactivo cercano al 30 % de su potencia activa (factor de potencia 0,95 en atraso o adelanto)
[[8]](#r8); para explorar el margen completo hasta el colapso, el barrido se amplía a ±75 %, es decir, de −75 a
+75 Mvar en pasos de 10 Mvar para una potencia de referencia de 100 MW.

La pendiente de la curva da la sensibilidad tensión-reactiva:

<p class="ecuacion"><span>dV/dQ ≈ (V<sub>k+1</sub> − V<sub>k</sub>) / (Q<sub>k+1</sub> − Q<sub>k</sub>)</span><span>(3)</span></p>

Las barras con mayor sensibilidad son eléctricamente más débiles y pueden requerir soporte reactivo del propio parque o
de compensación externa. El límite reactivo Q<sub>crit</sub> es la primera inyección con tensión inferior a 0,95 p.u.;
la potencia activa asociada a ese margen es el **QBPPL** (_Reactive Power-Based Power Penetration Limit_).

### Diferencia angular

Los ángulos de tensión de un flujo de carga AC determinan la transferencia de potencia activa entre barras:

<p class="ecuacion"><span>P<sub>ij</sub> = (V<sub>i</sub> V<sub>j</sub> / X<sub>ij</sub>) · sen(δ<sub>i</sub> − δ<sub>j</sub>)</span><span>(4)</span></p>

Cuando la diferencia angular se acerca a 90° la transferencia alcanza su máximo teórico y el sistema llega a su límite
estático de estabilidad. El artículo adopta un umbral operativo más conservador de 60°, y se considera deseable mantener
las diferencias cerca de 35° [[9]](#r9). Se conecta un generador virtual, se incrementa su potencia, se calcula la
diferencia angular en cada línea y se construye la curva P-δ de cada barra. La mayor inyección que mantiene todas las
diferencias bajo el umbral, con convergencia del flujo de carga, es el **ABPPL** (_Angle-Based Power Penetration
Limit_).

:::caution[Nota sobre la capa de ángulo]
Los valores de λ límite publicados en la plataforma se calcularon con una inyección base de 110 MW por barra, λ de 0 a 2
en pasos de 0,1 y el umbral teórico de 90° sobre el ángulo de la barra. Cuando el umbral no se alcanza, se reporta el λ
máximo del barrido (2,0), por lo que P<sub>max</sub> = 330 MW indica que el límite no se encontró dentro del rango
evaluado.
:::

### Estabilidad de frecuencia

Al aumentar la generación conectada por convertidores, la inercia equivalente del sistema disminuye y las excursiones de
frecuencia son más rápidas [[10]](#r10). El análisis es un tamizaje basado en inercia: compara cuán rápido se alcanza un
umbral de frecuencia tras un desbalance de potencia, según la inercia efectiva de distintas tecnologías de aerogenerador.
Se usan las ecuaciones de oscilación:

<p class="ecuacion"><span>dω/dt = (P<sub>m</sub> − P<sub>e</sub>) / 2H ,&nbsp;&nbsp; dδ/dt = ω − ω<sub>s</sub></span><span>(5)</span></p>

La inercia equivalente del sistema y la tasa de cambio de frecuencia (RoCoF) son:

<p class="ecuacion"><span>H<sub>sys</sub> = [Σ H<sub>sync,i</sub>S<sub>i</sub> + Σ H<sub>wind,j</sub>S<sub>j</sub>] / S<sub>total</sub> ,&nbsp;&nbsp; RoCoF = ΔP f<sub>s</sub> / 2H<sub>sys</sub></span><span>(6)</span></p>

Se evalúan cuatro configuraciones con coeficientes de inercia efectiva prescritos. No son constantes de fabricante:
definen casos bajo, intermedio y alto para comparar. El coeficiente se escala con la potencia de la planta,
H<sub>eff</sub> = H<sub>base</sub>·(P<sub>nom</sub>/P<sub>ref</sub>) con P<sub>ref</sub> = 10 MW, como parametrización
numérica y no como ley física.

| Configuración (etiqueta en la plataforma) | H<sub>base</sub> (s) | Descripción |
|---|--:|---|
| DFIG (80m) | 2,5 | Generador de inducción doblemente alimentado, acoplamiento electromecánico parcial |
| FullConv (120m, con sintética) | 1,5 | Convertidor completo con inercia sintética |
| Eje vertical (60m) | 0,8 | Turbina de eje vertical, menor energía cinética almacenada |
| FullConv (120m, sin sintética) | 0,5 | Convertidor completo sin control de inercia |

_Tabla 2. Coeficientes de inercia efectiva usados en el tamizaje de frecuencia._

Para cada barra, potencia nueva (20, 50, 100, 200 y 500 MW) y tecnología, se integran las ecuaciones durante 5 s. El
**tiempo de evento t<sub>c</sub>** es el primer instante en que la frecuencia baja de 59,5 Hz; si no ocurre, el primero
en que el ángulo supera π/2; si tampoco ocurre, se reporta 5,00 s (sin cruce en la ventana). Los eventos con
t<sub>c</sub> ≤ 0,2 s se clasifican como muy tempranos: el nivel de generación correspondiente define el **FBPPL**
(_Frequency-Based Power Penetration Limit_). El corte de 0,2 s es una convención del estudio, no un requisito del código
de red ni un tiempo de protección.

### Contingencias N-1 y N-2

La seguridad se evalúa por la capacidad de la red de operar sin congestión ante la salida de una (N-1) o dos (N-2)
líneas de transmisión. Para cada barra y nivel de penetración se resuelve primero el caso base y se identifica el
conjunto de líneas sobrecargadas:

<p class="ecuacion"><span>L<sub>ov</sub> = { l ∈ L | γ<sub>l</sub> &gt; 100 % }</span><span>(7)</span></p>

Las contingencias N-1 son la salida de cada línea de L<sub>ov</sub>, y las N-2 todas las combinaciones de dos de ellas.
En cada caso se recalcula el flujo de carga y se registran tensión, ángulo, un indicador simplificado de frecuencia,
cargabilidad de líneas y formación de islas. El artículo evalúa penetraciones de 200, 600, 1200 y 2400 MW. Cada
indicador se clasifica así:

| Indicador (promedio de la red) | 🟢 Verde | 🟡 Amarillo | 🔴 Rojo |
|---|---|---|---|
| Voltaje (p.u.) | 0,95 a 1,05 | 0,90 a 1,10 | fuera de 0,90 a 1,10 |
| Ángulo (°) | \|θ\| < 30 | \|θ\| < 45 | \|θ\| ≥ 45 |
| Frecuencia (Hz) | 59,8 a 60,2 | 59,5 a 60,5 | fuera de 59,5 a 60,5 |
| Carga de líneas (%) | < 80 | < 100 | ≥ 100 |

_Tabla 3. Clasificación de los indicadores de contingencia. La frecuencia es un indicador de severidad:
f = 60 − 0,01·(ΣP<sub>gen</sub> − ΣP<sub>carga</sub>)._

Las salidas de transformadores, disparos de generación, fallas en barras y eventos en cascada están fuera del alcance de
esta capa, por lo que no constituye una evaluación exhaustiva de seguridad N-1/N-2.

### Asignación del WPPL y ranking de barras

El WPPL de cada barra se obtiene con el árbol de decisión de la Figura 2, que evalúa en orden la respuesta de frecuencia
y la estabilidad de voltaje. El resultado corresponde al límite más restrictivo alcanzado:

<p class="ecuacion"><span>WPPL = min { FBPPL, VBPPL, QBPPL }</span><span>(8)</span></p>

<figure class="diagrama">
<svg viewBox="0 0 820 300" role="img" aria-label="Árbol de decisión para asignar el WPPL">
 <g font-size="14">
  <rect x="30" y="20" width="230" height="64" rx="8" class="sv-box"/>
  <text x="145" y="47" text-anchor="middle" font-weight="700" class="sv-t">¿t<tspan baseline-shift="sub" font-size="10">c</tspan> &gt; 0,2 s?</text>
  <text x="145" y="68" text-anchor="middle" class="sv-m">respuesta de frecuencia</text>
  <rect x="30" y="200" width="230" height="56" rx="8" class="sv-acc"/>
  <text x="145" y="233" text-anchor="middle" font-weight="700" class="sv-on">WPPL = FBPPL</text>
  <path d="M145 86V196" class="sv-l" stroke-width="2"/><text x="155" y="150" class="sv-m">No</text>
  <rect x="320" y="20" width="230" height="64" rx="8" class="sv-box"/>
  <text x="435" y="47" text-anchor="middle" font-weight="700" class="sv-t">¿V insensible a Q?</text>
  <text x="435" y="68" text-anchor="middle" class="sv-m">sensibilidad Q-V</text>
  <path d="M262 52H316" class="sv-l" stroke-width="2"/><text x="275" y="44" class="sv-m">Sí</text>
  <rect x="320" y="200" width="230" height="56" rx="8" class="sv-acc"/>
  <text x="435" y="233" text-anchor="middle" font-weight="700" class="sv-on">WPPL = VBPPL</text>
  <path d="M435 86V196" class="sv-l" stroke-width="2"/><text x="445" y="150" class="sv-m">Sí</text>
  <rect x="590" y="20" width="210" height="64" rx="8" class="sv-box"/>
  <text x="695" y="47" text-anchor="middle" font-weight="700" class="sv-t">¿Se alcanza el límite</text>
  <text x="695" y="68" text-anchor="middle" font-weight="700" class="sv-t">con compensación Q?</text>
  <path d="M552 52H586" class="sv-l" stroke-width="2"/><text x="556" y="44" class="sv-m">No</text>
  <rect x="590" y="200" width="210" height="56" rx="8" class="sv-acc"/>
  <text x="695" y="233" text-anchor="middle" font-weight="700" class="sv-on">WPPL = QBPPL</text>
  <path d="M695 86V196" class="sv-l" stroke-width="2"/><text x="705" y="150" class="sv-m">Sí</text>
  <path d="M640 86 Q 600 150 552 215" class="sv-l" stroke-width="1.5" stroke-dasharray="5 4"/><text x="560" y="160" class="sv-m">No</text>
 </g>
</svg>
<figcaption>Figura 2. Árbol de decisión para asignar el WPPL según el criterio que gobierna en cada barra. Adaptado de <a href="#r1">[1]</a>.</figcaption>
</figure>

Con el WPPL asignado, las barras se ordenan en dos niveles. El ranking es ordinal y no reemplaza al WPPL: una barra con
un WPPL alto puede quedar más abajo si sus márgenes de seguridad son menores.

| Nivel | Categoría | Condición |
|---|---|---|
| Primario | Lista 1, seguridad alta | Mantiene márgenes aceptables ante contingencias N-2 |
| Primario | Lista 2, seguridad media | Falla N-2 pero mantiene márgenes ante N-1 |
| Primario | Lista 3, seguridad baja | Falla N-1 pero mantiene márgenes en el caso base; las barras que fallan el caso base se excluyen |
| Secundario | Nivel 1 | Margen de estabilidad de frecuencia aceptable |
| Secundario | Nivel 2 | Sin margen de frecuencia, pero con margen de potencia reactiva aceptable |
| Secundario | Nivel 3 | Falla ambos márgenes |

_Tabla 4. Ranking jerárquico de barras. Dentro de una misma categoría, dV/dQ se usa como criterio secundario._

## Capas en la plataforma

Cada registro de una capa es una barra (subestación) con su ubicación; al seleccionar una subestación en el mapa se
muestran las variables de su capa.

| Capa | Variable desplegada | Unidad | Dimensiones | Barras | Registros |
|---|---|---|---|--:|--:|
| Estabilidad de frecuencia | Tiempo crítico t<sub>c</sub> | s | penetración (20 a 500 MW) × tecnología (4) | 116 | 2060 |
| Estabilidad de ángulo | λ límite, P<sub>max</sub> y margen λ_delta | –, MW, – | una fila por barra | 102 | 105 |
| Estabilidad de voltaje Q-V | V(Q), Q límite, dV/dQ, indicador de vulnerabilidad | p.u., Mvar, p.u./Mvar | Q de −75 a +75 Mvar | ≈ 70 | 1120 |
| Estabilidad de voltaje P-V | V(λ) y margen de voltaje λ_g | p.u., – | λ de 0 a 1 por barra | 77 | 1638 |
| Análisis de contingencias | Voltaje, ángulo, frecuencia y carga de líneas, con su clase de color | p.u., °, Hz, % | caso (Base, N-1, N-2) × penetración | 117 | 2050 |

_Tabla 5. Capas de estabilidad y su cobertura en la versión 2026-11-23._

### Cómo leer cada capa

**Frecuencia.** Un t<sub>c</sub> menor indica que el umbral de 59,5 Hz se cruza antes: mayor vulnerabilidad. Valores
≤ 0,2 s marcan eventos muy tempranos; 5,00 s indica que no hubo cruce en la ventana de 5 s. En los mapas de calor se usa
rojo para t<sub>c</sub> < 0,5 s, amarillo para t<sub>c</sub> < 1,5 s y verde en otro caso.

**Ángulo.** P<sub>max</sub> = P<sub>base</sub>(1 + λ límite) es la potencia máxima integrable antes del límite angular
dentro del barrido evaluado.

**Voltaje Q-V.** dV/dQ describe cuánto cambia la tensión con la potencia reactiva en el estado evaluado; un valor mayor
señala una barra más sensible, pero por sí solo no implica un WPPL mayor o menor.

**Voltaje P-V.** La curva muestra la tensión de la barra a medida que crece la generación; cuando cruza 0,95 o 1,05 p.u.
se alcanza el VBPPL.

**Contingencias.** Cada caso conserva su clasificación 🟢 verde, 🟡 amarilla o 🔴 roja por indicador. Es un mapa de
vulnerabilidad: los valores fuera de rango se conservan intencionalmente porque revelan los límites de la red, no
condiciones esperadas de operación.

## Resultados para la región Caribe

La aplicación completa del árbol de decisión está publicada para las 32 barras evaluadas de la región Caribe
[[1]](#r1). Las conclusiones principales por subárea son:

| Subárea | Comportamiento | WPPL típico |
|---|---|---|
| Atlántico | Mayor capacidad de integración, por el soporte reactivo local y una red mallada | hasta 1200 MW |
| Bolívar | Menor desempeño de seguridad; Cartagena es zona propensa a congestión | hasta 1300 MW en barras seleccionadas |
| Córdoba-Sucre | Mayor resiliencia ante N-2 gracias a la red de 500 kV y al respaldo hidráulico de Urrá; márgenes de voltaje bajos (λ = 0,1 en Montería) | < 20 a 400 MW |
| GCM | Capacidad intermedia; el gran recurso de La Guajira queda limitado por los corredores de transmisión | 265 a 540 MW |
| Cerromatoso | Limitada por la seguridad ante contingencias | 700 MW |

_Tabla 6. Síntesis de resultados por subárea [[1]](#r1)._

Con 1200 MW de penetración la carga media de las líneas pasa de 67 % en el caso base a 89 % con N-1, y con N-2 las
sobrecargas se generalizan: para niveles altos de penetración la seguridad de transmisión, más que la tensión en régimen
permanente, es el factor que limita.

### WPPL y ranking por barra

La columna t<sub>c</sub> lleva el color de los mapas de calor: 🔴 ≤ 0,2 s, 🟡 < 1,5 s, 🟢 en otro caso.

| Rango | Barra | Contingencia | Margen de seguridad (%) | dV/dQ | t<sub>c</sub> (s) | WPPL (MW) |
|--:|---|---|--:|--:|--:|--:|
| 1 | Fundación 220 kV | N-2 | 100 | 2,19e-4 | 🟡 0,83 | **189** |
| 2 | Montería 230 kV | N-2 | 98,6 | 5,3e-4 | 🟢 5,00 | **220** |
| 3 | Urabá 230 kV | N-2 | 97,7 | 4,54e-4 | 🟡 0,53 | **33,3** |
| 4 | Urrá 230 kV | N-2 | 97,7 | 0 | 🔴 0,07 | **< 20** |
| 5 | Sahagún 500 kV | N-2 | 93,7 | 0 | 🔴 0,12 | **< 20** |
| 6 | Tolúviejo 230 kV | N-2 | 93 | 5,5e-4 | 🟢 5,00 | **290** |
| 7 | Santa Marta 220 kV | N-2 | 85,1 | 0 | 🔴 0,17 | **< 20** |
| 8 | Nueva Cuestecitas 220 kV | N-2 | 83,4 | 1,1e-4 | 🟢 5,00 | **540** |
| 9 | Termocol 220 kV | N-2 | 82,9 | 0 | 🟡 0,66 | **540** |
| 10 | Cuestecitas 220 kV | N-2 | 80,6 | 2,0e-4 | 🟡 0,46 | **418,15** |
| 11 | Nva. Barranquilla 220 kV | N-2 | 73,6 | 2,49e-5 | 🟡 0,49 | **1200** |
| 12 | Tebsa 220 kV | N-2 | 69,9 | 0 | 🔴 0,04 | **< 20** |
| 13 | Caracolí 220 kV | N-2 | 69,6 | 0 | 🟡 0,46 | **1200** |
| 14 | El Río 220 kV | N-2 | 64,1 | 2,05e-5 | 🟢 5,00 | **1200** |
| 15 | Cartagena 220 kV | N-2 | 45,7 | 0 | 🟡 0,85 | **1300** |
| 16 | Ternera 220 kV | N-2 | 15,9 | 1,54e-5 | 🟡 0,32 | **1300** |
| 17 | Termocandelaria 220 kV | N-2 | 0 | 0 | 🔴 0,07 | **< 20** |
| 18 | Sabanalarga 220 kV | N-1 | 100 | 3,64e-5 | 🟡 0,36 | **750** |
| 19 | Sabanalarga 500 kV | N-1 | 100 | 1,14e-5 | 🟢 5,00 | **1200** |
| 20 | La Loma 500 kV | N-1 | 95,2 | 1,0e-4 | 🟡 0,60 | **540** |
| 21 | Chinú 230 kV | N-1 | 94,6 | 2,2e-4 | 🟢 5,00 | **400** |
| 22 | Chinú 500 kV | N-1 | 94,7 | 0 | 🟡 0,22 | **400** |
| 23 | Río Córdoba 220 kV | N-1 | 88,5 | 1,7e-4 | 🟡 0,22 | **540** |
| 24 | San Juan (GEB) 220 kV | Base | 100 | 1,0e-4 | 🟡 0,73 | **265** |
| 25 | Cerromatoso 230 kV | Base | 100 | 0 | 🟢 5,00 | **700** |
| 26 | Cerromatoso 500 kV | Base | 100 | 0 | 🟡 0,40 | **700** |
| 27 | El Copey 500 kV | Base | 95,3 | 0 | 🔴 0,08 | **< 20** |
| 28 | Martillo 500 kV | Base | 94,9 | 0 | 🟡 0,22 | **1200** |
| 29 | Bolívar 500 kV | Base | 93,3 | 0 | 🟡 0,25 | **1300** |
| 30 | Bolívar 230 kV | Base | 92,8 | 5,1e-5 | 🟡 0,49 | **1300** |
| 31 | Valledupar 220 kV | Base | 90,8 | 4,4e-4 | 🟡 0,73 | **459** |
| 32 | Termoflores 220 kV | Base | 67,3 | 0 | 🔴 0,14 | **< 20** |

_Tabla 7. Evaluación multicriterio de estabilidad por barra [[1]](#r1). «< 20» es una cota superior: la menor inyección
evaluada (20 MW) no cumplió el corte de 0,2 s._

## Limitaciones y uso apropiado

- Los valores son estimaciones de tamizaje para la condición de operación descrita: distribución de carga, generación
  programada, consignas de tensión, intercambios y respuesta de la barra slack se mantienen fijos en cada barrido. No se
  hizo redespacho ni flujo óptimo.
- No se cuantificó la sensibilidad a otros niveles de carga, despachos o disponibilidad de equipos, ni al corte de 0,2 s.
- El modelo de frecuencia omite amortiguamiento, control primario, dinámica de convertidores, PLL, límites de corriente
  y lógica de _fault-ride-through_. Sus resultados comparan tecnologías y no son trayectorias de frecuencia validadas ni
  tiempos críticos de despeje de falla.
- El orden DFIG > FullConv con inercia sintética > eje vertical > FullConv sin inercia se deriva de los coeficientes
  prescritos y no es un ranking universal de tecnologías.
- Las contingencias consideran solo salidas de líneas sobrecargadas.
- Los resultados no reemplazan los estudios de conexión ni las capacidades indicativas por barra que publica la UPME
  [[11]](#r11), que sirven como contexto de planeación y no como validación numérica directa.

## Créditos y cita

Análisis desarrollado por el Grupo de Energía y Termodinámica de la Escuela de Ingenierías de la Universidad Pontificia
Bolivariana, Medellín: Claudia Caro-Ruiz, Joaquín Caicedo, Silvio Andrés Salazar-Martínez y César Nieto-Londoño.

Financiado por el proyecto «Fortalecimiento de capacidades nacionales para el aprovechamiento de las FNCE mediante el
desarrollo y uso de una plataforma tecnológica multicriterio para apoyar una transición energética justa» (código
1210-951-110321), del Ministerio de Ciencia, Tecnología e Innovación y la Agencia Nacional de Hidrocarburos,
convocatoria 951-2024, contrato 049-2025.

:::note[Cómo citar]
Caro-Ruiz, C., Caicedo, J., Salazar-Martínez, S. A. y Nieto-Londoño, C. (2026). Wind Power Penetration Limits of the
Colombian Caribbean Transmission System (220 kV – 230 kV – 500 kV) for Stability Assessment and Planning. Manuscrito
enviado a _Energies_.
:::

## Referencias

<ol class="referencias">
<li id="r1">Caro-Ruiz, C.; Caicedo, J.; Salazar-Martínez, S. A.; Nieto-Londoño, C. Wind Power Penetration Limits of the Colombian Caribbean Transmission System (220 kV – 230 kV – 500 kV) for Stability Assessment and Planning. Manuscrito enviado a <i>Energies</i>, versión del 24 de septiembre de 2026.</li>
<li id="r2">Informe técnico de análisis del sistema eléctrico colombiano para la integración de FNCER 500 kV – 230 kV. Parte C1: análisis de estabilidad y contingencias para la región Caribe. UPB, 2026.</li>
<li id="r3">Thurner, L. et al. Pandapower—An Open-Source Python Tool for Convenient Modeling, Analysis, and Optimization of Electric Power Systems. <i>IEEE Trans. Power Syst.</i> 2018, 33, 6510–6521. <a href="https://doi.org/10.1109/TPWRS.2018.2829021">doi:10.1109/TPWRS.2018.2829021</a></li>
<li id="r4">Unidad de Planeación Minero Energética (UPME). Visor de infraestructura de energía e hidrocarburos. <a href="https://sig.upme.gov.co/visorinfraestructura/">sig.upme.gov.co</a></li>
<li id="r5">XM Compañía de Expertos en Mercados. PARATEC. <a href="https://paratec.xm.com.co">paratec.xm.com.co</a></li>
<li id="r6">IEC 60038:2009 Standard Voltages; NTC-IEC 60038: Tensiones normalizadas, 2010.</li>
<li id="r7">Taylor, C.; Balu, N.; Maratukulam, D. <i>Power System Voltage Stability</i>. McGraw-Hill, 1994.</li>
<li id="r8">Zhang, Y.; Kumar, P.; Hernández, J. Reactive Power Capability of Wind Power Plants: Grid Code Requirements and Technical Solutions. <i>Renew. Sustain. Energy Rev.</i> 2026, 232, 116833.</li>
<li id="r9">Rafael, C. B. Determinación de límites de transmisión en sistemas eléctricos de potencia. <i>Ingeniería, Investigación y Tecnología</i> 2014, 15, 271–286.</li>
<li id="r10">Hatziargyriou, N. et al. Definition and Classification of Power System Stability – Revisited &amp; Extended. <i>IEEE Trans. Power Syst.</i> 2021, 36, 3271–3281. <a href="https://doi.org/10.1109/TPWRS.2020.3041774">doi:10.1109/TPWRS.2020.3041774</a></li>
<li id="r11">UPME. Circular Externa 000092 de 2026: capacidades por barra indicativas de las subestaciones del SIN para 2026 y 2027.</li>
</ol>

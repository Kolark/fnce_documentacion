---
title: Sistema eléctrico colombiano
description: Del embalse y el parque eólico hasta el usuario. Etapas, regulación, mercado, Sistema de Transmisión Nacional, operación segura y límites de penetración eólica, con los parámetros PARATEC de XM.
sidebar:
  order: 1
Tipo: referencia
Estado: en-revision
Fecha: 2026-12-01
---

Del embalse y el parque eólico hasta el usuario: etapas, regulación, mercado, Sistema de Transmisión Nacional, operación
segura y límites de penetración eólica. Es la base técnica de la plataforma eólica, construida con los parámetros
PARATEC de XM.

| Etapa | Tensión | Qué hace |
|---|---|---|
| **Generación** | 13,8–18 kV en bornes, elevada a 230/500 kV | Centrales hidráulicas, térmicas, solares y eólicas convierten energía primaria en eléctrica. |
| **Transmisión** | STN ≥ 220 kV: 220, 230 y 500 kV | Transporta grandes bloques de energía entre regiones y conecta el sistema con Ecuador y Venezuela. |
| **Distribución** | STR 57,5 a < 220 kV · SDL < 57,5 kV | Los operadores de red llevan la energía de las subestaciones del STN hasta cada barrio e industria. |
| **Comercialización** | Usuario regulado y no regulado | Compra energía en el mercado mayorista y la vende al usuario final con la factura del servicio. |

| Cifra | Valor |
|---|--:|
| Kilómetros de circuitos del STN | 18.461 km |
| Circuitos a 220–500 kV | 271 |
| Kilómetros a 500 kV | 4.532 km |
| Subestaciones del STN | 134 |
| Transformación de generación | 25,9 GVA |
| Solar registrada | 3,24 GW (262 plantas) |

_Cifras calculadas a partir de los archivos PARATEC de XM (líneas al 27-11-2025; subestaciones, compensación y FACTS
al 13-01-2026; plantas solares al 25-02-2026) [[1]](#r1). Circuitos en operación o pruebas con nombre registrado._

## 1. Un sistema de energía eléctrica tiene cuatro eslabones

Un sistema de potencia convierte, transporta y entrega energía en el mismo instante en que se consume: la electricidad
casi no se almacena, de modo que la generación debe seguir a la demanda segundo a segundo [[22]](#r22)[[24]](#r24). En
Colombia la Ley 143 de 1994 separó las actividades de generación, transmisión, distribución y comercialización, y la
Ley 142 las definió como servicio público domiciliario [[3]](#r3)[[4]](#r4).

### Generación

Los generadores síncronos de las centrales hidráulicas y térmicas operan a 13,8–18 kV y se conectan a la red por
transformadores elevadores. Las plantas solares y eólicas se conectan mediante inversores electrónicos. Según PARATEC,
la capacidad nominal de los transformadores de generación registrados suma 25.914 MVA, con Antioquia como la subárea
de mayor concentración (Hidroituango, San Carlos, Guatapé, Porce) [[1]](#r1).

### Transmisión

El Sistema de Transmisión Nacional (STN) agrupa los activos a 220 kV o más. Lo opera en tiempo real el Centro Nacional
de Despacho (CND) de XM y sus activos pertenecen a transmisores nacionales como ISA Intercolombia, Transelca, Enlaza
(GEB), EPM y Celsia [[1]](#r1)[[13]](#r13).

### Distribución

Los Sistemas de Transmisión Regional (STR, nivel 4) y de Distribución Local (SDL, niveles 3, 2 y 1) pertenecen a los
operadores de red (OR). Su remuneración se fija con la metodología de la CREG 015 de 2018 y su operación técnica sigue
el Reglamento de Distribución (CREG 070 de 1998) [[9]](#r9)[[14]](#r14).

### Comercialización

El comercializador compra energía en el Mercado de Energía Mayorista y la vende al usuario. Al usuario regulado se le
factura con el costo unitario CU de la CREG 119 de 2007; el no regulado (demanda mayor a 0,1 MW o 55 MWh/mes) negocia
libremente [[10]](#r10)[[12]](#r12).

:::note[Plataforma eólica]
Un parque eólico participa en los cuatro eslabones: genera, necesita un punto de conexión al STN o STR, usa la red de
distribución si es pequeño y vende su energía en bolsa, por contratos o en las subastas de largo plazo.
:::

### Niveles de tensión en Colombia

| Sistema | Nivel | Rango | Tensiones típicas |
|---|---|---|---|
| **STN** | — | ≥ 220 kV | 500, 230, 220 kV |
| **STR** | 4 | 57,5 a < 220 kV | 110, 115 kV (66; 57,5) |
| SDL | 3 | 30 a < 57,5 kV | 34,5; 44 kV |
| SDL | 2 | 1 a < 30 kV | 13,2; 11,4 kV |
| SDL | 1 | < 1 kV | 120/208, 120/240 V |

_Niveles definidos por la CREG (Res. 097 de 2008 y 015 de 2018) [[14]](#r14); tensiones nominales según NTC 1340
[[21]](#r21)._

### Kilómetros de circuito por tensión

| Tensión | Circuitos | Longitud |
|---|--:|--:|
| 500 kV | 33 | 4.532 km |
| 230 kV | 167 | 11.092 km |
| 220 kV | 71 | 2.837 km |
| 115 kV | 412 | 8.887 km |
| 110 kV | 188 | 4.045 km |
| 66 kV | 28 | 324 km |

_Longitud total de circuitos registrados en PARATEC, por tensión nominal [[1]](#r1)._

## 2. La regulación separa política, planeación, regulación y operación

El marco nace de la Constitución de 1991 y de las leyes 142 y 143 de 1994, que abrieron la generación y la
comercialización a la competencia y dejaron la transmisión y la distribución como monopolios regulados con libre acceso
a la red [[3]](#r3)[[4]](#r4). La Ley 1715 de 2014 y la Ley 2099 de 2021 incorporaron las fuentes no convencionales de
energía renovable (FNCER) con incentivos tributarios y lineamientos de integración [[5]](#r5)[[6]](#r6).

### Instituciones

| Entidad | Función |
|---|---|
| **Ministerio de Minas y Energía** | Formula la política energética y expide reglamentos técnicos como el RETIE [[18]](#r18). |
| **UPME** | Planea la expansión de generación y transmisión, emite conceptos de conexión y administra convocatorias del STN y STR [[19]](#r19). |
| **CREG** | Regula tarifas, mercado y códigos técnicos: Código de Redes, Reglamento de Distribución, Cargo por Confiabilidad. |
| **SSPD** | Vigila y controla a los prestadores del servicio. |
| **XM** | Opera el SIN (CND), administra el mercado (ASIC) y liquida cuentas (LAC); publica PARATEC y Sinergox [[1]](#r1)[[2]](#r2). |
| **CNO** | Expide acuerdos técnicos de operación: protecciones, pruebas, estatismo, EDAC [[20]](#r20). |

### Normas técnicas que más usa un ingeniero del sistema

| Norma | Contenido |
|---|---|
| CREG 025 de 1995 | Código de Redes: planeamiento (criterio N-1), conexión, operación (frecuencia y tensión) y medida [[8]](#r8). |
| CREG 024 de 1995 | Reglamento comercial del Mercado de Energía Mayorista y la bolsa [[7]](#r7). |
| CREG 070 de 1998 | Reglamento de Distribución, calidad de la potencia en STR y SDL [[9]](#r9). |
| CREG 071 de 2006 | Cargo por Confiabilidad y Obligaciones de Energía Firme [[11]](#r11). |
| CREG 011 de 2009 | Remuneración de la actividad de transmisión nacional [[13]](#r13). |
| CREG 060 de 2019 | Requisitos técnicos para plantas solares y eólicas de gran escala en el STN y STR: control de potencia activa y frecuencia, potencia reactiva, tensión y huecos de tensión [[15]](#r15). |
| CREG 075 de 2021 | Asignación de capacidad de transporte a nuevos proyectos de generación [[16]](#r16). |
| CREG 174 de 2021 | Autogeneración a pequeña escala y generación distribuida [[17]](#r17). |
| RETIE | Seguridad de instalaciones: distancias, servidumbres (500 kV: 60 m; 220/230 kV: 32 m; 110/115 kV: 20 m), puesta a tierra [[18]](#r18). |

:::note[Plataforma eólica]
Para un parque en La Guajira las normas clave son la CREG 060 de 2019 (lo que el parque debe hacer ante la red), la
CREG 075 de 2021 (cómo obtiene capacidad de transporte) y el concepto de conexión de la UPME.
:::

## 3. El mercado mayorista combina bolsa, contratos y confiabilidad

El Mercado de Energía Mayorista (MEM) funciona desde 1995 [[7]](#r7). Los generadores ofertan diariamente un precio
único y su disponibilidad horaria; XM construye el despacho económico por orden de mérito y el precio de bolsa resulta
de la oferta marginal en cada hora [[2]](#r2)[[26]](#r26).

### Mecanismos

- **Bolsa (mercado spot):** transacciones horarias liquidadas a precio de bolsa; cubre las diferencias entre lo
  contratado y lo real.
- **Contratos bilaterales:** coberturas financieras de largo plazo («pague lo contratado», «pague lo demandado») y
  subastas de largo plazo con FNCER desde 2019.
- **Cargo por Confiabilidad:** remunera Obligaciones de Energía Firme (OEF) asignadas en subastas; protege a la demanda
  con el precio de escasez durante sequías como El Niño [[11]](#r11).
- **Restricciones:** la generación fuera de mérito que exige la red (seguridad, tensión, N-1) se paga con
  reconciliaciones positivas y negativas.
- **Servicios complementarios:** regulación secundaria de frecuencia (AGC), reserva, control de tensión y arranque
  autónomo.
- **Transacciones internacionales:** intercambios con Ecuador (TIE) bajo la Decisión CAN 816 de 2017 y con Venezuela.

### Lo que paga el usuario regulado

<p class="ecuacion"><span>CU = G + T + D + Cv + PR + R</span><span>(1)</span></p>

Generación, Transmisión, Distribución, Comercialización, Pérdidas y Restricciones, según la CREG 119 de 2007
[[12]](#r12).

:::note[Plataforma eólica]
La energía eólica tiene costo variable casi nulo, así que entra primero en el orden de mérito y desplaza a la oferta
marginal: más viento en bolsa tiende a bajar el precio en las horas ventosas [[31]](#r31). En La Guajira el viento es
más fuerte en la temporada seca, cuando los embalses bajan, y por eso complementa a la hidráulica en años de El Niño
[[30]](#r30).
:::

## 4. El STN se compone de subestaciones, barras, líneas y equipos de compensación

Una **subestación** es el nodo donde se conectan líneas, transformadores y generación; contiene barras, bahías de
maniobra, transformación, compensación, protección y control. Una **barra** es el conductor común de una tensión dentro
de la subestación; en el análisis de red cada barra es un nodo con tensión, ángulo e inyección de potencia activa y
reactiva [[22]](#r22)[[23]](#r23).

La **configuración** de barras define cuánta flexibilidad y confiabilidad tiene la subestación ante fallas y
mantenimientos. En el STN colombiano predomina el **interruptor y medio**; en el STR, la barra sencilla y la barra
principal con transferencia [[1]](#r1).

### Configuración de subestaciones del STN (≥ 220 kV)

| Configuración | Subestaciones |
|---|--:|
| Interruptor y medio | 32 |
| Barra principal más barra de transferencia | 10 |
| Doble barra más barra de transferencia | 8 |
| Doble barra más seccionador de bypass | 8 |
| Doble barra | 6 |
| Anillo | 6 |
| Barra sencilla | 5 |
| Sin barra | 1 |

_Subestaciones de 220, 230 y 500 kV en PARATEC con configuración registrada; 58 subestaciones no la reportan
[[1]](#r1)._

| Configuración | Cómo funciona |
|---|---|
| Barra sencilla | Simple y barata; una falla en barra saca toda la subestación. |
| Doble barra | Cada bahía elige barra; el acople permite mantenimiento sin cortes. |
| Interruptor y medio | Tres interruptores para dos circuitos; estándar del STN a 500 kV. |
| Anillo | Cada circuito entre dos interruptores; compacto y confiable. |

_Según Grainger y Stevenson y Glover et al. [[22]](#r22)[[23]](#r23)._

### Líneas de transmisión

Una línea aérea se compone de conductores (ACSR, AAAC o ACAR, en haz de 2 a 4 subconductores a 500 kV para reducir el
efecto corona), cables de guarda u OPGW para apantallamiento y comunicaciones, cadenas de aisladores, torres de celosía
y la servidumbre definida por el RETIE [[18]](#r18). Eléctricamente se representa con el modelo π: resistencia y
reactancia serie, y susceptancia capacitiva en derivación repartida en los extremos [[22]](#r22).

<p class="ecuacion"><span>Z = (R₁ + jX₁)·ℓ ,&nbsp;&nbsp; Y/2 = j·B₁·ℓ / 2 ,&nbsp;&nbsp; Z<sub>c</sub> = √(X/B) ,&nbsp;&nbsp; SIL = V² / Z<sub>c</sub></span><span>(2)</span></p>

Los parámetros PARATEC dan valores típicos de R₁, X₁ y B₁ por kilómetro. Con ellos se construye la red en pandapower.
Las líneas más largas del STN son Jamondino – Tesalia (230 kV), 263 km; Cerromatoso – Primavera (500 kV), 245 km, y La
Virginia – Nueva Esperanza (500 kV), 238 km [[1]](#r1).

| Tensión | Circuitos | I nominal típica | Capacidad térmica | SIL aprox. |
|---|--:|--:|--:|--:|
| 500 kV | 33 | 2.400 A | 2.078 MVA | 962 MW |
| 230 kV | 167 | 971 A | 387 MVA | 139 MW |
| 220 kV | 71 | 787 A | 300 MVA | 127 MW |
| 115 kV | 412 | 556 A | 111 MVA | — |

_Corriente nominal mediana por tensión según PARATEC; capacidad térmica = √3·V·I. SIL con Z<sub>c</sub> típica de
260 Ω (500 kV) y 380 Ω (230 kV), aproximado [[1]](#r1)[[23]](#r23)._

### Otros activos de la subestación

| Activo | Función | En PARATEC |
|---|---|--:|
| **Autotransformadores 500/230 kV** | Enlazan los niveles 500 y 230 kV del STN | 26 unid. · 11.430 MVA |
| **Transformadores STN/STR** | Alimentan el STR desde el STN (230/115 kV) | 155 unid. · 20.448 MVA |
| **Transformadores de generación** | Elevan la tensión de los generadores | 102 unid. a 220–500 kV |
| **Reactores de 500 kV** | Absorben los reactivos de las líneas largas | 48 unid. · 3.628 MVAr |
| **Reactores de 230 kV** | Control de sobretensiones en demanda baja | 14 unid. · 312 MVAr |
| **Condensadores ≥ 220 kV** | Soporte de tensión en demanda alta | 16 bancos · 877 MVAr |
| **Condensadores STR** | Soporte de tensión regional | 36 bancos · 901 MVAr |
| **SVC y STATCOM** | Control dinámico de tensión (Chinú, Tunal, Bacatá, Caño Limón) | 3 SVC · 1 STATCOM |
| **SSSC (FACTS serie)** | Controlan el flujo en líneas del Caribe y Antioquia | 22 módulos |
| **Barras** | Capacidad de cortocircuito de diseño en el STN | mediana 40 kA (12,5–63 kA) |

_Conteos y capacidades de los archivos PARATEC de transformadores, reactores, condensadores y FACTS [[1]](#r1). Además
existen interruptores, seccionadores, transformadores de corriente y tensión, pararrayos, protecciones (21, 87, 50/51,
67N), sistemas de control IEC 61850, malla de puesta a tierra, servicios auxiliares y unidades PMU de supervisión de
XM._

## 5. El flujo de potencia resuelve tensiones y ángulos en cada barra

El flujo de potencia (o de carga) calcula el estado estacionario de la red: dadas la generación, la demanda y la
topología, obtiene la magnitud y el ángulo de la tensión en cada barra, y de ahí los flujos y pérdidas en cada elemento
[[22]](#r22)[[23]](#r23). Es la base de la planeación de la UPME, de los estudios de conexión y del análisis de
seguridad que hace XM antes de cada despacho.

### Variables y tipos de barra

| Barra | Datos conocidos | Incógnitas | Ejemplo |
|---|---|---|---|
| **Slack** | \|V\|, θ = 0 | P, Q | Gran central de referencia |
| **PV** | P, \|V\| | Q, θ | Generador con regulador de tensión |
| **PQ** | P, Q | \|V\|, θ | Subestación de carga, parque eólico en control de factor de potencia |

<p class="ecuacion"><span>P<sub>i</sub> = Σ<sub>k</sub> |V<sub>i</sub>||V<sub>k</sub>| (G<sub>ik</sub> cos θ<sub>ik</sub> + B<sub>ik</sub> sen θ<sub>ik</sub>) ,&nbsp;&nbsp; Q<sub>i</sub> = Σ<sub>k</sub> |V<sub>i</sub>||V<sub>k</sub>| (G<sub>ik</sub> sen θ<sub>ik</sub> − B<sub>ik</sub> cos θ<sub>ik</sub>)</span><span>(3)</span></p>

Las ecuaciones son no lineales y se resuelven por Newton-Raphson o desacoplado rápido. El **flujo DC** linealiza con
|V| = 1 p.u. y R ≪ X: P<sub>ij</sub> ≈ (θ<sub>i</sub> − θ<sub>j</sub>)/X<sub>ij</sub>, útil para contingencias masivas
y mercados [[23]](#r23)[[26]](#r26).

Otras variables del sistema: frecuencia f (60 Hz), corriente I, potencia aparente S = √(P² + Q²), factor de potencia,
pérdidas I²R, cargabilidad (%) y nivel de cortocircuito S<sub>cc</sub>, que mide la fortaleza de la red en cada barra.

### Transferencia entre dos barras

<p class="ecuacion"><span>P = V₁·V₂·sen δ / X</span><span>(4)</span></p>

La potencia transferida crece con el ángulo δ hasta un máximo P<sub>max</sub> = V₁·V₂ / X en δ = 90°; más allá la
transferencia es inestable. Una línea más larga (mayor X) reduce la potencia máxima transferible y obliga a operar con
ángulos mayores; por eso la evacuación desde zonas lejanas como La Guajira está limitada por estabilidad, además de por
capacidad térmica [[24]](#r24). Por ejemplo, con V₁ = V₂ = 1 p.u. y X = 0,5 p.u. (base 100 MVA), P<sub>max</sub> =
2 p.u.; operando a δ = 30° se transfiere 1 p.u., con un margen del 50 % al límite.

## 6. La operación segura respeta límites térmicos, de tensión, de frecuencia y el criterio N-1

La estabilidad de un sistema de potencia se clasifica en estabilidad de ángulo del rotor, de frecuencia y de tensión, y
desde 2021 también en resonancia y estabilidad dirigida por convertidores, relevante para la generación eólica y solar
[[33]](#r33). En la operación diaria XM verifica que cada elemento quede dentro de sus límites en estado normal y ante la
salida de cualquier elemento (N-1) [[8]](#r8).

### Límites térmicos

Un conductor se calienta por I²R y por radiación solar y se enfría por convección: su temperatura máxima define la
corriente admisible y la flecha mínima frente al suelo (IEEE 738) [[27]](#r27). PARATEC registra para cada línea la
corriente nominal, el límite de emergencia y el límite térmico; en la mediana el límite de emergencia es 1,15 veces la
corriente nominal. Para transformadores registra la capacidad de emergencia: mediana 115 % durante un tiempo limitado
[[1]](#r1).

### Límites de tensión

| Nivel | Rango permitido |
|---|---|
| 500 kV | 0,90–1,05 p.u. |
| 220/230 kV | 0,90–1,10 p.u. |
| STR 110/115 kV | 0,90–1,10 p.u. |
| Distribución (NTC 1340) | 0,90–1,05 p.u. |

_Rango en estado estacionario según el Código de Redes (CREG 025 de 1995) [[8]](#r8); distribución +5 % / −10 % (NTC
1340) [[21]](#r21)._

La tensión se controla con la potencia reactiva: generadores, reactores (absorben reactivos en líneas largas y en
demanda baja), condensadores, SVC y STATCOM, y cambiadores de tomas de transformadores.

### Frecuencia

La frecuencia mide el balance instantáneo entre generación y demanda. Tras perder una unidad grande cae, primero frenada
por la inercia de las máquinas síncronas, luego detenida por la regulación primaria (estatismo) y finalmente
restablecida por el AGC. Si cae demasiado, el Esquema de Desconexión Automática de Carga (EDAC) desconecta demanda por
etapas [[20]](#r20)[[24]](#r24). La banda normal es 59,8–60,2 Hz (Código de Redes) [[8]](#r8); el primer umbral del
EDAC es del orden de 59,4 Hz (verificar el acuerdo CNO vigente).

### Contingencias y criterio N-1

El Código de Planeamiento exige que el STN soporte la salida de cualquier elemento (línea, transformador, generador)
sin sobrecargas, tensiones fuera de rango ni pérdida de estabilidad [[8]](#r8)[[19]](#r19). Cuando la red no lo cumple,
XM programa generación de seguridad fuera de mérito (restricciones) o limita intercambios entre áreas. Las contingencias
dobles (N-2) en corredores de doble circuito se estudian como eventos extremos.

| Variable | Estado normal | Tras contingencia N-1 | Norma |
|---|---|---|---|
| Cargabilidad de líneas | ≤ 100 % de I nominal | ≤ límite de emergencia por tiempo definido | CREG 025/95, PARATEC |
| Transformadores | ≤ 100 % de S nominal | ≤ capacidad de emergencia (100–180 %) | PARATEC, IEEE C57.91 |
| Tensión 500 kV | 0,90–1,05 p.u. | sin colapso; recuperación tras falla | CREG 025/95 |
| Tensión 220/230 kV | 0,90–1,10 p.u. | sin colapso; recuperación tras falla | CREG 025/95 |
| Frecuencia | 59,8–60,2 Hz | sin actuar EDAC ante falla sencilla | CREG 025/95, CNO |
| Estabilidad | amortiguamiento adecuado | estable ante falla trifásica despejada | CREG 025/95, UPME |

## 7. La penetración eólica tiene límites técnicos de red, de fortaleza y de inercia

### Tipos de energía en el SIN

| Tecnología | Conexión | Rasgo operativo | Ejemplos |
|---|---|---|---|
| **Hidráulica de embalse** | Síncrona | Gestionable, aporta inercia y regulación; depende de la hidrología | Hidroituango, Guavio, Chivor, San Carlos, Sogamoso |
| **Hidráulica a filo de agua** | Síncrona | Variable con el caudal, poca regulación | PCH y centrales menores |
| **Térmica (gas, carbón, líquidos)** | Síncrona | Firmeza en sequía, mayor costo variable y emisiones | TEBSA, Termoflores, Termocandelaria, Termoguajira, Paipa |
| **Solar fotovoltaica** | Inversor | Variable diaria, sin inercia natural | Guayepo (370 MW, 500 kV), Puerta de Oro (300 MW, 230 kV), Atlántico (180 MW, 500 kV), Guayepo III (180 MW, 500 kV) |
| **Eólica** | Inversor (tipo 3 y 4) | Variable, complementaria a la hidrología | La Guajira: Guajira I y proyectos en desarrollo |
| **Biomasa y cogeneración** | Síncrona | Gestionable, escala pequeña | Ingenios del Valle |

### Solar registrada en PARATEC por subárea

| Subárea | Capacidad |
|---|--:|
| Atlántico | 952 MW |
| Guajira-Cesar-Magdalena | 432 MW |
| Caldas-Quindío-Risaralda | 395 MW |
| Huila-Tolima | 392 MW |
| Córdoba-Sucre | 252 MW |
| Valle | 158 MW |
| Norte de Santander | 152 MW |
| Meta | 148 MW |
| Antioquia | 106 MW |
| Bolívar | 68 MW |

_262 plantas y 3.243 MW de capacidad efectiva neta: 150 en operación (1.827 MW) y 112 en pruebas (1.416 MW). Estatismo
mediano 4 % y banda muerta 30 mHz [[1]](#r1). La carpeta no incluye aún el archivo PARATEC de plantas eólicas._

### Qué limita la penetración eólica

No hay en Colombia un tope porcentual fijo de penetración eólica: el límite aparece en los estudios de conexión y
operación cuando la red deja de cumplir alguno de estos criterios [[15]](#r15)[[16]](#r16)[[29]](#r29)[[32]](#r32).

1. **Capacidad de transporte:** cargabilidad N-1 de líneas y transformadores del punto de conexión (CREG 075 de 2021).
2. **Fortaleza de red:** relación de cortocircuito SCR = S<sub>cc</sub>/P<sub>n</sub>. Con SCR < 3 la red es débil y
   aparecen problemas de control de los convertidores; con < 2, muy débil [[28]](#r28).
3. **Inercia y frecuencia:** al desplazar máquinas síncronas baja la inercia equivalente y aumentan la tasa de cambio
   de frecuencia (RoCoF) y la profundidad del nadir [[24]](#r24)[[25]](#r25).
4. **Tensión y reactivos:** capacidad reactiva y respuesta ante huecos de tensión exigidas por la CREG 060 de 2019.
5. **Flexibilidad y reservas:** rampas y error de pronóstico que la hidráulica debe cubrir [[30]](#r30).

<p class="ecuacion"><span>SCR = S<sub>cc</sub> / P<sub>eólica</sub> ,&nbsp;&nbsp; RoCoF = ΔP · f₀ / (2 · H<sub>eq</sub> · S<sub>sis</sub>) ,&nbsp;&nbsp; H<sub>eq</sub> = H<sub>sinc</sub> · (1 − p)</span><span>(5)</span></p>

Con estas relaciones se estiman dos cotas de primer orden: la eólica máxima por fortaleza de red,
P<sub>max</sub> = S<sub>cc</sub> / SCR<sub>min</sub>, y la penetración p con la que el RoCoF se mantiene bajo 1 Hz/s.
Es un modelo para el aula: H<sub>eq</sub> decrece linealmente con la penetración p de generación con inversores sin
inercia sintética, y el umbral de 1 Hz/s, típico de protecciones anti-isla, es ilustrativo. Para valores reales de
S<sub>cc</sub> se requiere un estudio de cortocircuito con la red PARATEC. Los límites calculados barra por barra están
en [Capas eléctricas de estabilidad](/visor/estabilidad-electrica/).

:::note[Plataforma eólica: el caso Guajira]
Según PARATEC, La Guajira se conecta al STN a 500 kV solo por el corredor El Copey – Nueva Cuestecitas: 2 circuitos de
218 km con 2.400 A cada uno, unos 2.078 MVA térmicos por circuito. El corredor de la subestación Colectora
(convocatoria UPME 06-2017), pensado para evacuar los primeros parques eólicos, aún no aparece en los archivos de
líneas. Por eso la penetración eólica en el norte está limitada hoy por la capacidad de transporte, la longitud del
corredor (estabilidad) y la fortaleza de red en el punto de conexión.
:::

## 8. El SIN se organiza en cinco áreas operativas y dieciocho subáreas

El Sistema Interconectado Nacional (SIN) cubre la región andina, el Caribe y parte de los Llanos; las Zonas No
Interconectadas (Amazonía, Pacífico, San Andrés) se atienden con generación local a cargo del IPSE. XM agrupa la red en
áreas y subáreas operativas para el análisis de seguridad y la definición de límites de intercambio [[2]](#r2).

| Área | Subáreas |
|---|---|
| **Caribe** | Atlántico, Bolívar, Guajira-Cesar-Magdalena, Córdoba-Sucre, Cerromatoso |
| **Antioquia** | Antioquia (incluye Chocó) |
| **Nordeste** | Santander, Norte de Santander, Boyacá-Casanare, Arauca |
| **Oriental** | Bogotá, Meta |
| **Suroccidental** | Valle, Caldas-Quindío-Risaralda, Cauca-Nariño, Huila-Tolima, Caquetá, Putumayo |

### Interconexión entre regiones

| Enlace | 500 kV | 230/220 kV | ≤ 138 kV |
|---|--:|--:|--:|
| Oriental – Suroccidental | 1 | 6 | 2 |
| Antioquia – Suroccidental | 2 | 8 | — |
| Antioquia – Nordeste | 2 | 3 | — |
| Caribe – Nordeste | 1 | — | — |
| Antioquia – Caribe | 4 | — | — |
| Nordeste – Oriental | — | 2 | 2 |
| Antioquia – Oriental | 1 | — | — |
| Nordeste – Venezuela | — | 1 | — |
| Ecuador – Suroccidental | — | 1 | 1 |

_Circuitos entre subestaciones de áreas distintas en PARATEC [[1]](#r1). El área se asigna por la subárea operativa de
cada subestación._

## Supuestos y datos pendientes

- Las cifras usan solo líneas y subestaciones de PARATEC; se omiten tramos sin nombre y conexiones dentro de una misma
  subestación.
- Las barras de 220 y 230 kV se agrupan en un mismo nivel; el STR agrupa 110 y 115 kV.
- La generación se marca donde hay transformadores de uso «Generación»; su capacidad en MVA aproxima la capacidad
  instalada.
- Los límites de frecuencia y tensión siguen el Código de Redes original; conviene verificar las modificaciones y
  acuerdos CNO vigentes.
- Faltan el archivo PARATEC de plantas eólicas, hidráulicas y térmicas (para separar la generación por tecnología), la
  demanda por subárea y los límites de intercambio entre áreas (XM).

## Referencias

<ol class="referencias">
<li id="r1">XM S.A. E.S.P. PARATEC – Parámetros técnicos del SIN. Exportes de líneas (27-11-2025), subestaciones, secciones de barra, reactores, condensadores y FACTS (13-01-2026), transformadores (27-11-2025) y plantas solares (25-02-2026). <a href="https://paratec.xm.com.co">paratec.xm.com.co</a></li>
<li id="r2">XM S.A. E.S.P. Portal de información del mercado y la operación Sinergox; informes anuales de operación y mercado. <a href="https://sinergox.xm.com.co">sinergox.xm.com.co</a></li>
<li id="r3">Congreso de Colombia. Ley 142 de 1994, régimen de los servicios públicos domiciliarios. <a href="http://www.secretariasenado.gov.co/senado/basedoc/ley_0142_1994.html">secretariasenado.gov.co</a></li>
<li id="r4">Congreso de Colombia. Ley 143 de 1994, Ley Eléctrica. <a href="http://www.secretariasenado.gov.co/senado/basedoc/ley_0143_1994.html">secretariasenado.gov.co</a></li>
<li id="r5">Congreso de Colombia. Ley 1715 de 2014, integración de las energías renovables no convencionales. <a href="http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html">secretariasenado.gov.co</a></li>
<li id="r6">Congreso de Colombia. Ley 2099 de 2021, transición energética. <a href="http://www.secretariasenado.gov.co/senado/basedoc/ley_2099_2021.html">secretariasenado.gov.co</a></li>
<li id="r7">CREG. Resolución 024 de 1995, reglamento comercial del Mercado de Energía Mayorista. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r8">CREG. Resolución 025 de 1995, Código de Redes (planeamiento, conexión, operación y medida) y modificaciones. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r9">CREG. Resolución 070 de 1998, Reglamento de Distribución de Energía Eléctrica. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r10">CREG. Resolución 131 de 1998, condiciones para usuarios no regulados. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r11">CREG. Resolución 071 de 2006, Cargo por Confiabilidad. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r12">CREG. Resolución 119 de 2007, fórmula tarifaria general del costo unitario de prestación. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r13">CREG. Resolución 011 de 2009, remuneración de la actividad de transmisión nacional. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r14">CREG. Resolución 015 de 2018, metodología de remuneración de la distribución; niveles de tensión (Res. 097 de 2008). <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r15">CREG. Resolución 060 de 2019, requisitos de conexión y operación de plantas solares fotovoltaicas y eólicas en el SIN. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r16">CREG. Resolución 075 de 2021, asignación de capacidad de transporte a generadores. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r17">CREG. Resolución 174 de 2021, autogeneración a pequeña escala y generación distribuida. <a href="https://gestornormativo.creg.gov.co">gestornormativo.creg.gov.co</a></li>
<li id="r18">Ministerio de Minas y Energía. Reglamento Técnico de Instalaciones Eléctricas RETIE (Res. 90708 de 2013 y actualización de 2024; verificar versión vigente). <a href="https://www.minenergia.gov.co">minenergia.gov.co</a></li>
<li id="r19">UPME. Plan de Expansión de Referencia Generación–Transmisión (última versión publicada) y convocatorias del STN. <a href="https://www1.upme.gov.co">upme.gov.co</a></li>
<li id="r20">Consejo Nacional de Operación (CNO). Acuerdos técnicos de operación, protecciones, EDAC y pruebas de generadores. <a href="https://www.cno.org.co">cno.org.co</a></li>
<li id="r21">ICONTEC. NTC 1340, Electrotecnia: tensiones y frecuencia nominales en sistemas de energía eléctrica.</li>
<li id="r22">Grainger, J. J. y Stevenson, W. D. Power System Analysis. McGraw-Hill, 1994 (ed. en español: Análisis de sistemas de potencia).</li>
<li id="r23">Glover, J. D., Overbye, T. J. y Sarma, M. S. Power System Analysis and Design, 6.ª ed. Cengage, 2017.</li>
<li id="r24">Kundur, P. Power System Stability and Control. McGraw-Hill, 1994.</li>
<li id="r25">Machowski, J., Lubosny, Z., Bialek, J. W. y Bumby, J. R. Power System Dynamics: Stability and Control, 3.ª ed. Wiley, 2020.</li>
<li id="r26">Kirschen, D. S. y Strbac, G. Fundamentals of Power System Economics, 2.ª ed. Wiley, 2018.</li>
<li id="r27">IEEE Std 738-2012. Standard for Calculating the Current-Temperature Relationship of Bare Overhead Conductors.</li>
<li id="r28">IEEE Std 2800-2022. Interconnection and Interoperability of Inverter-Based Resources with Transmission Systems.</li>
<li id="r29">Ackermann, T. (ed.). Wind Power in Power Systems, 2.ª ed. Wiley, 2012.</li>
<li id="r30">IRENA. Colombia: Power system flexibility assessment (FlexTool), 2018. <a href="https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2018/Nov/IRENA_Columbia_FlexTool_2018.pdf">irena.org</a></li>
<li id="r31">Economic Impact of Wind Generation Penetration in the Colombian Electricity Market. arXiv:1810.11458. <a href="https://arxiv.org/abs/1810.11458">arxiv.org</a></li>
<li id="r32">Caro-Ruiz, C.; Caicedo, J.; Salazar-Martínez, S. A.; Nieto-Londoño, C. Wind Power Penetration Limits of the Colombian Caribbean Transmission System (220 kV – 230 kV – 500 kV) for Stability Assessment and Planning. Manuscrito enviado a <i>Energies</i>, 2026.</li>
<li id="r33">Hatziargyriou, N. et al. Definition and Classification of Power System Stability – Revisited &amp; Extended. <i>IEEE Trans. Power Syst.</i> 36(4), 2021.</li>
</ol>

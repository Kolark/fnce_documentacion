---
title: El modelo de baja entalpía
description: Cómo el modelo filtra los manantiales hidrotermales, estima su potencia con micro-ORC y los ordena con ELECTRE II.
sidebar:
  order: 4
Tipo: referencia
Estado: en-revision
Fecha: 2026-12-04
---

## Sinopsis

Este documento explica cómo funciona el modelo que evalúa los **manantiales termales de baja entalpía** de Colombia: qué calor entrega cada manantial, si algún equipo comercial de ciclo Rankine orgánico de pequeña escala (micro-ORC) puede convertirlo en electricidad, cuánto costaría esa electricidad y cómo se ordenan los manantiales con un método de decisión multicriterio (ELECTRE II). También explica cómo se lee el **visor interactivo** y la **base de resultados** en Excel que acompañan al modelo.

A diferencia de la alta entalpía, aquí no se simula un reservorio con miles de combinaciones de parámetros: el recurso es un **manantial** con una temperatura y un caudal medidos, y el cálculo parte de esas dos cifras. Está escrito para un público general, sin renunciar al lenguaje técnico: cada término se explica cuando aparece y todos se reúnen en el glosario final. Para los conceptos de base (entalpía, ciclos de generación, LCOE) conviene leer antes el documento *Fundamentos de la energía geotérmica*; para el método hermano, el documento *El modelo de alta entalpía*.

---

## 1. ¿Qué es la baja entalpía y qué busca el modelo?

Se llama de **baja entalpía** al recurso geotérmico cuyo fluido está tan poco caliente que no alcanza para las plantas convencionales (flash o binarias de decenas de megavatios), pero sí sirve para:

- **Uso directo del calor** (secado, calefacción, balneología, invernaderos, acuicultura).
- **Electricidad en pequeña escala** con equipos micro-ORC, que usan un fluido orgánico de bajo punto de ebullición.

El modelo responde, para cada manantial de la capa de manantiales hidrotermales:

1. **¿Cuánto calor aprovechable entrega?** Potencia térmica (kWt) y energía térmica anual (MWh).
2. **¿Existe un equipo comercial que lo convierta en electricidad?** Potencia eléctrica (kWe) y energía eléctrica anual.
3. **¿Cuánto costaría esa electricidad?** Inversión, LCOE, Δ-LCOE frente a la bolsa y recuperación de la inversión.
4. **¿Cuáles manantiales son mejores candidatos?** Un ranking multicriterio que además del costo considera aspectos técnicos, ambientales, sociales y de acceso.

**Una convención de unidades importante.** La **potencia térmica** (kWt) es el calor que lleva el agua; la **potencia eléctrica** (kWe) es lo que entrega el generador. No son comparables ni se suman: son el mismo calor medido en dos etapas distintas. Toda cifra del modelo lleva su sufijo (kWt o kWe).

---

## 2. ¿Qué información entra al modelo?

| Entrada | Qué contiene | Fuente |
|---|---|---|
| **Capa de manantiales hidrotermales** | Ubicación, temperatura (T) y, cuando se midió, caudal (Q) de cada manantial; atributos de cada sitio (cobertura del suelo, pendiente, distancias a vías y centros poblados, indicadores sociales) | Capa geoespacial de la plataforma |
| **Restricciones** | Indicación de si el manantial queda en una zona con restricción de la capa (áreas protegidas y restricciones ambientales o sociales) | Capa geoespacial de la plataforma |
| **Catálogo de equipos micro-ORC** | 78 equipos con temperatura mínima y máxima de la fuente, caudal mínimo, entrada térmica mínima, potencia mínima y máxima, estado comercial y fuente de la ficha | Fichas de fabricantes |
| **Temperatura media del aire** | Por sitio; es el sumidero del enfriamiento | IDEAM |
| **Precio de bolsa y TRM** | Precio promedio anual de la energía y tasa de cambio, para valorar la venta y mostrar pesos | XM y Banco de la República |
| **Pesos de los criterios** | Importancia relativa de los criterios | Encuesta a ocho expertos (AHP) |

---

## 3. ¿Cómo se organiza el análisis? El embudo

No todos los manantiales pasan a la etapa final. El modelo los va filtrando en una secuencia de preguntas:

![Embudo de manantiales](../../../assets/energia-geotermica/baja-entalpia-1.png)

*Figura 1. Embudo del análisis con los conteos de la capa actual.*

1. **Capa completa.** Todos los manantiales hidrotermales.
2. **¿Tiene caudal medido?** Sin caudal solo se conoce la temperatura; el calor no se puede calcular y el sitio se marca como «Sin caudal medido».
3. **¿La temperatura supera la de retorno (35 °C)?** Si el agua no está más caliente que la temperatura a la que se devuelve, no hay calor aprovechable: «Sin potencia térmica aprovechable».
4. **¿Algún equipo del catálogo es compatible?** Si ninguno lo es, el sitio queda como «Solo potencia térmica» (apto para uso directo del calor). Si alguno lo es, el sitio es «Electricidad (micro-ORC) y calor».
5. **¿Tiene restricción ambiental o social en la capa?** Los sitios con restricción se calculan y se muestran con sus cifras, marcados como restricción, pero **no entran al ranking**.
6. **Ranking.** Los manantiales con equipo compatible y sin restricción se comparan con ELECTRE II.

---

## 4. ¿Cómo se calcula el calor del manantial?

La potencia térmica es la cantidad de calor que el caudal entrega al enfriarse desde su temperatura hasta la temperatura de retorno:

`Pt = Q · cp · (T − T_ret)`

- **Q:** caudal del manantial (L/s); se toma 1 kg por litro.
- **cp:** capacidad calorífica del agua, 4,18 kJ/(kg·K).
- **T:** temperatura del manantial (°C).
- **T_ret:** temperatura de retorno, 35 °C (a esa temperatura se devuelve el agua después de aprovecharla).

La **energía térmica anual** es `Pt × 8,76 × FC`, con un factor de capacidad de 0,85 (Tocci et al., 2017). Como referencia teórica la capa también guarda la potencia térmica a 20 °C, que es el máximo teórico y no el aprovechable.

Con un ORC el calor que sobra al salir (cercano a la temperatura de retorno) todavía puede servir a usos de baja temperatura. La energía térmica y la eléctrica **no se suman**: es el mismo calor del caudal.

---

## 5. ¿Cómo se decide si un equipo micro-ORC sirve?

Un equipo es **compatible** con un manantial solo si cumple, en orden, cuatro condiciones:

| Prueba | Pregunta |
|---|---|
| 1. Temperatura | ¿La temperatura del manantial está entre la mínima y la máxima de la fuente que admite el equipo? |
| 2. Caudal | ¿El caudal alcanza el mínimo del equipo? El mínimo es el declarado por el fabricante; si no lo declara, se deriva de la entrada térmica mínima de la ficha: `Q_min = Pth_min / (cp · ΔT)` |
| 3. Entrada térmica | ¿El calor del caudal (hasta 35 °C) alcanza la entrada térmica mínima de la ficha? |
| 4. Potencia eléctrica | ¿La potencia eléctrica neta estimada alcanza la potencia mínima del equipo? Si la supera, se limita a la potencia máxima del equipo |

Un equipo al que le falte alguna de las entradas que usa la selección no se evalúa: sus datos no se completan con valores supuestos.

### 5.1 La potencia eléctrica estimada

La potencia eléctrica neta del recurso se calcula con un modelo de cribado:

1. **Calor de entrada:** `Pt = Q · cp · ΔT`, con ΔT la caída de temperatura del agua en el equipo (derivada de la ficha), sin bajar de 35 °C.
2. **Eficiencia:** `η = 0,40 · η_Carnot`, con `η_Carnot = 1 − T_sumidero / T_fuente` (temperaturas absolutas). El factor 0,40 es la eficiencia de segunda ley: qué fracción del máximo teórico alcanza un equipo real. El **sumidero** es la temperatura media anual del aire del sitio, porque el enfriamiento se supone por aire (no requiere infraestructura de agua).
3. **Potencia bruta:** `Pt · η`.
4. **Consumo propio:** bombas y ventiladores del condensador consumen 0,02 kW por cada kW térmico rechazado. La potencia neta es la bruta menos ese consumo.

Si varios equipos son compatibles con un mismo manantial, el modelo escoge el de **menor LCOE** (a igualdad, el de menor inversión), y pone primero los equipos cuyo caudal mínimo está verificado.

---

## 6. ¿Cuánto cuesta la electricidad?

El costo se calcula con el mismo método de alta entalpía (metodología de costos nivelados de la UPME y el grupo GIMEL, 2015), cambiando solo el precio por kilovatio:

| Concepto | Valor | Fuente |
|---|---|---|
| Costo de inversión de referencia | 3 480 USD/kW a 250 kW (planta ORC de 2 × 125 kW, 870 000 USD de 2017, sin perforación) | Mann y Gosnold (2017) |
| Escala | `costo por kW = 3 480 · (P / 250)^(n − 1)`, con n = 0,6 (regla de los seis décimos); válida entre 20 kW y 1 MW, fuera de ese rango se usa el valor del extremo | Lemmens (2016) |
| Operación y mantenimiento | 128,84 USD/kW-año | Mann y Gosnold (2017) |
| Vida del proyecto | 25 años | Mann y Gosnold (2017) |
| Factor de capacidad | 0,85 | Tocci et al. (2017) |
| Desmantelamiento | 5 % de la inversión | GIMEL (2015) |
| Tasa de descuento | WACC del departamento donde está el manantial | GIMEL (2015) |
| Incentivo tributario | Factor Δ de la Ley 1715 | Congreso de la República de Colombia (2014) |
| Precio de venta | Precio de bolsa promedio anual, convertido con la TRM | XM; Banco de la República |

**Indicadores que se obtienen:** inversión (CAPEX), LCOE (suma del LCOE de inversión y del de operación y mantenimiento, en USD/MWh), **Δ-LCOE** (precio de bolsa menos LCOE; positivo = la planta es más barata que la bolsa), TIR, VPN y DPBP (años para recuperar la inversión descontada; si no se recupera en la vida del proyecto, el modelo lo marca como «no recupera»).

**Qué no incluye:** la perforación, las obras de captación y tubería, la interconexión, ni el valor del calor que sobra o el combustible que se evitaría.

---

## 7. ¿Cómo se comparan los manantiales?

### 7.1 Criterios y pesos

El ranking usa **15 criterios** que se miden en **18 columnas** (el criterio de demanda satisfecha se mide con tres escenarios) y que se agrupan en las mismas **5 dimensiones** de alta entalpía. Cada dimensión pesa **20 %**.

![Peso por dimensión](../../../assets/energia-geotermica/baja-entalpia-2.png)

*Figura 2. Peso de cada dimensión: en baja entalpía (barras doradas) todas pesan 20 %; en alta entalpía (barras azules) el peso sale de la encuesta.*

Dentro de cada dimensión el peso de cada criterio es el de la **encuesta AHP de ocho expertos**, renormalizado para que la dimensión sume 20 %. Dos criterios no están en la encuesta y reciben peso así:

- **Demanda satisfecha:** los tres escenarios se reparten el peso de **un** criterio social promedio (el promedio de los pesos de encuesta de los demás criterios sociales); cada escenario recibe un tercio.
- **Caudal:** como el calor depende de la temperatura y del caudal, la temperatura conserva la mitad de su peso y el caudal recibe la otra mitad. La dimensión técnica sigue pesando 20 %.

| Dimensión (peso) | Criterio | Unidad | Mejor | Peso (%) |
|---|---|---|---|---|
| **Ambiental (20 %)** | C-1.1 Cobertura y uso del suelo | coeficiente 0–1 | mayor | 20,00 |
| **Técnica (20 %)** | C-4.1 Pendiente del terreno | clase 1–3 | menor | 4,10 |
| | Temperatura del manantial | °C | mayor | 7,95 |
| | Caudal del manantial | L/s | mayor | 7,95 |
| **Social (20 %)** | C-3.1 Percepción del proyecto | índice 0,5–1 | mayor | 1,52 |
| | C-3.2 Distancia a zonas urbanas | clase 1–5 | menor | 1,96 |
| | C-3.3 Percepción de la corrupción | índice 0–100 | menor | 1,61 |
| | C-3.4 Impacto en el desarrollo regional | % (desempleo y analfabetismo) | mayor | 3,05 |
| | C-3.5 Generación de empleo | empleo-año | mayor | 3,78 |
| | C-3.6 Impacto visual | clase 0, 5, 10 | menor | 0,84 |
| | C-3.7 Zonas de interés social | clase 1–3 | mayor | 2,06 |
| | C-3.8 Riesgo por grupos armados | índice 1–5 | menor | 2,95 |
| | Demanda satisfecha, escenarios 1, 2 y 3 | fracción 0–1 | mayor | 0,74 cada uno |
| **Económica (20 %)** | C-2.1 Período de recuperación descontado (DPBP) | años | menor | 13,42 |
| | C-2.2 Δ-LCOE | USD/MWh | mayor | 6,58 |
| **Geoespacial (20 %)** | C-5.2 Distancia a vías de transporte | clase 1–5 | menor | 20,00 |

De los 17 criterios de alta entalpía, en baja **no entran** el ruido (C-1.2), las emisiones atmosféricas (C-1.3) ni la distancia a puntos de conexión eléctrica (C-5.1); entran en su lugar el caudal y la demanda satisfecha.

### 7.2 Cómo se mide cada criterio

Los criterios que baja comparte con alta entalpía se miden con las mismas funciones. Las particularidades de baja son:

- **Distancia a zonas urbanas (C-3.2):** las clases van al revés que en alta: estar **cerca** del centro poblado es mejor (hasta 10 km, clase 1; más de 40 km, clase 5), porque la electricidad y el calor se consumen donde vive la gente.
- **Empleo (C-3.5):** el factor de empleo de alta entalpía (empleo-año por MW) aplicado a la potencia eléctrica en MWe.
- **Percepción (C-3.1):** vale 1,0 si el centro poblado está a más de 1 000 m; si está más cerca, 0,75 para plantas de hasta 10 MWe y 0,5 para plantas mayores.
- **Impacto visual (C-3.6):** 10 si el centro poblado está a 350 m o menos, 5 hasta 2 500 m y 0 más allá.
- **DPBP (C-2.1):** si la inversión no se recupera en la vida del proyecto se le asigna 99 años, el peor valor posible.
- **Económicos:** DPBP y Δ-LCOE salen del cálculo de la sección 6.

### 7.3 Demanda satisfecha

Mide qué fracción del consumo de una localidad podría cubrir la energía eléctrica del manantial. Se calcula para los tres tipos de localidad de la Resolución 40239 de 2022 del Ministerio de Minas y Energía, artículo 6 (localidades de menos de 300 usuarios subsidiables), **sin escoger uno**: los tres escenarios entran al ranking.

| Escenario | Usuarios | Consumo subsidiado | Horas de servicio |
|---|---|---|---|
| 1 | 1 a 50 | 50 kWh por usuario y mes | 6 h/día |
| 2 | 51 a 150 | 72 kWh por usuario y mes | 8 h/día |
| 3 | 151 a 300 | 96 kWh por usuario y mes | 10 h/día |

`satisfacción = mín( E_mes / (usuarios · consumo), 1 )`, con `E_mes` la energía eléctrica anual dividida entre 12 (la resolución define el consumo como energía en kWh, no como potencia). Se calcula con el mínimo y el máximo de usuarios del escenario y se toma el promedio. El valor máximo es 1: cubrir toda la demanda.

---

## 8. ¿Cómo funciona ELECTRE II?

ELECTRE II (Roy y Bertier, 1973) ordena las alternativas de **mejor a peor** comparándolas por pares. Para cada par de manantiales (a, b) se pregunta qué tan fuerte es la afirmación «a es al menos tan bueno como b»:

![Lógica de ELECTRE II](../../../assets/energia-geotermica/baja-entalpia-3.png)

*Figura 3. Lógica de ELECTRE II.*

1. **Concordancia** `C(a,b)`: suma de los pesos de los criterios donde *a* es mejor o igual que *b*, dividida entre el peso total. Va de 0 a 1.
2. **Discordancia** `D(a,b)`: la mayor diferencia a favor de *b* en cualquier criterio, dividida entre la amplitud de la escala de ese criterio. En los criterios con escala conocida (clases) la amplitud es la de la escala; en los continuos (temperatura, caudal, DPBP, Δ-LCOE, entre otros) es el rango observado entre todos los sitios con equipo, para que el resultado no cambie según qué sitios se seleccionen en pantalla.
3. **Sobreclasificación fuerte** (*a* supera claramente a *b*): la suma de pesos donde *a* gana debe ser al menos la de donde *b* gana (`P⁺/P⁻ ≥ 1`), y además `C ≥ 0,90` con `D ≤ 0,80`, o bien `C ≥ 0,65` con `D ≤ 0,40`.
4. **Sobreclasificación débil:** `P⁺/P⁻ ≥ 1`, `C ≥ 0,55` y `D ≤ 0,80`, cuando no es fuerte.
5. **Destilaciones** (Roy y Bertier, 1973): se ordenan los manantiales dos veces sobre el grafo fuerte, de arriba hacia abajo (descendente) y de abajo hacia arriba (ascendente), y el grafo débil desempata dentro de cada clase. Los circuitos (A supera a B, B a C y C a A) forman clases equivalentes.
6. **Ranking final:** la posición media de las dos destilaciones. Si dos manantiales empatan, queda primero el de **menor LCOE**.

**Umbrales.** Los valores (c⁺ = 0,90; c⁰ = 0,65; c⁻ = 0,55; d⁰ = 0,40; d⁺ = 0,80) son los de la aplicación de Carnero y López (2016); los fija el decisor y no provienen del artículo original de ELECTRE II. Por eso el modelo incluye una **sensibilidad**: repite el ranking con umbrales más exigentes (0,95/0,75/0,65 · 0,30/0,60) y más laxos (0,80/0,60/0,50 · 0,50/0,90) para ver si el orden depende de ellos.

Opcionalmente se puede definir un **umbral de indiferencia (q)** por criterio: diferencias menores o iguales a q se tratan como empate en ese criterio.

---

## 9. ¿Cómo se lee el visor interactivo?

El visor (`visor_manantiales.html`) es un archivo autocontenido que se abre en cualquier navegador, sin instalación. Se recorre de arriba hacia abajo:

![Disposición del visor](../../../assets/energia-geotermica/baja-entalpia-4.png)

*Figura 4. Secciones del visor interactivo de baja entalpía.*

| N.º | Sección | Cómo leerla |
|---|---|---|
| 1 | **Indicadores del visor** | Resumen de supuestos: si se aplica la Ley 1715, equipos con ficha incompleta, temperatura de retorno y tabla de estados |
| 2 | **Filtros** | Buscar por nombre, municipio o departamento; filtrar por estado y por restricción |
| 3 | **Mapa** | Colorea cada manantial por su estado o por su puesto en el ranking (verde = mejor, amarillo = intermedio, rojo = peor); al hacer clic se selecciona el manantial |
| 4 | **Gráficas de los manantiales visibles** | Temperatura frente a caudal y los manantiales de mayor potencia térmica con su electricidad |
| 5 | **Gráficas del manantial elegido** | Potencia instalada frente a generada, y energía térmica según la temperatura de retorno |
| 6 | **Equipo micro-ORC** | Selector del equipo y, para cada equipo del catálogo, por qué arranca o no arranca en ese manantial (la prueba que no pasa de la sección 5) |
| 7 | **Cómo se calcula el costo** | Inversión, LCOE, Δ-LCOE y recuperación, con la fuente de cada valor |
| 8 | **Ranking multicriterio (ELECTRE II)** | Puestos, diagrama de relaciones, valores de los criterios, pesos, demanda satisfecha y sensibilidad |
| 9 | **Tabla de manantiales** | Estado, restricción, kWe, kWt y MWh térmicos por año de cada sitio |
| 10 | **Contexto y química** | Información descriptiva del manantial; no entra al cálculo |
| 11 | **Reporte** | El botón «Copiar reporte» arma un resumen del manantial y el equipo elegidos |

**Reglas para interpretar bien:**

- **Estado del manantial.** «Electricidad (micro-ORC) y calor» significa que hay al menos un equipo compatible; «Solo potencia térmica» significa que el calor existe pero ningún equipo eléctrico lo aprovecha; «Sin caudal medido» y «Sin potencia térmica aprovechable» son sitios que no se pueden evaluar.
- **Restricción.** Un manantial marcado como restricción tiene cifras calculadas, pero **no compite en el ranking** (su puesto aparece como «—» y no tiene cálculo de ELECTRE II).
- **Valores de los criterios.** Los números son los valores calculados; el color de la fila solo compara los manantiales entre sí (verde = mejor valor, rojo = peor, según el sentido «Mejor»).
- **Δ-LCOE positivo** indica que producir en el sitio es más barato que comprar en la bolsa.
- **El orden no es el de un solo indicador.** El ranking resume el balance de los 18 criterios ponderados; un manantial puede quedar primero sin tener la mayor potencia ni el menor LCOE.
- **La sensibilidad** muestra si el puesto cambia con otros umbrales: un puesto estable en las tres variantes es robusto; uno que cambia depende del criterio del decisor.

---

## 10. ¿Qué entrega el modelo?

| Producto | Contenido |
|---|---|
| `visor_manantiales.html` | Visor interactivo descrito en la sección anterior |
| `Base_resultados_baja_entalpia.xlsx` | Base de datos con los resultados |

La base de resultados tiene estas hojas:

| Hoja | Contenido |
|---|---|
| Notas | Alcance, convenciones y advertencias |
| Resultados_baja | Una fila por manantial con equipo compatible: temperatura, caudal, potencias, energía, inversión, LCOE, Δ-LCOE, TIR, VPN, DPBP, restricción y puesto |
| Criterios_pesos | Los criterios con su dimensión, unidad, sentido y peso |
| ELECTRE_II_matrices | Umbrales y matrices de concordancia, discordancia y sobreclasificación fuerte y débil |
| ELECTRE_II_pares | Cada par de manantiales con C, D, P⁺, P⁻, la relación resultante y el criterio de mayor discordancia |
| Ranking_sensibilidad | Destilaciones, ranking, ranking con otros umbrales y demanda satisfecha |
| Todos_325 | Todos los manantiales de la capa con su estado |
| Embudo | Conteos de cada filtro |

---

## 11. ¿Qué límites tiene?

- **Es un cribado, no un diseño de planta.** La potencia eléctrica sale de un modelo simple (eficiencia de segunda ley, sumidero de aire, consumo propio); la potencia de catálogo se trata como bruta y el comportamiento real depende de cada fabricante.
- **El caudal es una medición puntual.** No se conoce su variación estacional ni cuánta agua puede extraerse de manera sostenida. Los manantiales sin caudal medido no se pueden evaluar.
- **El costo descansa en un solo proyecto de referencia** (planta de 250 kW de la Universidad de North Dakota) y en un exponente de escala tomado de la industria en general (Lemmens, 2016), no derivado de plantas ORC. Su confiabilidad es baja y por eso se declara en el visor.
- **El costo excluye perforación, captación, tubería e interconexión**, que en un sitio real pueden dominar la inversión.
- **ELECTRE II es sensible a los umbrales y a los pesos.** Los umbrales los fija el decisor; por eso se incluye la sensibilidad.
- **Los criterios constantes no discriminan.** Un criterio con el mismo valor en todos los manantiales aporta concordancia pero no cambia el orden.
- **Los criterios sociales y ambientales usan clases** y capas a escala regional, no estudios de sitio.
- **Los kWt no se convierten en kWe.** No se debe leer la potencia térmica como capacidad de generación.

---

## Glosario

**AHP (proceso analítico jerárquico).** Método para obtener pesos a partir de comparaciones por pares de expertos.

**Baja entalpía.** Recurso geotérmico de temperatura moderada, apto para uso directo del calor o para electricidad con equipos de pequeña escala.

**Caudal (Q).** Volumen de agua que entrega el manantial por segundo (L/s).

**CAPEX.** Inversión inicial de capital.

**Carnot (eficiencia de).** Máxima eficiencia teórica de una máquina térmica entre una fuente caliente y un sumidero frío: `1 − T_frío / T_caliente`, con temperaturas absolutas.

**Concordancia.** Medida, de 0 a 1, del apoyo ponderado de los criterios a la afirmación «a es al menos tan bueno como b».

**Δ-LCOE.** Precio de bolsa menos LCOE; positivo si el proyecto es más barato que la bolsa.

**Demanda satisfecha.** Fracción del consumo subsidiado de una localidad que cubre la energía eléctrica del manantial.

**Destilación.** Procedimiento de ELECTRE II que ordena las alternativas extrayendo sucesivamente clases (descendente, de mejor a peor; ascendente, de peor a mejor).

**Discordancia.** Medida de la oposición de un criterio a la afirmación «a es al menos tan bueno como b».

**DPBP.** Período de recuperación descontado de la inversión.

**Eficiencia de segunda ley.** Relación entre la eficiencia real de un equipo y la de Carnot; el modelo usa 0,40.

**Entalpía.** Energía por kilogramo de un fluido; mide cuánto calor transporta.

**Factor de capacidad (FC).** Energía producida en un año respecto a la que produciría operando siempre a potencia nominal; se usa 0,85.

**kWe y kWt.** Kilovatio eléctrico y kilovatio térmico.

**LCOE.** Costo nivelado de energía, en USD/MWh.

**Manantial hidrotermal.** Salida natural de agua calentada por el calor del subsuelo.

**Micro-ORC.** Equipo de ciclo Rankine orgánico de pequeña escala (decenas a cientos de kW).

**ORC (ciclo Rankine orgánico).** Ciclo que usa un fluido orgánico de bajo punto de ebullición para generar electricidad con calor de baja temperatura.

**Potencia bruta y neta.** Bruta es la que entrega el generador; neta es la bruta menos el consumo propio de bombas y ventiladores.

**Restricción.** Condición legal, ambiental o social de la capa que impide que el manantial compita en el ranking.

**Sobreclasificación fuerte y débil.** Relaciones de ELECTRE II según qué tan claramente una alternativa supera a otra.

**Sumidero.** Medio al que se rechaza el calor del ciclo; aquí, el aire ambiente.

**Temperatura de retorno.** Temperatura a la que se devuelve el agua después de aprovechar su calor (35 °C).

**TIR.** Tasa interna de retorno del proyecto.

**TRM.** Tasa representativa del mercado, cotización oficial del dólar en pesos.

**Umbral de concordancia y de discordancia.** Valores que definen cuándo una relación de sobreclasificación se considera fuerte o débil.

**VPN.** Valor presente neto de los flujos de caja.

**WACC.** Costo promedio ponderado del capital; tasa de descuento del proyecto.

---

## Fuentes de consulta

Carnero, M. C., y López, A. B. (2016). Multicriteria model for the choice of best battery provider in the ELECTRE II technique. *Journal of Advances in Management Sciences & Information Systems, 2*, 21–31.

Congreso de la República de Colombia. (2014). *Ley 1715 de 2014, por medio de la cual se regula la integración de las energías renovables no convencionales al Sistema Energético Nacional*. Diario Oficial.

DiPippo, R. (2012). *Geothermal power plants: Principles, applications, case studies and environmental impact* (3.ª ed.). Butterworth-Heinemann.

GIMEL – Universidad de Antioquia. (2015). *Costos nivelados de generación de electricidad en Colombia: generalidades*. Universidad de Antioquia.

Govindan, K., y Jepsen, M. B. (2016). ELECTRE: A comprehensive literature review on methodologies and applications. *European Journal of Operational Research, 250*(1), 1–29. https://doi.org/10.1016/j.ejor.2015.07.019

Lemmens, S. (2016). Cost engineering techniques and their applicability for cost estimation of organic Rankine cycle systems. *Energies, 9*(7), 485. https://doi.org/10.3390/en9070485

Mann, M., y Gosnold, W. (2017). *Distributed geothermal power* (Contract No. R-021-030, Final report). North Dakota Industrial Commission, Renewable Energy Council; University of North Dakota. https://ndic.nd.gov/sites/www/files/documents/Renewable-Energy-Program/Grant-Rounds--Final-Reports/Approved-Projects/Grant-Rounds-29-20/FR-R-21-30.pdf

Ministerio de Minas y Energía. (2022). *Resolución 40239 de 2022, por la cual se establece el procedimiento y los criterios para la distribución y giro de subsidios para el servicio público de energía eléctrica en las Zonas No Interconectadas* (13 de julio). Diario Oficial n.º 52.094.

Roy, B., y Bertier, P. (1973). La méthode ELECTRE II: Une application au média-planning. En M. Ross (Ed.), *OR'72* (pp. 291–302). North-Holland.

Saaty, T. L. (1980). *The analytic hierarchy process*. McGraw-Hill.

Tocci, L., Pal, T., Pesmazoglou, I., y Franchetti, B. (2017). Small scale organic Rankine cycle (ORC): A techno-economic review. *Energies, 10*(4), 413. https://doi.org/10.3390/en10040413

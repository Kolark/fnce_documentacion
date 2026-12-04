---
title: El modelo de alta entalpía
description: Cómo el modelo estima el potencial de los reservorios, dimensiona la planta, calcula el LCOE y ordena los polígonos con ELECTRE III.
sidebar:
  order: 3
Tipo: referencia
Estado: en-revision
Fecha: 2026-12-04
---

## Sinopsis

Este documento explica, paso a paso, cómo funciona el modelo que evalúa el potencial geotérmico de **alta entalpía** en Colombia y cómo se leen sus resultados en el reporte interactivo. El modelo parte de una capa de zonas factibles, estima con simulaciones cuánta energía puede dar cada reservorio, decide qué tecnología de generación le corresponde, dimensiona la planta, calcula su costo nivelado de energía y, por último, ordena los polígonos de un área geotérmica con un método de decisión multicriterio (ELECTRE III).

Para los conceptos de base (qué es un sistema geotérmico, la entalpía, los ciclos de generación, el LCOE) conviene leer antes el documento *Fundamentos de la energía geotérmica*.

---

## 1. ¿Qué pregunta responde el modelo?

Dada un **área geotérmica** —una zona del territorio donde hay evidencia de un sistema geotérmico— el modelo responde tres preguntas:

1. **¿Cuánta electricidad podría producir?** Una estimación con su incertidumbre (P10, P50 y P90).
2. **¿Cómo sería la planta y cuánto costaría la energía?** Tecnología, tamaño, inversión, costo nivelado (LCOE), rentabilidad.
3. **¿Cuál es el mejor lugar dentro del área?** Un ranking de los polígonos candidatos que tiene en cuenta, además de la energía y el costo, aspectos ambientales, sociales y de ubicación.

Se aplica a recursos de **alta entalpía**: aquellos cuya temperatura permite generar electricidad con plantas de ciclo binario o flash, a partir de unos 73 °C de temperatura del reservorio.

---

## 2. ¿Qué información entra al modelo?

| Entrada | Qué contiene | Quién la aporta |
|---|---|---|
| **Capa de zonas factibles** | Polígonos candidatos y reservorios, con los atributos de cada uno (cobertura del suelo, pendiente, distancias a vías, redes eléctricas y centros poblados, indicadores sociales). Las zonas con restricciones legales ya están excluidas | Capa geoespacial de la plataforma |
| **Temperatura del reservorio** | Tres valores por reservorio: mínima, esperada y máxima | Tabla de temperaturas preparada junto con la capa |
| **Área geotérmica** | La zona que el usuario quiere evaluar | El usuario, al ejecutar el modelo |
| **Precio de bolsa de la energía** | Precio promedio anual en el mercado mayorista | XM, operador del mercado eléctrico |
| **Tasa representativa del mercado (TRM)** | Para convertir entre dólares y pesos | Banco de la República |
| **Pesos de los criterios** | Importancia relativa de cada criterio | Encuesta a ocho expertos (AHP) |

Las constantes físicas y económicas (densidades, capacidades caloríficas, factores de recuperación, costos por kW) están en módulos del código con la fuente de cada valor, de modo que cualquiera pueda revisarlas y cambiarlas.

---

## 3. ¿Cómo se organiza el análisis, paso a paso?

El modelo sigue una secuencia fija. Algunos cálculos se hacen **por reservorio** (porque el recurso pertenece al reservorio y es común a los polígonos que lo componen) y otros **por polígono**:

![Flujo del modelo de alta entalpía](../../../assets/energia-geotermica/alta-entalpia-1.png)

*Figura 1. Flujo del modelo de alta entalpía.*

Dicho en palabras:

1. Se carga la capa y se elige el área geotérmica.
2. Para cada reservorio se estima el **potencial** con el método volumétrico y simulación de Monte Carlo.
3. Con la temperatura se decide la **tecnología**, se **dimensiona la planta** y se calculan **CAPEX, O&M y LCOE**.
4. Para cada polígono se calculan los **17 criterios** de decisión.
5. Con los pesos de los expertos, **ELECTRE III** compara los polígonos entre sí y produce el ranking.
6. Se generan los productos: reporte interactivo, mapa, tablas y gráficas.

---

## 4. ¿Qué es un reservorio y qué es un área factible?

Estos dos términos no son lo mismo y la diferencia es clave para leer los resultados.

- Un **reservorio** es el volumen de roca que contiene el fluido caliente. El recurso (la energía almacenada) pertenece al reservorio. Su área se estima como **dos kilómetros cuadrados por cada manantial termal** del área geotérmica, con una incertidumbre del 50 % hacia arriba y hacia abajo.
- Una **área factible** es una porción del territorio donde se podría ubicar una planta. Un reservorio puede abarcar varios polígonos.

La energía se simula **una vez por reservorio** y luego se reparte entre sus polígonos en proporción a su superficie. Así la suma de los polígonos coincide con el potencial del reservorio completo y los resultados son comparables con los de Alfaro et al. (2021).

Cada polígono se clasifica según su relación con el reservorio:

- **Comprobado:** toca el reservorio o está a menos de 1,5 km de él. Participa en el ranking oficial.
- **Inferido:** está fuera de ese radio. Hereda el valor del polígono comprobado de mayor tamaño, **no compite en el ranking oficial** y se muestra aparte (en gris, en el reporte). Como sin reservorio comprobado se esperan más perforaciones de exploración y de prueba, su inversión (CAPEX) se multiplica por 1,40, factor tomado de la relación entre el caso alto y el medio de costos de una planta de 50 MW publicada por Gehringer y Loksha (2012).

---

## 5. ¿Cómo se calcula cuánta energía hay?

### 5.1 La fórmula del método volumétrico

El modelo usa el método de **calor almacenado** (*Heat-in-Place*) de Muffler y Cataldi (1978), con las revisiones de Williams et al. (2008) y Garg y Combs (2015):

1. **Calor almacenado:**
   `Q = [ρ_roca · Cp_roca · (1 − φ) + ρ_agua(T) · Cp_agua · φ] · Área · Espesor · (T_reservorio − T_ref)`
   Es la energía térmica de la roca y del agua que la llena, medida respecto a una temperatura de referencia de 15 °C (temperatura superficial en Colombia).
2. **Calor recuperable:** `Q_rec = Q · Rf`, donde Rf es el factor de recuperación.
3. **Energía eléctrica:** `E = Q_rec · η(T) · 0,90`, donde η es la eficiencia de conversión y 0,90 representa las pérdidas del sistema.
4. **Potencia:** `P = E / (vida · FC)`, con una vida del proyecto de 30 años y un factor de capacidad (FC) propio del recurso.

### 5.2 Los parámetros y su incertidumbre

Casi ningún dato se conoce con exactitud antes de perforar, así que cada uno se define como un intervalo con tres valores (mínimo, más probable, máximo), que forman una **distribución triangular**:

| Parámetro | Mínimo | Más probable | Máximo |
|---|---|---|---|
| Área del reservorio | 0,5 × A | A (2 km² por manantial) | 1,5 × A |
| Espesor del reservorio (m) | 1 000 | 1 500 | 2 500 |
| Temperatura del reservorio (°C) | T mínima | T esperada | T máxima |
| Densidad de la roca (kg/m³) | 2 600 | 2 700 | 2 800 |
| Capacidad calorífica de la roca (J/kg·°C) | 900 | 1 000 | 1 100 |
| Porosidad (fracción) | 0,10 | 0,11 | 0,15 |
| Factor de recuperación Rf | 0,05 | 0,10 | 0,25 |
| Factor de capacidad del recurso | 0,88 | 0,91 | 0,95 |

La **eficiencia de conversión η** depende de la temperatura y se interpola de una tabla publicada por Alfaro et al. (2020): crece desde 0,1 % por debajo de 120 °C hasta 17 % a 280 °C. A la eficiencia se le aplica una incertidumbre de ±30 % (Garg y Combs, 2015).

### 5.3 La simulación de Monte Carlo

El modelo sortea miles de combinaciones de estos parámetros (el número lo fija quien ejecuta el modelo) y calcula la potencia de cada una. Se usan **números aleatorios comunes**: la misma semilla para todos los reservorios, de manera que sus diferencias se deban a los datos y no al azar.

![Lectura de P10, P50 y P90](../../../assets/energia-geotermica/alta-entalpia-2.png)

*Figura 2. Cómo se leen los percentiles de una simulación. El gráfico es ilustrativo, con datos sintéticos.*

**Cómo leer P90, P50 y P10:**

- **P90 (conservador):** el 90 % de las simulaciones da una potencia igual o mayor.
- **P50 (central):** la mitad da más y la mitad da menos. Es el valor que el modelo usa por defecto para dimensionar la planta y calcular los costos.
- **P10 (optimista):** solo el 10 % de las simulaciones da una potencia igual o mayor.

Cuanto más separados están P90 y P10, mayor es la incertidumbre sobre el recurso.

---

## 6. ¿Qué tecnología le corresponde al recurso?

La tecnología se determina con la **entalpía del líquido saturado** a la temperatura del reservorio, calculada con las tablas del agua IAPWS-IF97 (Wagner et al., 2000). Cada tecnología opera dentro de un intervalo de entalpía (Zarrouk y Moon, 2014):

![Rangos de entalpía por tecnología](../../../assets/energia-geotermica/alta-entalpia-3.png)

*Figura 3. Intervalos de entalpía de operación de cada tecnología y su equivalencia en temperatura.*

| Tecnología | Entalpía de operación (kJ/kg) | Factor de capacidad |
|---|---|---|
| Binario (ORC) | 306 a 1 100 | 92,7 % |
| Flash doble | 750 a 1 900 | 91,5 % |
| Flash simple | 800 a 2 800 | 80,1 % |

Reglas de lectura:

- Por debajo de 73 °C ninguna tecnología de alta entalpía aplica y el sitio pasa al modelo de baja entalpía.
- Los intervalos se traslapan; cuando la entalpía cae en una zona común, el modelo trata como **admisibles** todas las tecnologías que la contienen y calcula los resultados para cada una.
- Como la temperatura es incierta, el modelo informa también **la probabilidad** de que la temperatura simulada caiga en el intervalo de cada tecnología.
- La potencia depende del factor de capacidad de la tecnología: como la energía recuperable es la misma, a mayor FC corresponde menor potencia instalada necesaria.

---

## 7. ¿Cómo se dimensiona la planta?

La potencia que entrega la simulación es una *potencia objetivo*. Para convertirla en una planta posible, el modelo la arma con **unidades de tamaños de catálogo**, en cifras cerradas:

- La combinación elegida **no supera la potencia objetivo** y deja la menor potencia posible sin instalar; a igualdad, usa menos unidades. Las unidades se instalan en cifras cerradas aunque no se alcance el 100 % del potencial.
- Catálogo flash: unidades de 10, 20, 30, 45 y 110 MW, tamaños de turbinas comerciales (IRENA, 2017).
- Catálogo binario: unidades de 0,5, 1, 2, 3, 5, 10 y 20 MW, que cubren desde módulos pequeños hasta unidades reales de plantas binarias en operación (de 1,7 a 24 MW).

El resultado se resume en cuatro cifras por percentil: **potencia instalada**, **potencia sin instalar**, **aprovechamiento** (instalada sobre objetivo) y **energía anual** (potencia instalada × FC × 8 760 horas).

---

## 8. ¿Cómo se calcula el costo de la energía?

Con la planta dimensionada se calculan:

- **CAPEX (inversión):** costos de inversión por componente, con la estructura de costos de la metodología de costos nivelados de la UPME y el grupo GIMEL de la Universidad de Antioquia (UPME, Universidad de Antioquia, 2015).
- **OPEX u O&M:** costos anuales de operación y mantenimiento.
- **WACC por departamento:** la tasa de descuento depende del departamento donde se ubica el polígono.
- **Incentivo de la Ley 1715:** el beneficio tributario se incorpora al LCOE mediante un factor Δ (Congreso de la República de Colombia, 2014).
- **LCOE:** suma del LCOE de inversión y del LCOE de operación y mantenimiento, en USD/MWh.
- **Δ-LCOE:** precio de bolsa promedio anual menos el LCOE. Si es **positivo**, la planta produce más barato que la bolsa; si es **negativo**, más caro.
- **Ingresos, VPN, TIR y DPBP:** se calculan vendiendo la energía al precio de bolsa promedio anual. El DPBP puede resultar «no recupera la inversión en el horizonte» cuando los flujos no alcanzan.

Todos los montos se calculan en dólares y se muestran también en pesos con la TRM del día.

---

## 9. ¿Con qué criterios se comparan los polígonos?

Cada polígono se evalúa con **17 criterios** agrupados en **5 dimensiones**: ambiental, técnica, social, económica y geoespacial. El peso de cada criterio proviene de una encuesta AHP aplicada a **ocho expertos**; el escenario «por defecto» es el promedio de las ocho respuestas (existen además tres escenarios que agrupan a los expertos por su dimensión dominante: económico-financiero, técnico y socio-ambiental).

| Dimensión | Criterio | Peso (%) |
|---|---|---|
| **Ambiental (17,5 %)** | C-1.1 Cobertura y uso del suelo | 7,5 |
| | C-1.2 Nivel de ruido percibido | 4,7 |
| | C-1.3 Emisiones atmosféricas | 5,3 |
| **Técnica (27,7 %)** | C-4.1 Pendiente del terreno | 5,7 |
| | C-4.6 Temperatura del reservorio (geotermómetros) | 22,1 |
| **Social (18,0 %)** | C-3.1 Percepción del proyecto | 1,5 |
| | C-3.2 Distancia a zonas urbanas | 2,0 |
| | C-3.3 Percepción de la corrupción | 1,6 |
| | C-3.4 Impacto en el desarrollo regional | 3,1 |
| | C-3.5 Generación de empleo | 3,8 |
| | C-3.6 Impacto visual | 0,9 |
| | C-3.7 Zonas de interés social | 2,1 |
| | C-3.8 Riesgo por grupos armados | 3,0 |
| **Económica (21,5 %)** | C-2.1 Período de recuperación descontado (DPBP) | 14,4 |
| | C-2.2 Diferencia con el precio alternativo (Δ-LCOE) | 7,1 |
| **Geoespacial (15,3 %)** | C-5.1 Distancia a puntos de conexión eléctrica | 10,9 |
| | C-5.2 Distancia a vías de transporte | 4,4 |

![Peso por dimensión](../../../assets/energia-geotermica/alta-entalpia-4.png)

*Figura 4. Peso de cada dimensión en alta entalpía (barras azules, a partir de la encuesta AHP) y en baja entalpía (barras doradas, 20 % cada una).*

Algunos criterios se miden con clases en lugar de valores continuos. El ruido se asigna en cuatro clases según el aporte de la planta en el centro poblado más cercano, con los escalones nocturnos de la Resolución 627 de 2006 (Ministerio de Ambiente, Vivienda y Desarrollo Territorial, 2006). La cobertura del suelo se traduce a un coeficiente de utilización entre 0 y 1.

---

## 10. ¿Cómo funciona ELECTRE III?

ELECTRE III (Roy, 1978) compara cada polígono con todos los demás, criterio por criterio, y mide qué tan creíble es la afirmación «el polígono *a* es al menos tan bueno como el polígono *b*».

![Pasos de ELECTRE III](../../../assets/energia-geotermica/alta-entalpia-5.png)

*Figura 5. Los nueve pasos de ELECTRE III.*

Cada criterio tiene tres umbrales que dicen cuánta diferencia importa:

- **q, umbral de indiferencia:** por debajo de él, la diferencia se considera irrelevante.
- **p, umbral de preferencia:** por encima de él, la diferencia es clara.
- **v, umbral de veto:** una diferencia mayor que v **bloquea** la afirmación aunque los demás criterios la apoyen.

Con ellos:

1. **Concordancia por criterio** `c_j`: vale 1 si la diferencia no supera q, 0 si alcanza p, y varía linealmente en medio.
2. **Concordancia global** `C(a,b)`: suma ponderada con los pesos de las concordancias de los 17 criterios.
3. **Discordancia por criterio** `d_j`: vale 0 si la diferencia no supera p, 1 si alcanza v, y varía linealmente en medio.
4. **Credibilidad** `σ(a,b)`: es igual a `C(a,b)` si ningún criterio discuerda más que `C`; si alguno lo hace, `C` se reduce proporcionalmente. Si hay veto, la credibilidad es cero.
5. **Destilaciones:** con la matriz de credibilidades se ordenan los polígonos dos veces, una de mejor a peor (descendente) y otra de peor a mejor (ascendente), con un umbral de discriminación `s(λ) = 0,30 − 0,15 λ` (Roy, 1978).
6. **Ranking final:** es la posición media de las dos destilaciones. Si dos polígonos empatan, gana el de **menor LCOE**.

Los valores de q, p y v de cada criterio están definidos en la configuración del modelo y pueden modificarse; ELECTRE III es sensible a ellos.

---

## 11. ¿Cómo se lee el reporte interactivo?

El modelo genera un archivo HTML autocontenido (`reporte_geotermia.html`) que se abre en cualquier navegador, sin instalación. Se recorre de arriba hacia abajo:

![Disposición del reporte](../../../assets/energia-geotermica/alta-entalpia-6.png)

*Figura 6. Secciones del reporte interactivo.*

| N.º | Sección | Cómo leerla |
|---|---|---|
| 1 | **Encabezado** | Indica el área, la tecnología resultante, el polígono ganador y la potencia de la planta dimensionada |
| 2 | **USD / COP** | Cambia todas las cifras monetarias entre dólares y pesos. Debajo se indica la TRM usada y su fecha |
| 3 | **Polígono ganador** | Tarjetas con CAPEX, OPEX por año, LCOE, precio de bolsa de referencia, Δ-LCOE, ingresos y VPN |
| 4 | **Indicadores que no cambian con la moneda** | TIR, DPBP y WACC nominal del departamento |
| 5 | **Gráficas** | Resumen visual del polígono ganador |
| 6 | **Todos los polígonos analizados** | Tabla con el puesto de cada polígono comprobado; los inferidos van aparte |
| 7 | **Comparar polígonos** | Se escoge un indicador y se ven todos los polígonos ordenados en barras; las barras grises son polígonos inferidos y la marcada con ★ es la ganadora. Con un clic se seleccionan hasta cuatro para compararlos |
| 8 | **Relación entre dos indicadores** | Un diagrama de dispersión con los ejes X e Y que se elijan, y una comparación lado a lado de los polígonos seleccionados. «Limpiar selección» reinicia |
| 9 | **Ver tabla completa** | Todos los polígonos con todos los indicadores |
| 10 | **Confiabilidad de los costos y dashboard completo** | Indica qué tan sólida es la fuente de cada componente de costo, y un panel de síntesis |
| 11 | **Cómo leer las monedas** | Explica la conversión entre USD y COP |

**Reglas para interpretar bien:**

- Un **Δ-LCOE negativo** significa que el costo de producir supera el precio de bolsa; uno positivo, que lo mejora.
- Un **DPBP** en años solo existe si la inversión se recupera dentro de la vida del proyecto.
- El **ranking** no ordena por un solo indicador: refleja el balance entre los 17 criterios ponderados. Un polígono puede ganar sin tener el menor LCOE.
- Los **polígonos inferidos** se muestran como referencia pero no compiten.
- Los riesgos geológicos, los residuos y la contaminación del agua aparecen como indicadores descriptivos, sin un método cuantitativo.

---

## 12. ¿Qué archivos entrega el modelo?

| Archivo | Contenido |
|---|---|
| `reporte_geotermia.html` | Reporte interactivo descrito en la sección anterior |
| `mapa_geotermico.html` y `mapa_local.html` | Mapas interactivos de los polígonos, coloreados según el ranking |
| `resultados_<área>.xlsx` | Hojas de cálculo con los resultados por polígono |
| `comparacion_alfaro.png` y `comparacion_alfaro_<área>.xlsx` | Comparación del potencial calculado con el publicado por Alfaro et al. (2020) |
| `dashboard_geotermia.png`, `tabla_comparativa_<área>.png`, `radar_<área>.png`, `generacion_por_poligono.png`, `criterios_electre_detalle.png` | Gráficas de síntesis y detalle |

---

## 13. ¿Cómo se ejecuta?

El modelo se ejecuta desde la línea de comandos de Python, indicando el área, la carpeta de salida y el número de simulaciones:

```
python correr_alta.py "<nombre del área geotérmica>" <carpeta_de_salida> <número_de_simulaciones>
```

Necesita las capas geoespaciales de zonas factibles y reservorios, que se colocan en la carpeta de datos, y las bibliotecas indicadas en el archivo `README.md` del código.

---

## 14. ¿Qué límites tiene?

- **Es una estimación de potencial, no una certificación de reservas.** Solo la perforación confirma la capacidad real de un reservorio.
- **La incertidumbre de entrada domina el resultado.** El área del reservorio, el espesor, la temperatura y el factor de recuperación varían en rangos amplios; por eso se reportan percentiles y no un valor único.
- **La eficiencia η proviene de una tabla publicada** y se aplica con una incertidumbre de ±30 %.
- **Los costos dependen de las fuentes de la metodología de costos nivelados**; el reporte señala la confiabilidad de cada componente.
- **Los umbrales q, p y v de ELECTRE III y los pesos de la encuesta** influyen en el ranking; conviene revisar la sensibilidad cuando dos polígonos quedan próximos.
- **Los criterios sociales y ambientales usan clases** y capas disponibles a escala regional, no estudios de sitio.

---

## Glosario

**AHP (proceso analítico jerárquico).** Método para obtener pesos a partir de comparaciones por pares de expertos.

**Área geotérmica.** Zona del territorio con evidencia de un sistema geotérmico; contiene uno o más reservorios.

**Binario (ORC).** Ciclo con un fluido orgánico que se evapora con el calor del agua geotérmica.

**CAPEX.** Inversión inicial de capital.

**Concordancia.** Medida, de 0 a 1, del apoyo ponderado de los criterios a la afirmación «a es al menos tan bueno como b».

**Credibilidad σ(a,b).** Concordancia corregida por la discordancia; mide qué tan creíble es que *a* sobreclasifica a *b*.

**Δ-LCOE.** Precio de bolsa menos LCOE; positivo si el proyecto es más barato que la bolsa.

**Destilación.** Procedimiento de ELECTRE III que ordena las alternativas extrayendo sucesivamente la mejor (descendente) o la peor (ascendente).

**Discordancia.** Medida de la oposición de un criterio a la afirmación «a es al menos tan bueno como b».

**DPBP.** Período de recuperación descontado de la inversión.

**EGS.** Sistema geotérmico mejorado; roca caliente con fracturas creadas artificialmente.

**Entalpía del líquido saturado.** Energía por kilogramo del agua en el punto de ebullición a una temperatura dada; permite elegir la tecnología.

**Factor de capacidad (FC).** Energía producida en un año respecto a la que produciría operando siempre a potencia nominal.

**Factor de recuperación (Rf).** Fracción del calor almacenado que se puede extraer.

**Flash.** Ciclo en que el fluido bifásico se separa en vapor y agua; el vapor mueve la turbina.

**Heat-in-Place (HIP).** Método volumétrico de estimación del calor almacenado.

**Inferido.** Polígono fuera del radio de 1,5 km del reservorio; no compite en el ranking oficial.

**Comprobado.** Polígono que toca el reservorio o está a menos de 1,5 km de él.

**LCOE.** Costo nivelado de energía, en USD/MWh.

**Monte Carlo.** Técnica que repite el cálculo miles de veces con valores sorteados en intervalos.

**Número aleatorio común.** Uso de la misma semilla en todos los reservorios para que sean comparables.

**P10, P50, P90.** Percentiles de la distribución simulada: optimista, central y conservador.

**Polígono.** Porción del territorio donde se podría ubicar una planta.

**Porosidad.** Fracción de la roca ocupada por huecos que contienen fluido.

**Reservorio.** Volumen de roca que contiene el fluido geotérmico.

**Sobreclasificación.** Relación según la cual una alternativa se considera al menos tan buena como otra.

**TIR.** Tasa interna de retorno del proyecto.

**TRM.** Tasa representativa del mercado, cotización oficial del dólar en pesos.

**Umbral de indiferencia (q), de preferencia (p) y de veto (v).** Valores que definen cuánta diferencia importa en un criterio.

**Veto.** Diferencia tan grande en un criterio que bloquea la sobreclasificación sin importar los demás.

**VPN.** Valor presente neto de los flujos de caja.

**WACC.** Costo promedio ponderado del capital; tasa de descuento del proyecto.

**ZFG.** Capa de zonas factibles geotérmicas, con reservorios y polígonos candidatos.

---

## Fuentes de consulta

Alfaro, C. M., Rueda Gutiérrez, J. B., Casallas, Y. P., Rodríguez, G. Z., y Malo, J. E. (2020). *Estimación preliminar del potencial geotérmico de Colombia*. Servicio Geológico Colombiano. https://recordcenter.sgc.gov.co/B22/742_2021EstiPrePotGeotColombia/Documento/Pdf/EstiPrePotenGeoterColom.pdf

Congreso de la República de Colombia. (2014). *Ley 1715 de 2014, por medio de la cual se regula la integración de las energías renovables no convencionales al Sistema Energético Nacional*. Diario Oficial.

Garg, S. K., y Combs, J. (2015). A reformulation of USGS volumetric "heat in place" resource estimation method. *Geothermics, 55*, 150–158. https://doi.org/10.1016/j.geothermics.2015.02.004

Gehringer, M., y Loksha, V. (2012). *Geothermal handbook: Planning and financing power generation* (ESMAP Technical Report 002/12). Energy Sector Management Assistance Program, World Bank. https://esmap.org/node/2001

GIMEL – Universidad de Antioquia. (2015). *Costos nivelados de generación de electricidad en Colombia: generalidades*. Universidad de Antioquia.

IRENA. (2017). *Geothermal power: Technology brief*. International Renewable Energy Agency. https://www.irena.org/publications/2017/Aug/Geothermal-power-Technology-brief

Ministerio de Ambiente, Vivienda y Desarrollo Territorial. (2006). *Resolución 627 de 2006, por la cual se establece la norma nacional de emisión de ruido y ruido ambiental*.

Muffler, L. J. P., y Cataldi, R. (1978). Methods for regional assessment of geothermal resources. *Geothermics, 7*(2–4), 53–89.

Roy, B. (1978). ELECTRE III: Un algorithme de classements fondé sur une représentation floue des préférences en présence de critères multiples. *Cahiers du CERO, 20*(1), 3–24.

Saaty, T. L. (1980). *The analytic hierarchy process*. McGraw-Hill.

Wagner, W., Cooper, J. R., Dittmann, A., Kijima, J., Kretzschmar, H.-J., Kruse, A., Mareš, R., Oguchi, K., Sato, H., Stöcker, I., Šifner, O., Takaishi, Y., Tanishita, I., Trübenbach, J., y Willkommen, T. (2000). The IAPWS Industrial Formulation 1997 for the thermodynamic properties of water and steam. *Journal of Engineering for Gas Turbines and Power, 122*(1), 150–184.

Williams, C. F., Reed, M. J., y Mariner, R. H. (2008). *A review of methods applied by the U.S. Geological Survey in the assessment of identified geothermal resources* (Open-File Report 2008-1296). U.S. Geological Survey. https://pubs.usgs.gov/publication/ofr20081296

Zarrouk, S. J., y Moon, H. (2014). Efficiency of geothermal power plants: A worldwide review. *Geothermics, 51*, 142–153. https://doi.org/10.1016/j.geothermics.2013.11.001

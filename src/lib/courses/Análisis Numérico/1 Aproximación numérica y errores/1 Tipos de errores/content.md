---
number: 1
title: "Tipos de errores y cálculo del error"
description: "Lorem ipsum dolor sit amet"
---
## Tipos de errores

### Error inherente

En muchas ocasiones, los datos con los que se inician los cálculos contienen un cierto error, debido a que se han obtenido mediante la medida experimental de una determinada magnitud física.

Linea de prueba.

![Medición](/course-images/analisis-numerico/tema-1/1/medicion.jpg)
### Error de truncamiento

Existen muchos algoritmos que requieren la ejecución de un número infinito de instrucciones para hallar la solución exacta de un determinado problema. Puesto que es totalmente imposible realizar infinitas operaciones, el proceso debe truncarse. Al error por la finalización prematura de un proceso se le denomina error de truncamiento.

$$
f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(x_0)}{n!}(x - x_0)^n
$$
### Error de redondeo

Cuando se almacena un número real en una computadora se puede cometer un error, y a éste se le llama de redondeo.

![Trascendentes](/course-images/analisis-numerico/tema-1/1/trascendentes.jpg)
## Cálculo del error

### Error absoluto

$$\color{blue}{e_{abs}=|V_{real}-V_{aprox}|}$$

Donde $\color{blue}V_{real}$ es el valor real de la variable y $\color{blue}V_{aprox}$ es el valor aproximado de la misma.

### Error relativo

$$\color{red}e_r=\frac{e_{abs}}{|V_{real}|}=\left|\frac{V_{real}-V_{aprox}}{V_{real}}\right|$$

### Error relativo porcentual

$$\color{dodgerblue}e_p=\frac{e_{abs}}{|V_{real}|} \times 100 \%=\left| \frac{V_{real}-V_{aprox}}{V_{real}} \right| \times 100 \%$$
## Ejemplo

**Problema:** Calcule el error absoluto, relativo y porcentual cometido al aproximar el valor de $e$, empleando cuatro términos de la serie:
$$
e=\sum_{k=0}^{\infty}\frac{1}{k!}
$$
Tome como valor verdadero $e$ redondeado a cinco cifras decimales, y aplique el mismo criterio para los resultados.

**Solución:**

El valor verdadero es $V_{real}=2.71828$.

El valor aproximado es $V_{aprox} = \frac{1}{0!} + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!}=8/3 \approx 2.66667$

$$
{\color{blue}{e_{abs}=|V_{real}-V_{aprox}|}} = |2.71828-2.66667| = 0.05161.
$$
$$
{\color{red}{e_r=\frac{e_{abs}}{|V_{real}|}=\left| \frac{V_{real}-V_{aprox}}{V_{real}} \right|}} = \left|\frac{2.71828-2.66667}{2.71828}\right| = 0.01899.
$$

$$
\color{dodgerblue}{e_p=\frac{e_{abs}}{|V_{real}|} \times 100 \%=\left| \frac{V_{real}-V_{aprox}}{V_{real}} \right| \times 100 \%}
$$
$$
{\color{dodgerblue}e_p} = \left|\frac{2.71828-2.66667}{2.71828} \right| \times 100 \% = 1.89863\%.
$$

---
number: 4
title: "Tipos de errores y cálculo del error"
description: "Errores inherente, de truncamiento y de redondeo; cálculo del error absoluto, relativo y porcentual."
hasVideo: true
videoLink: "https://www.youtube.com/embed/u4fm04RkieE"
---
## Tipos de errores numéricos

### Error inherente

> **Definición**
>
> En muchas ocasiones, los datos con los que se inician los cálculos ya contienen un cierto error de origen. Este error surge debido a que los datos se han obtenido mediante la **medida experimental** de una determinada magnitud física.

Por ejemplo: La tolerancia de fabricación de una pieza, el ruido en la señal de un sensor, o la resolución limitada de un instrumento analógico.

![Error inherente](/course-images/analisis-numerico/tema-1/4/medicion.jpg)

### Error de truncamiento

> **El problema del infinito**
>
> Existen muchos algoritmos que requieren la ejecución de un número *infinito* de instrucciones para hallar la solución exacta. Puesto que es computacionalmente imposible realizar infinitas operaciones, el proceso matemático debe cortarse.

Al error generado por la finalización prematura de un proceso se le denomina **error de truncamiento**. El caso más representativo es aproximar funciones trascendentes utilizando solo los primeros términos de una **Serie de Taylor**.

![Error de truncamiento](/course-images/analisis-numerico/tema-1/4/taylor.png)

### Error de redondeo

> **Consecuencia de la memoria finita**
>
> Como analizamos en el estándar IEEE 754, la mantisa de un equipo de cómputo está limitada (ej. 52 bits). Cuando se almacena un número real o se operan dos valores con muchas cifras, la máquina se ve obligada a ajustar el último dígito conservado.

A la discrepancia entre el valor real y el valor ajustado por la capacidad de la memoria se le llama **error de redondeo**.

![Error de redondeo](/course-images/analisis-numerico/tema-1/4/trascendentes.jpg)

## Cálculo del error

### Métricas para el cálculo del error

Sea $V_{\text{real}}$ el valor verdadero de la variable y $V_{\text{aprox}}$ el valor aproximado, definimos las siguientes métricas:

> **Error absoluto ($e_{\text{abs}}$)**
>
> Mide la magnitud total de la discrepancia, sin importar el signo:
>
> $$
> e_{\text{abs}} = |V_{\text{real}} - V_{\text{aprox}}|
> $$

> **Error relativo ($e_r$) y porcentual ($e_p$)**
>
> Normaliza el error respecto al valor real, indicando qué tan grave es el error en proporción a la magnitud medida:
>
> $$
> e_r = \left| \frac{V_{\text{real}} - V_{\text{aprox}}}{V_{\text{real}}} \right| \hspace{1.5cm} e_p = e_r \times 100 \%
> $$

### Ejemplo de aplicación

**Problema:** Calcule el error absoluto, relativo y porcentual cometido al aproximar el valor del número de Euler ($e$), empleando los primeros cuatro términos de la serie de Maclaurin de $e^x$ evaluada en $x=1$:

$$
e = \sum_{k=0}^{\infty}\frac{1}{k!}
$$

*Nota:* Tome como valor verdadero $e$ redondeado a cinco cifras decimales, y aplique el mismo criterio para los resultados.

> **Solución (fase de datos)**
>
> - **Valor verdadero:** $V_{\text{real}} = 2.71828$
>
> - **Valor aproximado:** $V_{\text{aprox}} = \frac{1}{0!} + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} = \frac{8}{3} \approx 2.66667$

### Ejemplo de aplicación (cálculos)

Sustituyendo los datos ($V_{\text{real}} = 2.71828$ y $V_{\text{aprox}} = 2.66667$) en las fórmulas:

**1. Error Absoluto:**

$$
e_{\text{abs}} = |V_{\text{real}} - V_{\text{aprox}}| = |2.71828 - 2.66667| = \mathbf{0.05161}
$$

**2. Error Relativo:**

$$
e_r = \left| \frac{e_{\text{abs}}}{V_{\text{real}}} \right| = \left| \frac{0.05161}{2.71828} \right| \approx \mathbf{0.01899}
$$

**3. Error Relativo Porcentual:**

$$
e_p = e_r \times 100 \% = 0.0189863\ldots \times 100 \% \approx \mathbf{1.89863 \%}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

3.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

---
number: 5
title: "Métodos numéricos, estabilidad y convergencia"
description: "Exactitud y precisión, estabilidad y convergencia de los métodos numéricos."
hasVideo: true
videoLink: "https://www.youtube.com/embed/9A1wxiamOyM"
---
## Métodos numéricos

### Concepto de métodos numéricos

> **Definición [2]**
>
> Son técnicas (algoritmos) mediante las cuales es posible formular problemas matemáticos de tal forma que puedan ser resueltos empleando únicamente **operaciones aritméticas**.

> **El rol de la computadora**
>
> A pesar de que existe una amplia gama de métodos numéricos, todos comparten una característica: invariablemente involucran una gran cantidad de operaciones aritméticas repetitivas y tediosas.
>
> Con el desarrollo de computadoras digitales rápidas y eficientes, el rol de los métodos numéricos en la solución de problemas de ingeniería se ha incrementado considerablemente en años recientes.

### Tipos de métodos numéricos

De acuerdo con la forma en que se aproximan a la solución, se pueden clasificar principalmente en:

> **Métodos de aproximaciones sucesivas**
>
> Parten de una aproximación inicial $x_0$ a la solución $x$, y mediante la aplicación reiterada de una o varias fórmulas de recurrencia, proporcionan aproximaciones $x_1, x_2, \dots, x_n$ a la solución $x$.  
> **Ejemplo:** $s_k = s_{k-1} + \frac{1}{k!}$, con $s_0=1$.

> **Métodos paso a paso**
>
> Parten de uno o más valores iniciales y utilizan una fórmula de recurrencia, pero se utilizan para obtener aproximaciones a la solución de **una sucesión de números** a lo largo de un dominio, en lugar de un solo valor puntual.  
> **Ejemplo:** $F_k = F_{k-2} + F_{k-1}$, con $F_0 = F_1 = 1$.

## Exactitud y precisión

### Exactitud vs. precisión

En el análisis numérico, los errores se evalúan en función de dos conceptos fundamentales que no deben confundirse:

> **Exactitud**
>
> Se refiere a qué tan cercano está el valor calculado (o medido) del **valor verdadero** o real. Un método es exacto si su sesgo respecto a la solución analítica es mínimo o nulo.

> **Precisión**
>
> Se refiere a qué tan cercanos están entre sí los valores calculados en iteraciones o mediciones sucesivas (su **dispersión**), independientemente de si están cerca del valor real. Computacionalmente, también alude a la cantidad de cifras significativas utilizadas en el proceso.

### Analogía: exactitud y precisión

Para visualizar la diferencia entre ambos conceptos, se suele utilizar la analogía del tiro al blanco, donde el centro de la diana es el valor verdadero:

- **Alta exactitud, alta precisión:** Todos los intentos dan en el centro (el método es consistente y acierta en la solución real).

- **Baja exactitud, alta precisión:** Los intentos están muy juntos entre sí, pero lejos del centro (el método es consistente, pero tiene un sesgo o error sistemático).

- **Alta exactitud, baja precisión:** Los intentos están muy dispersos, pero su punto medio o promedio se ubica justo en el centro.

- **Baja exactitud, baja precisión:** Los intentos están sumamente dispersos y lejos de la solución real.

## Estabilidad

### Concepto de estabilidad

Es indispensable elegir métodos que produzcan resultados robustos frente a ligeras perturbaciones.

> **Método estable**
>
> Un algoritmo es estable si pequeños cambios en los datos iniciales (o pequeños errores de redondeo durante el proceso) producen cambios correspondientemente **pequeños** en los resultados finales.

> **Método inestable**
>
> Si los pequeños errores iniciales se amplifican desproporcionadamente arruinando el resultado, el algoritmo es inestable.  
> *Nota:* Algunos algoritmos son **condicionalmente estables** (solo funcionan bien bajo ciertas elecciones de datos iniciales o tamaños de paso).

### Crecimiento del error

Suponga que se introduce un error de magnitud $e_0 > 0$ en cierta etapa de los cálculos, y se denota por $e_n$ la magnitud de dicho error después de $n$ operaciones sucesivas.

> **Crecimiento lineal (aceptable)**
>
> Si el error crece de la forma $e_n \approx C \cdot n \cdot e_0$, donde $C$ es una constante independiente de $n$, se dice que el crecimiento es lineal. Es típico de algoritmos estables.

> **Crecimiento exponencial (peligroso)**
>
> Si el error crece de la forma $e_n \approx C^n \cdot e_0$ para alguna constante $C > 1$, el crecimiento del error es exponencial. Esto es característico de algoritmos inestables.

### Comportamiento de la estabilidad

El impacto visual de un algoritmo inestable frente a uno estable al propagar el error de redondeo a través de las iteraciones.

![Comportamiento de la estabilidad](/course-images/analisis-numerico/tema-1/5/c3_estabilidad.png)

*Figura 1: Crecimiento estable e inestable del error.*

## Convergencia

### Concepto de convergencia

En términos matemáticos formales:

> **Convergencia de una sucesión**
>
> Se dice que una sucesión de aproximaciones numéricas $x_1, x_2, x_3, \dots$ **converge** a un valor real $x$ si para todo $\epsilon > 0$ (un margen de tolerancia), existe un entero $m$, tal que para todo entero $n > m$, se cumple estrictamente que:
>
> $$
> \left| x - x_n \right| < \epsilon
> $$

![Concepto de convergencia](/course-images/analisis-numerico/tema-1/5/convergencia.png)

### Criterio práctico de convergencia

En la práctica, al aplicar un método de aproximaciones sucesivas, **no se conoce de antemano el valor real $x$**, por lo que la definición estricta no puede evaluarse directamente.

Si el método converge, la distancia entre iteraciones consecutivas debe ir disminuyendo sistemáticamente. Es decir, la diferencia en valor absoluto de las últimas dos aproximaciones debe ser menor que la de las iteraciones previas:

$$
\left| x_n - x_{n-1} \right| < \left| x_{n-1} - x_{n-2} \right|
$$

> **Criterio de parada [2, cap. 3]**
>
> $$
> \left| x_n - x_{n-1} \right|  < \text{Tolerancia}
> $$

**¡Cuidado!** Esto asume que el método converge rápidamente. En algoritmos de convergencia lenta, la diferencia entre iteraciones puede ser muy pequeña (cumpliendo la tolerancia) aunque el error absoluto real siga siendo significativamente grande.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

3.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

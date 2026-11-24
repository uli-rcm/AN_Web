---
number: 2
title: "Método de bisección"
description: "Método de bisección para aproximar raíces y condiciones para detener el algoritmo."
---
## Método de bisección

### Descripción del método

> **Método de bisección**
>
> Suponga que $f$ es una función continua definida en el intervalo $[a,b]$ con $f(a)$ y $f(b)$ de signos distintos.

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG1.png)

> **Método de bisección**
>
> De acuerdo con el teorema del valor intermedio, existe un número $\bar{x}$ en $(a,b)$ tal que $f(\bar{x})=0$.

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG2.png)

> **Método de bisección**
>
> El método requiere dividir varias veces a la mitad los subintervalos de $[a,b]$ y, en cada paso, localizar la mitad que contenga a $\bar{x}$.

$$
x_m = \frac{a+b}{2}
$$

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG3.png)

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG4.png)

## Condiciones para detener el algoritmo

### Condiciones de parada

**Error absoluto aproximado:**

$$
\varepsilon_a = |x_{i+1} - x_i| < \varepsilon_s.
$$

**Error relativo aproximado:**

$$
\varepsilon_r = \left| \frac{x_{i+1} - x_i}{x_{i+1}} \right| < \varepsilon_s, \quad x_{i+1} \neq 0.
$$

**Valor de la función:**

$$
|f(x_{i+1})| < \varepsilon_s.
$$

donde $\varepsilon_s$ es la tolerancia preestablecida [3, cap. 3].

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

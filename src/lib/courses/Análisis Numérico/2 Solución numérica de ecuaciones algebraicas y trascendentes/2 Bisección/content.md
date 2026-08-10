---
number: 2
title: Método de bisección
description: Lorem ipsum dolor sit amet
---
## Descripción del método

> Suponga que $f$ es una función continua definida en el intervalo $[a,b]$ con $f(a)$ y $f(b)$ de signos distintos.

![BG1](/course-images/analisis-numerico/tema-2/2/BG1.png)

> De acuerdo con el teorema del valor intermedio, existe un número $\bar{x}$ en $(a,b)$ tal que $f(\bar{x})=0$.

![BG2](/course-images/analisis-numerico/tema-2/2/BG2.png)
> El método requiere dividir varias veces a la mitad los subintervalos de $[a,b]$ y, en cada paso, localizar la mitad que contenga a $\bar{x}$.

$$
x_m = \frac{a+b}{2}
$$

![BG3](/course-images/analisis-numerico/tema-2/2/BG3.png)

## Condiciones para detener el algoritmo

### Condiciones de parada

**Error absoluto aproximado:**
$$
e_a = |x_n - x_{n-1}| < \epsilon
$$
**Error relativo aproximado:**
$$
e_r = \left| \frac{x_n - x_{n-1}}{x_n} \right| < \epsilon, \ x_n \not = 0
$$
**Valor de la función:**
$$
|f(x_n)| < \epsilon
$$

## Referencias

- R. L. Burden and J. D. Faires, *Análisis numérico*. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, *Numerical Methods for Engineers*. 7a ed., McGraw-Hill, USA, 2015.
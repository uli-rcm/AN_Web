---
number: 3
title: Método de interpolación lineal (Regla falsa)
description: Lorem ipsum dolor sit amet
---
## Descripción del método

Suponga que $f$ es una función continua definida en el intervalo $[a,b]$ con $f(a)$ y $f(b)$ de signos distintos.

![BG1](/course-images/analisis-numerico/tema-2/3/BG1.png)

La primera aproximación de $\bar{x}$ se elige como la intersección en $x$ de la línea que une $(a,f(a))$ y $(b,f(b))$.

Y la expresión para calcular el punto de intersección de dicha recta con el eje $x$ es:
$$
x_r = b - \frac{f(b)(b-a)}{f(b)-f(a)}
$$

![RF1](/course-images/analisis-numerico/tema-2/3/RF1.png)

> Para decidir con cuál secante se calculará la siguiente $x_r$ se verifica el signo de $f(a)f(x_r)$. Si dicho valor es negativo, entonces $a$ y $x_r$ encierran una raíz, de lo contrario, ésta se encuentra entre $x_r$ y $b$.

![RF2](/course-images/analisis-numerico/tema-2/3/RF2.png)

Posteriormente se asignan las variables $a$ y $b$, según corresponda, y se realiza el procedimiento iterativamente.

![RF3](/course-images/analisis-numerico/tema-2/3/RF3.png)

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

- R. L. Burden and J. D. Faires, Análisis numérico. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, Numerical Methods for Engineers. 7a ed., McGraw-Hill, USA, 2015.
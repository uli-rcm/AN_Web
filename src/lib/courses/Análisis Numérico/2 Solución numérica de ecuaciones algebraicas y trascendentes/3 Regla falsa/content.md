---
number: 3
title: "Interpolación lineal (regla falsa)"
description: "Método de interpolación lineal (regla falsa) para aproximar raíces de ecuaciones."
---
## Método de interpolación lineal

### Descripción del método

> **Método de interpolación lineal**
>
> Suponga que $f$ es una función continua definida en el intervalo $[a,b]$ con $f(a)$ y $f(b)$ de signos distintos.

![Descripción del método](/course-images/analisis-numerico/tema-2/3/BG1.png)

> **Método de interpolación lineal**
>
> La primera aproximación de $\bar{x}$ se elige como la intersección en $x$ de la línea que une $(a,f(a))$ y $(b,f(b))$.

![Descripción del método](/course-images/analisis-numerico/tema-2/3/RF1.png)

Y la expresión para calcular el punto de intersección de dicha recta con el eje $x$ es:

$$
x_r = b - \frac{f(b)(b-a)}{f(b)-f(a)}
$$

> **Método de interpolación lineal**
>
> Para decidir con cuál secante se calculará la siguiente $x_r$ se verifica el signo de $f(a)f(x_r)$. Si dicho valor es negativo, la raíz está entre $a$ y $x_r$; si es positivo, entre $x_r$ y $b$, y si es cero, $x_r$ es la raíz.

![Descripción del método](/course-images/analisis-numerico/tema-2/3/RF2.png)

> **Método de interpolación lineal**
>
> Posteriormente se asignan las variables $a$ y $b$, según corresponda, y se realiza el procedimiento iterativamente.

![Descripción del método](/course-images/analisis-numerico/tema-2/3/RF3.png)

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

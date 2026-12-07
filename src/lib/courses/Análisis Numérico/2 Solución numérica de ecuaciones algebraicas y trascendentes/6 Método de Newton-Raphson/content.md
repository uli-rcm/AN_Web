---
number: 6
title: "Método de Newton-Raphson"
description: "Deducción del método de Newton-Raphson y condiciones para detener el algoritmo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/yrea_Zb89LY"
---
## Método de Newton-Raphson

Como se mencionó, los métodos abiertos emplean una fórmula recursiva para predecir la raíz.

Dicha expresión puede obtenerse de distintas maneras, y una de ellas es el llamado método de Newton-Raphson.

Dicho algoritmo puede deducirse gráficamente de la siguiente manera: la aproximación de la raíz se obtiene como la intersección con el eje $x$ de la recta tangente a $f(x)$, en el punto $(x_i,f(x_i))$.

## Deducción del método

### Método de Newton-Raphson: deducción

$$
\frac{f(x_i)}{x_i-x_{i+1}} = f'(x_i),
$$

$$
\frac{f(x_i)}{f'(x_i)} = x_i-x_{i+1},
$$

$$
\boxed{x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)}.}
$$

La expresión anterior define el método de Newton-Raphson, que requiere $f'(x_i) \neq 0$.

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

## Ejercicios resueltos

### Ejercicio 1: las dos raíces de un polinomio

> **Enunciado.** Aproxime las raíces de $f(x) = x^2 - 2x - 3 = 0$ con el método de Newton-Raphson, redondeando a tres cifras decimales:
>
> a) con $x_0 = \sqrt{5} = 2.236$ y $\varepsilon_s = 0.3$;
>
> b) con $x_0 = -3$ y $\varepsilon_s = 0.001$.

**Solución.** Como $f'(x) = 2x - 2$, la fórmula de iteración es

$$
x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)} = x_i - \frac{x_i^2 - 2x_i - 3}{2x_i - 2}.
$$

**a)** Con $x_0 = 2.236$:

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $2.236$ | — |
| $1$ | $3.236$ | $1.000$ |
| $2$ | $3.012$ | $0.224 \;(<\varepsilon_s)$ |
| $3$ | $3.000$ | $0.012$ |
| $4$ | $3.000$ | $0.000$ |

El criterio $\varepsilon_a < 0.3$ se cumple en la iteración 2 ($x_2 \approx 3.012$); dos iteraciones más llevan a $\bar{x} = 3.000$.

**b)** Con $x_0 = -3$:

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $-3.000$ | — |
| $1$ | $-1.500$ | $1.500$ |
| $2$ | $-1.050$ | $0.450$ |
| $3$ | $-1.001$ | $0.049$ |
| $4$ | $-1.000$ | $0.001$ |
| $5$ | $-1.000$ | $0.000$ |

**Resultado.** a) $\bar{x} \approx 3.000$; b) $\bar{x} \approx -1.000$. El valor inicial determina a cuál de las dos raíces converge el método. Compare con el método del punto fijo: con el mismo $x_0 = \sqrt{5}$, $g_1$ llevó a la otra raíz, $-1$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

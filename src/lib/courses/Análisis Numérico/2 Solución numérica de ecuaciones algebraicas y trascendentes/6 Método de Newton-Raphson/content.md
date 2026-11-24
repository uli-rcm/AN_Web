---
number: 6
title: "Método de Newton-Raphson"
description: "Deducción del método de Newton-Raphson y condiciones para detener el algoritmo."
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

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

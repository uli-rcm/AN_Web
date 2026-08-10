---
number: 6
title: Método de Newton-Raphson
description: Lorem ipsum dolor sit amet
---
## Definición del método

Como se mencionó, los métodos abiertos emplean una fórmula recursiva para predecir la raíz.

Dicha expresión puede obtenerse de distintas maneras, y una de ellas es el llamado método de Newton-Raphson.

Dicho algoritmo puede deducirse gráficamente de la siguiente manera: la aproximación de la raíz se obtiene como la intersección con el eje $x$ de la recta tangente a $f(x)$, en el punto $(x_i,f(x_i))$.

$$
\frac{f(x_i)}{x_i-x_{i+1}} = f'(x_i),
$$
$$
\frac{f(x_i)}{f'(x_i)} = x_i-x_{i+1},
$$
$$
\boxed{x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)}.}
$$
La expresión anterior define el método de Newton-Raphson.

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
---
number: 5
title: Método del punto fijo
description: Lorem ipsum dolor sit amet
---
## Definición del método

Como se mencionó, los métodos abiertos emplean una fórmula para predecir la raíz.  

Esta expresión puede obtenerse como una iteración simple de punto fijo, al arreglar la ecuación $f(x)=0$ de tal modo que $x$ esté en el miembro derecho de la ecuación:
$$
x_{i+1} = g(x_i)
$$
La transformación se realiza mediante operaciones algebraicas o simplemente sumando $x$ a cada lado de la ecuación original.

### Ejemplo 1
$f(x)=x^2-2x-3=0$, se despeja a $x$
$$
2x = x^2-3,
$$
$$
x = \frac{x^2-3}{2},
$$
y finalmente se colocan los subíndices correspondientes.
$$
x_{i+1} = g(x_i) = \frac{x_{i}^2-3}{2}.
$$

### Ejemplo 2
$f(x)=x^2-2x-3=0$, se despeja a $x$.
$$
x^2 = 2x + 3,
$$
$$
x = \pm \sqrt{2x + 3},
$$

y finalmente se colocan los subíndices correspondientes para las dos opciones.
$$
x_{i+1} = g(x_i) = 
\left\{ 
\begin{matrix}
\sqrt{2x_i + 3} \\
- \sqrt{2x_i + 3}
\end{matrix}
\right.
$$
### Ejemplo
$f(x)=\mathrm{sen}(x)=0$, se suma $x$ en ambos miembros.

$$
x=\mathrm{sen}(x) + x,
$$
y finalmente se colocan los subíndices correspondientes. 
$$
x_{i+1} = g(x_i) = \mathrm{sen}(x_i) + x_i.
$$

Cabe mencionar que $x$ es una función de sí misma, por lo que obtuvo una expresión recursiva, es decir, que dado un valor de $x_i$ puede obtenerse un valor siguiente $x_{i+1}$. \pause Además, si los valores consecutivos de $x_i$ forman una sucesión convergente $\left\{ x_n \right\}$, el valor al que converge dicha sucesión es una raíz de $f(x)$ (teorema del punto fijo). \pause En la siguiente figura se muestra la forma en que puede converger o divergir el algoritmo.

![Punto fijo](/course-images/analisis-numerico/tema-2/5/c5_PuntoFijo.png)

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
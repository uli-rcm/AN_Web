---
number: 5
title: "Método del punto fijo (aproximaciones sucesivas)"
description: "Método del punto fijo (aproximaciones sucesivas) y condiciones para detener el algoritmo."
---
## Método del punto fijo

Como se mencionó, los métodos abiertos emplean una fórmula para predecir la raíz. Esta expresión puede obtenerse como una iteración simple de punto fijo, al arreglar la ecuación $f(x)=0$ de tal modo que $x$ quede despejada en el miembro izquierdo de la ecuación:

$$
x_{i+1} = g(x_i),
$$

La transformación se realiza mediante operaciones algebraicas o simplemente sumando $x$ a cada lado de la ecuación original.

> **Ejemplo.**
>
> - $f(x)=x^2-2x-3=0$, se despeja a $x$.
>
>   $$
>   2x = x^2-3,
>   $$
>   $$
>   x = \frac{x^2-3}{2},
>   $$
>
>   y finalmente se colocan los subíndices correspondientes.
>
>   $$
>   x_{i+1} = g(x_i) = \frac{x_{i}^2-3}{2}.
>   $$

> **Ejemplo.**
>
> - $f(x)=x^2-2x-3=0$, se despeja a $x$.
>
>   $$
>   x^2 = 2x + 3,
>   $$
>   $$
>   x = \pm \sqrt{2x + 3},
>   $$
>
>   y finalmente se colocan los subíndices correspondientes para las dos opciones.
>
>   $$
>   x_{i+1} = g(x_i) = 
>               \left\{ 
>               \begin{matrix}
>               \sqrt{2x_i + 3} \\
>               - \sqrt{2x_i + 3}
>               \end{matrix}
>               \right.
>   $$

> **Ejemplo.**
>
> - $f(x)=\operatorname{sen}(x)=0$, se suma $x$ en ambos miembros.
>
>   $$
>   x=\operatorname{sen}(x) + x,
>   $$
>
>   y finalmente se colocan los subíndices correspondientes.
>
>   $$
>   x_{i+1} = g(x_i) = \operatorname{sen}(x_i) + x_i.
>   $$

Cabe mencionar que $x$ es una función de sí misma, por lo que se obtuvo una expresión recursiva, es decir, que dado un valor de $x_i$ puede obtenerse un valor siguiente $x_{i+1}$. Además, si los valores consecutivos de $x_i$ forman una sucesión convergente $\left\{ x_i \right\}$ y $g$ es continua, el valor al que converge dicha sucesión es una raíz de $f(x)$. En la siguiente figura se muestra la forma en que puede converger o divergir el algoritmo.

![Método del punto fijo](/course-images/analisis-numerico/tema-2/5/c5_PuntoFijo.png)

Fuente: [3, cap. 6].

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

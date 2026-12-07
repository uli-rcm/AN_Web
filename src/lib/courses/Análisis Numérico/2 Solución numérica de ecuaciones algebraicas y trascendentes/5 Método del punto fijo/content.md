---
number: 5
title: "Método del punto fijo (aproximaciones sucesivas)"
description: "Método del punto fijo (aproximaciones sucesivas) y condiciones para detener el algoritmo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/ukuO4IkSa1g"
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

## Ejercicios resueltos

### Ejercicio 1: elección de la función de iteración

> **Enunciado.** Aproxime las raíces de $f(x) = x^2 - 2x - 3 = 0$ con el método del punto fijo, redondeando a tres cifras decimales y con $\varepsilon_s = 0.3$:
>
> a) con $g_1(x) = \dfrac{x^2 - 3}{2}$, partiendo de $x_0 = \sqrt{5} = 2.236$ y, después, de $x_0 = 10$;
>
> b) con $g_2(x) = \sqrt{2x + 3}$, partiendo de $x_0 = 10$.

**Solución.** Las dos funciones se obtienen despejando $x$ de $x^2 - 2x - 3 = 0$, cuyas raíces exactas son $x = -1$ y $x = 3$. El método itera $x_{i+1} = g(x_i)$; en la calculadora basta escribir la fórmula con la tecla ANS en lugar de $x_i$.

**a)** Con $g_1$ y $x_0 = 2.236$:

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $2.236$ | — |
| $1$ | $1.000$ | $1.236$ |
| $2$ | $-1.000$ | $2.000$ |
| $3$ | $-1.000$ | $0.000$ |

El método converge a la raíz $\bar{x} = -1$. En cambio, con $x_0 = 10$ los valores crecen sin control y el método diverge:

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $10.000$ | — |
| $1$ | $48.500$ | $38.500$ |
| $2$ | $1174.625$ | $1126.125$ |
| $3$ | $689870.445$ | $688695.820$ |

**b)** Con $g_2$ y $x_0 = 10$:

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $10.000$ | — |
| $1$ | $4.796$ | $5.204$ |
| $2$ | $3.548$ | $1.248$ |
| $3$ | $3.178$ | $0.370$ |
| $4$ | $3.059$ | $0.119 \;(<\varepsilon_s)$ |
| $5$ | $3.019$ | $0.040$ |
| $6$ | $3.006$ | $0.013$ |
| $7$ | $3.002$ | $0.004$ |
| $8$ | $3.001$ | $0.001$ |
| $9$ | $3.000$ | $0.001$ |
| $10$ | $3.000$ | $0.000$ |

El criterio $\varepsilon_a < 0.3$ se cumple en la iteración 4 ($x_4 \approx 3.059$); si se continúa, el método se estabiliza en $\bar{x} = 3.000$.

> **¿Por qué se comportan distinto?** El método converge cerca de una raíz $\bar{x}$ si $\lvert g'(\bar{x}) \rvert < 1$.
>
> - $g_1'(x) = x$: en $\bar{x} = 3$, $\lvert g_1'(3) \rvert = 3 > 1$, así que $g_1$ nunca puede converger a esa raíz y, partiendo de $x_0 = 10$, diverge. En $\bar{x} = -1$ se tiene $\lvert g_1'(-1) \rvert = 1$, el caso límite; con $x_0 = \sqrt{5}$ se llega a ella porque $g_1(1) = -1$ y $-1$ es un punto fijo exacto.
> - $g_2'(x) = \dfrac{1}{\sqrt{2x + 3}}$: en $\bar{x} = 3$, $g_2'(3) = \frac{1}{3} < 1$, por eso $g_2$ converge a esa raíz.

### Ejercicio 2: una raíz de $\operatorname{sen}(x) = 0$

> **Enunciado.** Aproxime una raíz de $f(x) = \operatorname{sen}(x) = 0$ con el método del punto fijo, usando $g(x) = \operatorname{sen}(x) + x$, $x_0 = 1$ y $\varepsilon_s = 0.001$. Redondee a cuatro cifras decimales.

**Solución.** $x = g(x)$ equivale a $\operatorname{sen}(x) = 0$. Iterando $x_{i+1} = \operatorname{sen}(x_i) + x_i$ (con la calculadora en radianes):

| $i$ | $x_i$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: |
| $0$ | $1.0000$ | — |
| $1$ | $1.8415$ | $0.8415$ |
| $2$ | $2.8051$ | $0.9636$ |
| $3$ | $3.1353$ | $0.3302$ |
| $4$ | $3.1416$ | $0.0063$ |
| $5$ | $3.1416$ | $0.0000$ |

**Resultado.** $\bar{x} \approx 3.1416$, es decir, el método converge a la raíz $\pi$. La convergencia es muy rápida porque $g'(x) = \cos(x) + 1$ vale $0$ en $x = \pi$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

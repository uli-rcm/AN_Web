---
number: 3
title: "Interpolación lineal (regla falsa)"
description: "Método de interpolación lineal (regla falsa) para aproximar raíces de ecuaciones."
hasVideo: true
videoLink: "https://www.youtube.com/embed/ixyJK-qZMik"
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

## Ejercicios resueltos

### Ejercicio 1: deducción de la fórmula

> **Enunciado.** Deduzca la expresión para calcular $x_r$, la intersección con el eje $x$ de la recta que une los puntos $(a, f(a))$ y $(b, f(b))$.

**Solución.** La pendiente de la recta que une ambos puntos es

$$
m = \frac{f(b) - f(a)}{b - a}.
$$

La misma recta pasa por $(x_r, 0)$ y $(b, f(b))$, así que su pendiente también es $m = \dfrac{f(b) - 0}{b - x_r}$. Igualando ambas expresiones:

$$
\frac{f(b)}{b - x_r} = \frac{f(b) - f(a)}{b - a}
\quad \Longrightarrow \quad
b - x_r = \frac{f(b)\,(b - a)}{f(b) - f(a)}
$$

y, al despejar,

$$
\boxed{x_r = b - \frac{f(b)\,(b - a)}{f(b) - f(a)}}
$$

### Ejercicio 2: regla falsa con tolerancia

> **Enunciado.** Aproxime la raíz de $f(x) = e^{x} - 3$ en el intervalo $[-1, 3]$ con el método de la regla falsa. Utilice redondeo a tres cifras decimales y $\varepsilon_s = 0.2$ para el error absoluto aproximado.

**Solución.** En cada iteración se calcula $x_r$ con la fórmula anterior y se conserva el subintervalo donde $f$ cambia de signo.

| $i$ | $a$ | $b$ | $f(a)$ | $f(b)$ | $x_r$ | $f(x_r)$ | $\varepsilon_a$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $-1.000$ | $3.000$ | $-2.632$ | $17.086$ | $-0.466$ | $-2.372$ | — |
| $2$ | $-0.466$ | $3.000$ | $-2.372$ | $17.086$ | $-0.043$ | $-2.042$ | $0.423$ |
| $3$ | $-0.043$ | $3.000$ | $-2.042$ | $17.086$ | $0.282$ | $-1.674$ | $0.325$ |
| $4$ | $0.282$ | $3.000$ | $-1.674$ | $17.086$ | $0.525$ | $-1.310$ | $0.243$ |
| $5$ | $0.525$ | $3.000$ | $-1.310$ | $17.086$ | $0.701$ | $-0.984$ | $0.176$ |

**Resultado.** En la iteración 5, $\varepsilon_a = 0.176 < 0.2$, por lo que $\bar{x} \approx 0.701$.

> **Observación.** La raíz exacta es $\ln 3 = 1.0986\ldots$, lejos de la aproximación obtenida. Como $f$ es convexa, el extremo $b = 3$ nunca cambia y los $x_r$ avanzan muy despacio: la diferencia entre dos aproximaciones consecutivas es pequeña aunque todavía se está lejos de la raíz. Con este método conviene usar una tolerancia más estricta o revisar también el valor de $\lvert f(x_r) \rvert$.

### Ejercicio 3: máximo de una función (opción múltiple)

> **Enunciado.** Considere la función
>
> $$
> g(x) = -5x^6 - 4x^4 + 3x + 4.
> $$
>
> Usando el método de interpolación lineal o regla falsa, determine el valor de $x$ donde la función alcanza su máximo. Tome el intervalo inicial $[a, b] = [0, 1.0]$ y realice iteraciones hasta que el error relativo entre aproximaciones sea menor que $24\,\%$. ¿Cuál es el valor aproximado de la raíz?
>
> (a) 0.127 &nbsp; (b) 0.064 &nbsp; (c) 0.234 &nbsp; (d) 0.32

**Solución.** El máximo de $g$ está en un punto crítico, es decir, en una raíz de su derivada. Se aplica entonces el método a

$$
f(x) = g'(x) = -30x^5 - 16x^3 + 3,
$$

con $f(0) = 3 > 0$ y $f(1) = -43 < 0$. El error relativo aproximado es $\varepsilon_r = \left\lvert \dfrac{x_i - x_{i-1}}{x_i} \right\rvert$.

| $i$ | $a$ | $b$ | $f(a)$ | $f(b)$ | $x_r$ | $f(x_r)$ | $\varepsilon_r$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $0.000$ | $1.000$ | $3.000$ | $-43.000$ | $0.065$ | $2.996$ | — |
| $2$ | $0.065$ | $1.000$ | $2.996$ | $-43.000$ | $0.126$ | $2.967$ | $48.41\,\%$ |
| $3$ | $0.126$ | $1.000$ | $2.967$ | $-43.000$ | $0.182$ | $2.898$ | $30.77\,\%$ |
| $4$ | $0.182$ | $1.000$ | $2.898$ | $-43.000$ | $0.234$ | $2.774$ | $22.22\,\%$ |

**Resultado.** En la iteración 4, $\varepsilon_r = 22.22\,\% < 24\,\%$, por lo que $x \approx 0.234$: **respuesta (c)**.

> **Observación.** El punto crítico exacto es $x = 0.5029\ldots$ Aquí ocurre lo mismo que en el ejercicio anterior: el extremo $b = 1$ queda fijo, la regla falsa converge lentamente y el criterio de error relativo se cumple todavía lejos de la raíz.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

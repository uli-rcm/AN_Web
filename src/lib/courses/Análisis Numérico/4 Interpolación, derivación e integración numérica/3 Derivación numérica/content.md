---
number: 3
title: "Derivación numérica"
description: "Deducción de fórmulas de derivación numérica a partir de diferencias finitas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/Muqzem555Mw"
---
## Introducción

El problema de la derivación numérica consiste en obtener el valor de las derivadas de una función tabulada, en algunos de sus puntos del intervalo definido por los valores de $x_0 \leq x \leq x_n$.

Se parte de que la función está tabulada con espaciamientos constantes, según la tabla:

|       $x$        | $y=f(x)$ |
|:----------------:|:--------:|
|      $x_0$       |  $y_0$   |
| $x_1 = x_0 + h$  |  $y_1$   |
| $x_2 = x_0 + 2h$ |  $y_2$   |
|     $\vdots$     | $\vdots$ |
| $x_n = x_0 + nh$ |  $y_n$   |

## Deducción del método

### Deducción de los esquemas de derivación

Se acepta que la función se puede aproximar por un polinomio de grado $j$, dado por:

$$
f(x) \approx p_j(x) = y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\binom{k}{3}
\Delta^3 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0
$$

Aproximación con interpolación de Newton.

Derivando con respecto a $x$,

$$
\frac{\mathrm{d}}{\mathrm{d}x} p_j(x) =  p'_j(x)
$$

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}x} \left[ y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\binom{k}{3}
\Delta^3 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
$$

Como el polinomio depende de $k$, se emplea la regla de la cadena.

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}k} \left[ y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\frac{\mathrm{d}k}{\mathrm{d}x}
$$

Para ello, recuerde que

$$
k=\frac{x-x_0}{h}, \quad \frac{\mathrm{d}k}{\mathrm{d}x} = \frac{1}{h}
$$

Para ello, recuerde que

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}k} \left[ y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\frac{1}{h}
$$

Para calcular las combinaciones, se emplea la expresión vista anteriormente:

$$
\binom{k}{i}
=
\frac{k(k-1)(k-2)(k-3)\cdots(k-i+1)}{i!}
$$

$$
\binom{k}{1}
=
k
$$

$$
\binom{k}{1}
=
k
$$

$$
\binom{k}{2}
=
\frac{k(k-1)}{2!}
=
\frac{k^2-k}{2}
$$

$$
\binom{k}{1}
=
k
$$

$$
\binom{k}{3}
=
\frac{k(k-1)(k-2)}{3!}
=
\frac{k^3-3k^2+2k}{6}
$$

Con ello, se obtiene:

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}k} \left[ y_0 +
k
\Delta y_0
+
\frac{k^2-k}{2}
\Delta^2 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\frac{1}{h}
$$

Con ello, se obtiene:

Por lo cual la primera aproximación de la primera derivada es,

$$
\begin{gathered}
p'_j(x) = \frac{1}{h} \left[
\Delta y_0
+
\frac{2k-1}{2}
\Delta^2 y_0
+
\frac{3k^2-6k+2}{6}
\Delta^3 y_0 \right. \\
\left.
+ 
\dots
+
\frac{\mathrm{d}}{\mathrm{d}k}
\binom{k}{j}
\Delta^j y_0 
\right]
\end{gathered}
$$

De la misma forma, se pueden obtener aproximaciones para las siguientes derivadas de la función.

Segunda derivada:

$$
p''_j(x) = \frac{1}{h^2} \left[
\Delta^2 y_0
+
(k-1)
\Delta^3 y_0 
+ 
\dots
+
\frac{\mathrm{d}^2}{\mathrm{d}k^2}
\binom{k}{j}
\Delta^j y_0 
\right]
$$

Segunda derivada:

Tercera derivada:

$$
p'''_j(x) = \frac{1}{h^3} \left[
\Delta^3 y_0 
+ 
\dots
+
\frac{\mathrm{d}^3}{\mathrm{d}k^3}
\binom{k}{j}
\Delta^j y_0 
\right]
$$

## Fórmulas de derivación

### Expansión de diferencias $\Delta^m y_0$

Las diferencias de orden $m$ de $y_0$ ($\Delta^m y_0$) se pueden calcular empleando los coeficientes del binomio de Newton o el triángulo de Pascal:

|        |     |     |     |     |     |     |     |     |     |
|-------:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $m=0$: |     |     |     |     |  1  |     |     |     |     |
| $m=1$: |     |     |     |  1  |     |  1  |     |     |     |
| $m=2$: |     |     |  1  |     |  2  |     |  1  |     |     |
| $m=3$: |     |  1  |     |  3  |     |  3  |     |  1  |     |
| $m=4$: |  1  |     |  4  |     |  6  |     |  4  |     |  1  |
|        |     |     |     |     |     |     |     |     |     |

Con lo anterior, y alternando signos, se obtiene:

$$
\begin{split}
\Delta y_0 &= y_1 - y_0 \\
\Delta^2 y_0 &= y_2 - 2y_1 + y_0 \\
\Delta^3 y_0 &= y_3 - 3y_2 + 3y_1 - y_0
\end{split}
$$

### Fórmulas para un polinomio de grado 1

$$
p'_1(x) = \frac{1}{h} \left[
\Delta y_0 \right] = \frac{y_1 - y_0}{h}
$$

$$
p''_1(x) = 0
$$

$$
p'''_1(x) = 0
$$

### Fórmulas para un polinomio de grado 2

$$
p'_2(x) = 
\frac{1}{h} \left[
\Delta y_0
+
\frac{2k-1}{2}
\Delta^2 y_0
\right] 
= 
\frac{1}{h} \left[
y_1 - y_0
+
\frac{2k-1}{2}
(y_2 - 2y_1 + y_0)
\right]
$$

$$
p''_2(x) = 
\frac{1}{h^2} \left[
\Delta^2 y_0
\right]
=
\frac{1}{h^2} \left[
y_2 - 2y_1 + y_0
\right]
$$

$$
p'''_2(x) = 0
$$

### Fórmulas para un polinomio de grado 3

$$
p'_3(x) 
= 
\frac{1}{h} \left[
\Delta y_0
+
\frac{2k-1}{2}
\Delta^2 y_0
+
\frac{3k^2-6k+2}{6}
\Delta^3 y_0
\right]
$$

$$
p'_3(x) 
= 
\frac{1}{h} \left[
y_1 - y_0
+
\frac{2k-1}{2}
(y_2 - 2y_1 + y_0)
\right.
$$

$$
\quad \quad \quad \quad \quad
\left.
+
\frac{3k^2-6k+2}{6}
(y_3 - 3y_2 + 3y_1 - y_0)
\right]
$$

$$
p''_3(x) = 
\frac{1}{h^2} \left[
\Delta^2 y_0 + (k-1)\Delta^3 y_0    
\right]
$$

$$
p''_3(x) = 
\frac{1}{h^2} \left[
y_2 - 2y_1 + y_0 + (k-1)(y_3 - 3y_2 + 3y_1 - y_0)
\right]
$$

$$
p'''_3(x) = 
\frac{1}{h^3} \left[
\Delta^3 y_0
\right]
=
\frac{1}{h^3} \left[
y_3 - 3y_2 + 3y_1 - y_0
\right]
$$

### Particularidades

Cabe mencionar que las derivadas se pueden aproximar en cualquier valor de $x \in [x_0,x_j]$, sustituyendo el valor correspondiente de $k$.

$$
k=\frac{x-x_0}{h}
$$

|       $x$        | $y=f(x)$ |
|:----------------:|:--------:|
|      $x_0$       |  $y_0$   |
| $x_1 = x_0 + h$  |  $y_1$   |
| $x_2 = x_0 + 2h$ |  $y_2$   |
|     $\vdots$     | $\vdots$ |
| $x_n = x_0 + nh$ |  $y_n$   |

## Ejercicios resueltos

### Ejercicio 1: aceleración con diferencias hacia adelante (opción múltiple)

> **Enunciado.** En la siguiente tabla se muestran mediciones de velocidad de un tren que circula a 90 km/h (25 m/s) y frena al llegar a una estación. Estime la aceleración del tren en el instante $t = 15\,\mathrm{s}$ con la fórmula de diferencias hacia adelante (dos puntos).
>
> | Tiempo $[\mathrm{s}]$ | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | Velocidad $[\mathrm{m/s}]$ | 25.00 | 21.35 | 17.40 | 13.10 | 8.75 | 4.20 | 0 |
>
> ¿Cuál es el valor de la aceleración? (a) $-0.860$ &nbsp; (b) $-0.865$ &nbsp; (c) $-0.850$ &nbsp; (d) $-0.870$

**Solución.** La aceleración es la derivada de la velocidad. La fórmula de dos puntos (polinomio de grado 1) con $x_0 = 15$, $x_1 = 20$ y $h = 5$ es

$$
p_1'(x) = \frac{y_1 - y_0}{h}
\quad\Longrightarrow\quad
a(15) \approx \frac{8.75 - 13.10}{5} = -0.870\ \mathrm{m/s^2}.
$$

**Resultado.** $a(15) \approx -0.870\ \mathrm{m/s^2}$: **respuesta (d)**.

> **Las otras opciones** corresponden a errores frecuentes: (a) es la fórmula de diferencias hacia atrás, $(13.10 - 17.40)/5$; (b) es la de diferencias centrales, $(8.75 - 17.40)/10$, y (c) es la de tres puntos hacia adelante.

### Ejercicio 2: aceleración en el último instante (opción múltiple)

> **Enunciado.** En la siguiente tabla se muestran mediciones de velocidad de un tren que frena al llegar a una estación. Estime la aceleración del tren en el instante $t = 30\,\mathrm{s}$ con la única fórmula de tres puntos aplicable.
>
> | Tiempo $[\mathrm{s}]$ | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | Velocidad $[\mathrm{m/s}]$ | 22.50 | 19.10 | 15.45 | 11.60 | 7.70 | 3.75 | 0 |
>
> ¿Cuál es el valor de la aceleración? (a) $-0.750$ &nbsp; (b) $-0.770$ &nbsp; (c) $-0.810$ &nbsp; (d) $-0.730$

**Solución.** Como $t = 30$ es el último dato, la única fórmula de tres puntos posible usa $t = 20, 25, 30$ ($x_0 = 20$, $h = 5$):

| $k$ | $x_k$ | $y_k$ |
| :---: | :---: | :---: |
| $0$ | $20$ | $7.70$ |
| $1$ | $25$ | $3.75$ |
| $2$ | $30$ | $0$ |

Con $k = \dfrac{30 - 20}{5} = 2$, la fórmula de grado 2 queda

$$
p_2'(x) = \frac{1}{h}\left[y_1 - y_0 + \frac{2k-1}{2}\left(y_2 - 2y_1 + y_0\right)\right],
$$

$$
a(30) \approx \frac{1}{5}\left[3.75 - 7.70 + \frac{3}{2}\left(0 - 2(3.75) + 7.70\right)\right] = -0.730\ \mathrm{m/s^2}.
$$

**Resultado.** $a(30) \approx -0.730\ \mathrm{m/s^2}$: **respuesta (d)**. Es la fórmula de diferencias hacia atrás de tres puntos, $\frac{y_0 - 4y_1 + 3y_2}{2h}$.

> **Las otras opciones** corresponden a errores frecuentes: (a) es la fórmula de dos puntos hacia atrás, $(0 - 3.75)/5$; (b) y (c) usan un $k$ equivocado: $k = 1$ da la aceleración en $t = 25$ y $k = 0$, la de $t = 20$.

### Ejercicio 3: primera y segunda derivadas a partir de una tabla

> **Enunciado.** Para la función definida por la siguiente tabla:
>
> | $x$ | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | $y = f(x)$ | 0.938 | 0.864 | 0.832 | 0.867 | 1.000 | 1.300 |
>
> a) Aproxime la primera derivada en el punto $x = 0.7$, utilizando fórmulas de derivación limitadas a primeras, segundas y terceras diferencias (todas las formas posibles de manera que sea una interpolación).
>
> b) Aproxime la segunda derivada en el punto $x = 1.1$, utilizando fórmulas de derivación limitadas a terceras diferencias.

**Tabla de diferencias** ($h = 0.2$):

| $x$ | $y$ | $\Delta y$ | $\Delta^2 y$ | $\Delta^3 y$ |
| :---: | :---: | :---: | :---: | :---: |
| $0.2$ | $0.938$ | $-0.074$ | $0.042$ | $0.025$ |
| $0.4$ | $0.864$ | $-0.032$ | $0.067$ | $0.031$ |
| $0.6$ | $0.832$ | $0.035$ | $0.098$ | $0.069$ |
| $0.8$ | $0.867$ | $0.133$ | $0.167$ |  |
| $1.0$ | $1.000$ | $0.300$ |  |  |
| $1.2$ | $1.300$ |  |  |  |

**a)** Para que sea interpolación, $x = 0.7$ debe quedar dentro de los puntos usados. Con $k = \dfrac{0.7 - x_0}{0.2}$, las fórmulas son

$$
\begin{aligned}
p_1'(x) &= \frac{1}{h}\,\Delta y_0, \\
p_2'(x) &= \frac{1}{h}\left[\Delta y_0 + \frac{2k-1}{2}\Delta^2 y_0\right], \\
p_3'(x) &= \frac{1}{h}\left[\Delta y_0 + \frac{2k-1}{2}\Delta^2 y_0 + \frac{3k^2 - 6k + 2}{6}\Delta^3 y_0\right].
\end{aligned}
$$

Por ejemplo, con grado 2 y $x_0 = 0.4$ ($k = 1.5$):

$$
p_2'(0.7) = \frac{1}{0.2}\left[0.832 - 0.864 + \frac{2(1.5) - 1}{2}\left(0.867 - 2(0.832) + 0.864\right)\right] = 0.175.
$$

Todas las formas posibles:

| Grado | Puntos | $x_0$ | $k$ | $f'(0.7)$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | $0.6, 0.8$ | $0.6$ | $0.5$ | $0.1750$ |
| 2 | $0.4, 0.6, 0.8$ | $0.4$ | $1.5$ | $0.1750$ |
| 2 | $0.6, 0.8, 1.0$ | $0.6$ | $0.5$ | $0.1750$ |
| 3 | $0.2, 0.4, 0.6, 0.8$ | $0.2$ | $2.5$ | $0.1698$ |
| 3 | $0.4, 0.6, 0.8, 1.0$ | $0.4$ | $1.5$ | $0.1685$ |
| 3 | $0.6, 0.8, 1.0, 1.2$ | $0.6$ | $0.5$ | $0.1606$ |

**Resultado a).** Las aproximaciones van de $0.1606$ a $0.1750$. La más confiable es la de grado 3 con $x_0 = 0.4$, porque el punto $x = 0.7$ queda en el centro de los datos: $f'(0.7) \approx 0.1685$. Tomando ese valor como referencia, la aproximación de grado 2 ($0.175$) tiene un error de $\lvert 0.1685 - 0.1750 \rvert = 0.0065$.

**b)** Para la segunda derivada con terceras diferencias se necesitan cuatro puntos que contengan a $x = 1.1$; la única opción es $x = 0.6, 0.8, 1.0, 1.2$ ($x_0 = 0.6$, $k = \frac{1.1 - 0.6}{0.2} = 2.5$), con $\Delta^2 y_0 = 0.098$ y $\Delta^3 y_0 = 0.069$:

$$
p_3''(x) = \frac{1}{h^2}\left[\Delta^2 y_0 + (k - 1)\Delta^3 y_0\right]
\quad\Longrightarrow\quad
p_3''(1.1) = \frac{1}{0.2^2}\left[0.098 + (2.5 - 1)(0.069)\right] = 5.038.
$$

**Resultado b).** $f''(1.1) \approx 5.038$. Como la función solo se conoce por la tabla, no hay un valor exacto con el cual comparar.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

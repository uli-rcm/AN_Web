---
number: 3
title: "Derivación numérica"
description: "Deducción de fórmulas de derivación numérica a partir de diferencias finitas."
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

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

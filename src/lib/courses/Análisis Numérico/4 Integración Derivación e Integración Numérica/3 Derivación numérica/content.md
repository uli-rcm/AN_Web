---
number: 3
title: Derivación numérica
description: Lorem ipsum dolor sit amet
---
## Introducción

El problema de la derivación numérica consiste en obtener el valor de las derivadas de una función tabulada, en algunos de sus puntos del intervalo definido por los valores de $x_0 \leq x \leq x_n$. 

Se parte de que la función está tabulada con espaciamientos constantes, según la siguiente tabla:

| $x$ | $y=f(x)$ |
| :---: | :---: |
| $x_0$ | $y_0$ |
| $x_1 = x_0 + h$ | $y_1$ |
| $x_2 = x_0 + 2h$ | $y_2$ |
| $\vdots$ | $\vdots$ |
| $x_n = x_0 + nh$ | $y_n$ |

## Deducción del método

Se acepta que la función se puede aproximar por un polinomio de grado $j$ utilizando la interpolación de Newton:

$$
f(x) \approx p_j(x) = y_0 +
\begin{pmatrix}
k \\
1
\end{pmatrix}
\Delta y_0
+
\begin{pmatrix}
k \\
2
\end{pmatrix}
\Delta^2 y_0
+
\begin{pmatrix}
k \\
3
\end{pmatrix}
\Delta^3 y_0
+
\dots
+
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0
$$

Derivando con respecto a $x$:

$$
\frac{\mathrm{d}}{\mathrm{d}x} p_j(x) =  p'_j(x)
$$

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}x} \left[ y_0 +
\begin{pmatrix}
k \\
1
\end{pmatrix}
\Delta y_0
+
\begin{pmatrix}
k \\
2
\end{pmatrix}
\Delta^2 y_0
+
\begin{pmatrix}
k \\
3
\end{pmatrix}
\Delta^3 y_0
+
\dots
+
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
$$

Como el polinomio depende de $k$, se emplea la regla de la cadena. Para ello, recuerde que:

$$
k=\frac{x-x_0}{h}, \quad \frac{\mathrm{d}k}{\mathrm{d}x} = \frac{1}{h}
$$

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}k} \left[ y_0 +
\begin{pmatrix}
k \\
1
\end{pmatrix}
\Delta y_0
+
\begin{pmatrix}
k \\
2
\end{pmatrix}
\Delta^2 y_0
+
\dots
+
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
\frac{\mathrm{d}k}{\mathrm{d}x}
$$

$$
p'_j(x) = \frac{\mathrm{d}}{\mathrm{d}k} \left[ y_0 +
\begin{pmatrix}
k \\
1
\end{pmatrix}
\Delta y_0
+
\begin{pmatrix}
k \\
2
\end{pmatrix}
\Delta^2 y_0
+
\dots
+
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
\frac{1}{h}
$$

Para calcular las combinaciones, se emplea la expresión de coeficientes binomiales:

$$
\begin{pmatrix}
k \\
i
\end{pmatrix}
=
\frac{k(k-1)(k-2)(k-3)\dots(k-i+1)}{i!}
$$

Desarrollando los primeros términos:

$$
\begin{pmatrix}
k \\
1
\end{pmatrix}
= k,
\quad
\begin{pmatrix}
k \\
2
\end{pmatrix}
= \frac{k^2-k}{2},
\quad
\begin{pmatrix}
k \\
3
\end{pmatrix}
= \frac{k^3-3k^2+2k}{6}
$$

Sustituyendo e igualando el operador de derivada respecto a $k$, la aproximación de la **primera derivada** queda de la siguiente forma:

$$
p'_j(x) = \frac{1}{h} \left[
\Delta y_0
+
\frac{2k-1}{2}
\Delta^2 y_0
+
\frac{3k^2-6k+2}{6}
\Delta^3 y_0
+ 
\dots
+
\frac{\mathrm{d}}{\mathrm{d}k}
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
$$

De la misma forma, se pueden obtener aproximaciones para la **segunda** y **tercera derivada**:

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
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
$$

$$
p'''_j(x) = \frac{1}{h^3} \left[
\Delta^3 y_0 
+ 
\dots
+
\frac{\mathrm{d}^3}{\mathrm{d}k^3}
\begin{pmatrix}
k \\
j
\end{pmatrix}
\Delta^j y_0 
\right]
$$

---

## Fórmulas de derivación

### Expansión de diferencias d^k y_0
Las diferencias de orden $k$ de $y_0$ ($\Delta^k y_0$) se pueden calcular empleando los coeficientes del binomio de Newton o alternando los signos sobre los renglones correspondientes del triángulo de Pascal:

$$
\begin{split}
\Delta y_0 &= y_1 - y_0 \\
\Delta^2 y_0 &= y_2 - 2y_1 + y_0 \\
\Delta^3 y_0 &= y_3 - 3y_2 + 3y_1 - y_0
\end{split}
$$

### Fórmulas para un polinomio de grado 1
$$
p'_1(x) = \frac{1}{h} \left[ \Delta y_0 \right] = \frac{y_1 - y_0}{h}
$$
$$
p''_1(x) = 0, \quad p'''_1(x) = 0
$$

### Fórmulas para un polinomio de grado 2
$$
p'_2(x) = \frac{1}{h} \left[ \Delta y_0 + \frac{2k-1}{2} \Delta^2 y_0 \right] = \frac{1}{h} \left[ y_1 - y_0 + \frac{2k-1}{2} (y_2 - 2y_1 + y_0) \right]
$$
$$
p''_2(x) = \frac{1}{h^2} \left[ \Delta^2 y_0 \right] = \frac{1}{h^2} \left[ y_2 - 2y_1 + y_0 \right]
$$
$$
p'''_2(x) = 0
$$

### Fórmulas para un polinomio de grado 3
$$
p'_3(x) = \frac{1}{h} \left[ \Delta y_0 + \frac{2k-1}{2} \Delta^2 y_0 + \frac{3k^2-6k+2}{6} \Delta^3 y_0 \right]
$$
$$
p'_3(x) = \frac{1}{h} \left[ y_1 - y_0 + \frac{2k-1}{2} (y_2 - 2y_1 + y_0) + \frac{3k^2-6k+2}{6} (y_3 - 3y_2 + 3y_1 - y_0) \right]
$$
$$
p''_3(x) = \frac{1}{h^2} \left[ \Delta^2 y_0 + (k-1)\Delta^3 y_0 \right] = \frac{1}{h^2} \left[ y_2 - 2y_1 + y_0 + (k-1)(y_3 - 3y_2 + 3y_1 - y_0) \right]
$$
$$
p'''_3(x) = \frac{1}{h^3} \left[ \Delta^3 y_0 \right] = \frac{1}{h^3} \left[ y_3 - 3y_2 + 3y_1 - y_0 \right]
$$

> **Particularidad:** Cabe mencionar que las derivadas se pueden aproximar en cualquier valor de $x \in [x_0,x_n]$, calculando y sustituyendo su valor correspondiente de $k = \frac{x-x_0}{h}$.
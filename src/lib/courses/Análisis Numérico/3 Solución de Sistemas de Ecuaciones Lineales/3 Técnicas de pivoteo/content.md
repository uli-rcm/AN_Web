---
number: 3
title: "Técnicas de pivoteo (Gauss-Jordan)"
description: "Eliminación de Gauss-Jordan y técnicas de pivoteo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/YJnoXF_NRKg"
---
## Introducción

Considere un sistema de ecuaciones lineales de la forma $[A|\vec{b}]$ o $A\vec{x} = \vec{b}$.  
El método de Gauss-Jordan es un método directo para resolver sistemas de ecuaciones lineales que, en principio, no debería tener error.  
Sin embargo, si se realiza redondeo de los resultados, existen divisiones por números pequeños en el proceso de eliminación gaussiana o se tienen problemas de mal condicionamiento, se generan errores en la obtención de la solución.  
Es por esto que es conveniente aplicar algunas técnicas que permitan disminuir el error generado en el procedimiento.

## Técnicas de pivoteo

### Sistema de ecuaciones de ejemplo

Considere el siguiente sistema de ecuaciones lineales:

$$
[A\,|\,\vec{b}\,] =
    \left[\begin{array}{cccc|c}
    1 & -6 & 7 & 9 & 4 \\
    0 & 2 & -5 & 3 & 19 \\
    0 & 4 & 6 & 8 & 5 \\
    0 & 6 & 5 & -2 & 17 
    \end{array}\right]
$$

### Gauss-Jordan sin pivoteo

En cada paso $p$ se utiliza como pivote la entrada diagonal $a_{pp}$ y se anulan los demás valores de la columna.

$$
[A\,|\,\vec{b}\,] =
    \left[\begin{array}{cccc|c}
    1 & -6 & 7 & 9 & 4 \\
    0 & \text{(2)} & -5 & 3 & 19 \\
    0 & 4 & 6 & 8 & 5 \\
    0 & 6 & 5 & -2 & 17 
    \end{array}\right]
$$

En este ejemplo (paso $p=2$) se elige el 2.

### Gauss-Jordan con pivoteo parcial

En cada paso $p$ se utiliza como pivote el elemento de mayor valor absoluto de la columna $p$, entre $a_{pp}$ y los elementos debajo de él ($a_{ip}$, $i \geq p$); se intercambian los renglones $i$ y $p$, y se anulan los demás valores de la columna.

$$
[A\,|\,\vec{b}\,] =
    \left[\begin{array}{cccc|c}
    1 & -6 & 7 & 9 & 4 \\
    0 & 2 & -5 & 3 & 19 \\
    0 & 4 & 6 & 8 & 5 \\
    0 & \text{(6)} & 5 & -2 & 17 
    \end{array}\right]
$$

En este ejemplo (paso $p=2$) se elige el 6.

### Gauss-Jordan con pivoteo total

En cada paso se utiliza como pivote el elemento de mayor valor absoluto de la submatriz $a_{ij}$ con $p \leq i \leq n$, $p \leq j \leq n$, se realizan los cambios de renglón y columna para llevar dicho valor al elemento $a_{pp}$.

$$
[A\,|\,\vec{b}\,] =
    \left[\begin{array}{cccc|c}
    1 & -6 & 7 & 9 & 4 \\
    0 & 2 & -5 & 3 & 19 \\
    0 & 4 & 6 & \text{(8)} & 5 \\
    0 & 6 & 5 & -2 & 17 
    \end{array}\right]
$$

En este ejemplo (paso $p=2$) se elige el 8.

## Ejercicios resueltos

### Ejercicio 1: pivoteo parcial y pivoteo total

> **Enunciado.** Resuelva el siguiente sistema de ecuaciones con el método de Gauss-Jordan, primero con pivoteo parcial y después con pivoteo total. Redondee a tres cifras decimales en cada operación.
>
> $$
> \begin{aligned}
> 2x_1 - 5x_2 + 3x_3 &= 19, \\
> 4x_1 + 6x_2 + 8x_3 &= 5, \\
> 5x_1 + 5x_2 - 2x_3 &= 17.
> \end{aligned}
> $$

**a) Pivoteo parcial.** En cada paso $p$ se elige como pivote el elemento de mayor valor absoluto de la columna $p$ (de la diagonal hacia abajo), se intercambian los renglones, se normaliza el renglón pivote y se anulan los demás elementos de la columna. La notación $R_i(c) + R_k \rightarrow R_k$ indica que al renglón $k$ se le suma $c$ veces el renglón $i$.

$$
\left[\begin{array}{ccc|c}2 & -5 & 3 & 19 \\ 4 & 6 & 8 & 5 \\ 5 & 5 & -2 & 17\end{array}\right]
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}5 & 5 & -2 & 17 \\ 4 & 6 & 8 & 5 \\ 2 & -5 & 3 & 19\end{array}\right]\qquad \begin{array}{l}R_1 \leftrightarrow R_3\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 1 & -0.400 & 3.400 \\ 4 & 6 & 8 & 5 \\ 2 & -5 & 3 & 19\end{array}\right]\qquad \begin{array}{l}R_1\left(\frac{1}{5}\right)\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 1 & -0.400 & 3.400 \\ 0 & 2 & 9.600 & -8.600 \\ 0 & -7 & 3.800 & 12.200\end{array}\right]\qquad \begin{array}{l}R_1(-4) + R_2 \rightarrow R_2 \\ R_1(-2) + R_3 \rightarrow R_3\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 1 & -0.400 & 3.400 \\ 0 & -7 & 3.800 & 12.200 \\ 0 & 2 & 9.600 & -8.600\end{array}\right]\qquad \begin{array}{l}R_2 \leftrightarrow R_3\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 1 & -0.400 & 3.400 \\ 0 & 1 & -0.543 & -1.743 \\ 0 & 2 & 9.600 & -8.600\end{array}\right]\qquad \begin{array}{l}R_2\left(-\frac{1}{7}\right)\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0.143 & 5.143 \\ 0 & 1 & -0.543 & -1.743 \\ 0 & 0 & 10.686 & -5.114\end{array}\right]\qquad \begin{array}{l}R_2(-1) + R_1 \rightarrow R_1 \\ R_2(-2) + R_3 \rightarrow R_3\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0.143 & 5.143 \\ 0 & 1 & -0.543 & -1.743 \\ 0 & 0 & 1 & -0.479\end{array}\right]\qquad \begin{array}{l}R_3\left(\frac{1}{10.686}\right)\end{array}
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0 & 5.211 \\ 0 & 1 & 0 & -2.003 \\ 0 & 0 & 1 & -0.479\end{array}\right]\qquad \begin{array}{l}R_3(-0.143) + R_1 \rightarrow R_1 \\ R_3(0.543) + R_2 \rightarrow R_2\end{array}
$$

**Resultado (pivoteo parcial).** $x_1 \approx 5.211$, $x_2 \approx -2.003$, $x_3 \approx -0.479$.

**b) Pivoteo total.** Ahora el pivote es el elemento de mayor valor absoluto de toda la submatriz que falta por reducir; si está en otra columna, se intercambian columnas, lo que cambia el orden de las incógnitas. A la derecha de cada matriz se indica el orden de las incógnitas que corresponde a sus columnas.

$$
\left[\begin{array}{ccc|c}2 & -5 & 3 & 19 \\ 4 & 6 & 8 & 5 \\ 5 & 5 & -2 & 17\end{array}\right]
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}3 & -5 & 2 & 19 \\ 8 & 6 & 4 & 5 \\ -2 & 5 & 5 & 17\end{array}\right]\qquad \begin{array}{l}C_1 \leftrightarrow C_3\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}8 & 6 & 4 & 5 \\ 3 & -5 & 2 & 19 \\ -2 & 5 & 5 & 17\end{array}\right]\qquad \begin{array}{l}R_1 \leftrightarrow R_2\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0.750 & 0.500 & 0.625 \\ 3 & -5 & 2 & 19 \\ -2 & 5 & 5 & 17\end{array}\right]\qquad \begin{array}{l}R_1\left(\frac{1}{8}\right)\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0.750 & 0.500 & 0.625 \\ 0 & -7.250 & 0.500 & 17.125 \\ 0 & 6.500 & 6 & 18.250\end{array}\right]\qquad \begin{array}{l}R_1(-3) + R_2 \rightarrow R_2 \\ R_1(2) + R_3 \rightarrow R_3\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0.750 & 0.500 & 0.625 \\ 0 & 1 & -0.069 & -2.362 \\ 0 & 6.500 & 6 & 18.250\end{array}\right]\qquad \begin{array}{l}R_2\left(-\frac{1}{7.250}\right)\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0.552 & 2.397 \\ 0 & 1 & -0.069 & -2.362 \\ 0 & 0 & 6.449 & 33.603\end{array}\right]\qquad \begin{array}{l}R_2(-0.750) + R_1 \rightarrow R_1 \\ R_2(-6.500) + R_3 \rightarrow R_3\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0.552 & 2.397 \\ 0 & 1 & -0.069 & -2.362 \\ 0 & 0 & 1 & 5.211\end{array}\right]\qquad \begin{array}{l}R_3\left(\frac{1}{6.449}\right)\end{array}\qquad (x_3, x_2, x_1)
$$

$$
\xrightarrow{\;}\quad \left[\begin{array}{ccc|c}1 & 0 & 0 & -0.479 \\ 0 & 1 & 0 & -2.002 \\ 0 & 0 & 1 & 5.211\end{array}\right]\qquad \begin{array}{l}R_3(-0.552) + R_1 \rightarrow R_1 \\ R_3(0.069) + R_2 \rightarrow R_2\end{array}\qquad (x_3, x_2, x_1)
$$

El orden final de las columnas es $(x_3, x_2, x_1)$, de modo que:

**Resultado (pivoteo total).** $x_1 \approx 5.211$, $x_2 \approx -2.002$, $x_3 \approx -0.479$.

> **Comparación.** La solución exacta es $x_1 = 5.21123\ldots$, $x_2 = -2.00267\ldots$, $x_3 = -0.47861\ldots$ Las pequeñas diferencias en la tercera cifra decimal se deben al redondeo en cada operación: cada técnica de pivoteo realiza operaciones distintas y acumula errores de redondeo distintos.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

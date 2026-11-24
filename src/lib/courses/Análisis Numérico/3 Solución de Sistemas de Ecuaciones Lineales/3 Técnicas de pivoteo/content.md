---
number: 3
title: "Técnicas de pivoteo (Gauss-Jordan)"
description: "Eliminación de Gauss-Jordan y técnicas de pivoteo."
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
=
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
=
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
=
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
=
    \left[\begin{array}{cccc|c}
    1 & -6 & 7 & 9 & 4 \\
    0 & 2 & -5 & 3 & 19 \\
    0 & 4 & 6 & \text{(8)} & 5 \\
    0 & 6 & 5 & -2 & 17 
    \end{array}\right]
$$

En este ejemplo (paso $p=2$) se elige el 8.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

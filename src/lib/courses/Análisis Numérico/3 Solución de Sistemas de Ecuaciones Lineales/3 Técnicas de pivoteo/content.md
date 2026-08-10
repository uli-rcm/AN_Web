---
number: 3
title: Técnicas de Pivoteo (Gauss-Jordan)
description: Lorem ipsum dolor sit amet
---
## Introducción
Considere un sistema de ecuaciones lineales de la forma $[A|\vec{b}]$ o $A\vec{x} = \vec{b}$.

El método de Gauss-Jordan es un método directo para resolver sistemas de ecuaciones lineales que, en principio, no debería tener error.

Sin embargo si se realiza redondeo de los resultados, existen divisiones por números pequeños en el proceso de eliminación gaussiana o se tienen problemas de mal condicionamiento, se generan errores en la obtención de la solución.

Es por esto que es conveniente aplicar algunas técnicas que permitan disminuir el error generado en el procedimiento.

## Técnicas de pivoteo

### Sistema de Ecuaciones de Ejemplo

Considere el siguiente sistema de ecuaciones lineales:
$$
[A|\vec{b}]
	=
	\begin{bmatrix}
	1 & -6 & 7 & 9 & | & 4 \\
	0 & 2 & -5 & 3 & | & 19 \\
	0 & 4 & 6 & 8 & | & 5 \\
	0 & 6 & 5 & -2 & | & 17 \\
	\end{bmatrix}
$$

### Gauss-Jordan sin pivoteo

En cada paso $p$ se utiliza como pivote la entrada diagonal $a_{pp}$ y se anulan todos los valores de la columna.

$$
[A|\vec{b}]
	=
	\begin{bmatrix}
	1 & -6 & 7 & 9 & | & 4 \\
	0 & \boxed{2} & -5 & 3 & | & 19 \\
	0 & 4 & 6 & 8 & | & 5 \\
	0 & 6 & 5 & -2 & | & 17 \\
	\end{bmatrix}
$$
En este ejemplo se elige el 2.

### Gauss-Jordan con pivoteo parcial

En cada paso se utiliza como pivote el valor más grande de la columna $a_{pj}$, comenzando con el elemento $a_{pp}$ hacia abajo, se intercambian los renglones $a_{pj} \rightarrow a_{pp}$ y se anulan todos los valores de la columna.
$$
[A|\vec{b}]
	=
	\begin{bmatrix}
	1 & -6 & 7 & 9 & | & 4 \\
	0 & 2 & -5 & 3 & | & 19 \\
	0 & 4 & 6 & 8 & | & 5 \\
	0 & \boxed{5} & 5 & -2 & | & 17 \\
	\end{bmatrix}
$$
En este ejemplo se elige el 5.

### Gauss-Jordan con pivoteo total

En cada paso se utiliza como pivote el valor más grande de la submatriz $a_{ij}$ con $p \leq i \leq n$, $p \leq j \leq n$, se realizan los cambios de renglón y columna para llevar dicho valor al elemento $a_{pp}$.

$$
[A|\vec{b}]
	=
	\begin{bmatrix}
	1 & -6 & 7 & 9 & | & 4 \\
	0 & 2 & -5 & 3 & | & 12 \\
	0 & 4 & 6 & \boxed{8} & | & 5 \\
	0 & 6 & 5 & -2 & | & 17 \\
	\end{bmatrix}
$$
En este ejemplo se elige el 8.

## Referencias

- R. L. Burden and J. D. Faires, Análisis numérico. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, Numerical Methods for Engineers. 7a ed., McGraw-Hill, USA, 2015.
---
number: 2
title: Matrices y sistemas de ecuaciones
description: Lorem ipsum dolor sit amet
---
## Motivación

### Sistemas de ecuaciones en ingeniería

En diversas áreas de la ingeniería, se pueden obtener relaciones entre variables, de tal forma que no es inmediata la obtención del valor de una en particular, es decir, se forman sistemas de ecuaciones.

**Ejemplo:** Determine la corriente que circula por cada resistencia del circuito, si $R_1 = 1 [\Omega]$, $R_2 = 4 [\Omega]$,  $R_3 = 2 [\Omega]$, $V_A = 10 [V]$ y $V_B = 5 [V]$.

![Circuito](/course-images/analisis-numerico/tema-3/2/circuito.JPG)

**Solución:** Utilizando las leyes de Kirchhoff en el circuito, se forma el siguiente sistema de ecuaciones:
$$
R_1i_1 + R_3i_3 = V_A,
$$
$$
R_2i_2 + R_3i_3 = V_B,
$$
$$
i_1 + i_2 - i_3 = 0,
$$
el cual se puede expresar matricialmente de la siguiente manera
$$
\begin{bmatrix}
	R_1 & 0 & R_3 & | & V_A \\
	0 & R_2 & R_3 & | & V_B \\
	1 & 1 & -1 & | & 0
	\end{bmatrix}
$$

## Matrices y sistemas de ecuaciones

![Sisec](/course-images/analisis-numerico/tema-3/2/sisec.JPG)

Dada una matriz de un sistema de ecuaciones lineales, una matriz de un sistema resulta equivalente si:
- Se intercambian dos renglones.
- Se multiplica o divide un renglón por una constante diferente de cero.
- Se multiplica un renglón por un escalar y se suma a otro renglón.

## Clasificación de sistemas de ecuaciones

- **Sistema compatible:** El sistema de ecuaciones tiene solución.
	- **Compatible determinado:** Solución única. IMAGEN cd
	- **Compatible indeterminado:** Conjunto de soluciones. IMAGEN ci
- **Sistema incompatible:** El sistema de ecuaciones no tiene solución. IMAGEN incompatible

**Sistema homogéneo:**
El vector de términos independientes es igual al vector nulo. Estos sistemas siempre son compatibles porque al menos admiten la solución trivial (el valor de todas las incógnitas es igual a cero).

**Ejemplo:**
$$
\begin{bmatrix}
		1 & 0 & 2 & | & 0 \\
		0 & 4 & -2 & | & 0 \\
		1 & -1 & -1 & | & 0
		\end{bmatrix}
$$

**Sistema no homogéneo:**
El vector de términos independientes es diferente del vector nulo.

**Ejemplo:**
$$
\begin{bmatrix}
		1 & 0 & 2 & | & 10 \\
		0 & 4 & -2 & | & -5 \\
		1 & -1 & -1 & | & 0
		\end{bmatrix}
$$

### Eliminación de Gauss simple

![Gauss](/course-images/analisis-numerico/tema-3/2/gauss.JPG)

## Referencias

- R. L. Burden and J. D. Faires, Análisis numérico. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, Numerical Methods for Engineers. 7a ed., McGraw-Hill, USA, 2015.
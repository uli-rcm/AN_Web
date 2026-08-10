---
number: 6
title: Descomposición LU de Crout
description: Lorem ipsum dolor sit amet
---
## Descomposición LU - Forma de Crout

La descomposición $LU$ de $A$ equivale a encontrar dos matrices $L$ y $U$ tales que su productos sea igual a $A$, es decir, $A=LU$. El método de descomposición LU de Crout, asigna la siguiente estructura a las matrices $L$ y $U$.

$$
L=
\begin{bmatrix}
l_{11} & 0 & 0 & 0 & \dots & 0\\
l_{21} & l_{22} & 0 & 0 & \dots & 0 \\
l_{31} & l_{32} & l_{33} & 0 & \dots & 0 \\
l_{41} & l_{42} & l_{43} & l_{44} & \dots & 0 \\
\vdots & \vdots & \vdots  & \vdots & \ddots & \vdots\\
l_{n1} & l_{n2} & l_{n3} & l_{n4} & \dots & l_{nn} \\
\end{bmatrix}
$$

$$
U=
\begin{bmatrix}
1 & u_{12} & u_{13} & u_{14} & \dots & u_{1n}\\
0 & 1 & u_{23} & u_{24} & \dots & u_{2n} \\
0 & 0 & 1 & u_{34} & \dots & u_{3n} \\
0 & 0 & 0 & 1 & \dots & u_{4n} \\
\vdots & \vdots & \vdots  & \vdots & \ddots & \vdots\\
0 & 0 & 0 & 0 & \dots & 1 \\
\end{bmatrix}
$$

## Deducción del método

Para deducir el método se empleará un sistema de $3 \times 3$.

$$
A=
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix},
\quad
L=
\begin{bmatrix}
l_{11} & 0 & 0 \\
l_{21} & l_{22} & 0 \\
l_{31} & l_{32} & l_{33}
\end{bmatrix},
\quad
U=
\begin{bmatrix}
1 & u_{12} & u_{13} \\
0 & 1 & u_{23} \\
0 & 0 & 1
\end{bmatrix}
$$	

$$
LU=A
$$

$$
\begin{bmatrix}
l_{11} & 0 & 0 \\
l_{21} & l_{22} & 0 \\
l_{31} & l_{32} & l_{33}
\end{bmatrix}
\begin{bmatrix}
1 & u_{12} & u_{13} \\
0 & 1 & u_{23} \\
0 & 0 & 1
\end{bmatrix}
=
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
$$

En el método de Crout se tienen que generar de forma alternada, primero una columna de $L$ y después un renglón de $U$.

### Columna 1 de L:
$$
l_{11} = a_{11}, \quad l_{21} = a_{21}, \quad l_{31} = a_{31}
$$

### Renglón 1 de U:
$$
l_{11}u_{12} = a_{12}, \quad u_{12} = \frac{a_{12}}{l_{11}}
$$
$$
l_{11}u_{13} = a_{13}, \quad u_{13} = \frac{a_{13}}{l_{11}}
$$

### Columna 2 de L:
$$
l_{21}u_{12} + l_{22} = a_{22}, \quad l_{22} = a_{22} - l_{21}u_{12}
$$
$$
l_{31}u_{12} + l_{32} = a_{32}, \quad l_{32} = a_{32} - l_{31}u_{12}
$$

### Renglón 2 de U:
$$
l_{21}u_{13} + l_{22}u_{23} = a_{23}, \quad u_{23} = \frac{a_{23} - l_{21}u_{13}}{l_{22}}
$$

### Columna 3 de L:
$$
l_{31}u_{13} + l_{32}u_{23} + l_{33} = a_{33}, \quad l_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23}
$$

### Resumen de fórmulas
En notación compacta, el algoritmo se puede presentar de la siguiente manera:

**Columna 1 de L:**
$$
l_{i1} = a_{i1}
$$

**Renglón 1 de U:**
$$
u_{1j} = \frac{a_{1j}}{l_{11}}
$$

**Se alternan una columna de $L$ y un renglón de $U$, $n-2$ veces.**

**Columna $2 \leq j \leq n-1$ de L:**
$$
l_{ij} = a_{ij} - \sum_{k=1}^{j-1}l_{ik}u_{kj}
$$

**Renglón $2 \leq i \leq n-1$ de U:**
$$
u_{ij} = \frac{ a_{ij} - \sum_{k=1}^{i-1}l_{ik}u_{kj} }{l_{ii}}
$$

**Última columna de L:**
$$
l_{nn} = a_{nn} - \sum_{k=1}^{n-1}l_{nk}u_{kn}
$$

## Solución de sistemas de ecuaciones

![dLU](/course-images/analisis-numerico/tema-3/6/dLU.JPG)

### Cálculo de d con sustitución hacia adelante:
$$
L \vec{d} = \vec{b}
$$

$$
\begin{bmatrix}
l_{11} & 0 & 0 \\
l_{21} & l_{22} & 0 \\
l_{31} & l_{32} & l_{33}
\end{bmatrix}
\begin{bmatrix}
d_1 \\
d_2 \\
d_3
\end{bmatrix}
=
\begin{bmatrix}
b_1 \\
b_2 \\
b_3
\end{bmatrix}
$$

$$
l_{11}d_1 = b_1, \quad d_1 = \frac{b_1}{l_{11}}
$$
$$
l_{21}d_1 + l_{22}d_2 = b_2, \quad d_2 = \frac{b_2 - l_{21}d_1}{l_{22}}
$$
$$
l_{31}d_1 + l_{32}d_2  + l_{33}d_3 = b_3, \quad d_3 = \frac{b_3 - l_{31}d_1 - l_{32}d_2}{l_{33}}
$$	

### Cálculo de x con sustitución hacia atrás:
$$
U \vec{x} = \vec{d}
$$

$$
\begin{bmatrix}
1 & u_{12} & u_{13} \\
0 & 1 & u_{23} \\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
x_1 \\
x_2 \\
x_3
\end{bmatrix}
=
\begin{bmatrix}
d_1 \\
d_2 \\
d_3
\end{bmatrix}
$$

$$
x_3 = d_3 
$$
$$
x_2 + u_{23}x_3 = d_2, \quad x_2 = d_2 - u_{23}x_3
$$
$$
x_1 + u_{12}x_2 + u_{13}x_3 = d_1, \quad x_1 = d_1 - u_{12}x_2 - u_{13}x_3
$$	

### Resumen de fórmulas para la solución del sistema

**Cálculo de d con sustitución hacia adelante $i=1,2,\dots,n$:**
$$
d_i = \frac{b_i - \sum_{k=1}^{i-1}l_{ik}d_k}{l_{ii}}
$$

**Cálculo de $\vec{x}$ con sustitución hacia atrás $i=n,n-1,\dots,1$:**
$$
x_i = d_i - \sum_{k=i+1}^{n}u_{ik}x_k
$$

## Referencias

* Burden, R. L. and Faires, J. D., *Análisis numérico*. 7a ed., Thomson, México, 2002.
* Chapra, S. C. and Canale, P. P., *Numerical Methods for Engineers*. 7a ed., McGraw-Hill, USA, 2015.
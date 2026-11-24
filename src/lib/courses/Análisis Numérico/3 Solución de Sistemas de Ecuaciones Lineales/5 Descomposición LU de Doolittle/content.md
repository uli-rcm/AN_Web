---
number: 5
title: "Descomposición LU de Doolittle"
description: "Descomposición LU en la forma de Doolittle: deducción y solución de sistemas de ecuaciones."
---
## Descomposición LU - forma de Doolittle

### Descomposición LU de Doolittle

La descomposición $LU$ de $A$ equivale a encontrar dos matrices $L$ y $U$ tales que su producto sea igual a $A$, es decir, $A=LU$. El método de descomposición LU de Doolittle asigna la siguiente estructura a las matrices $L$ y $U$.

$$
L=
    \begin{bmatrix}
    1 & 0 & 0 & 0 & \dots & 0\\
    l_{21} & 1 & 0 & 0 & \dots & 0 \\
    l_{31} & l_{32} & 1 & 0 & \dots & 0 \\
    l_{41} & l_{42} & l_{43} & 1 & \dots & 0 \\
    \vdots & \vdots & \vdots  & \vdots & \ddots & \vdots\\
    l_{n1} & l_{n2} & l_{n3} & l_{n4} & \dots & 1 
    \end{bmatrix},
$$

$$
U=
    \begin{bmatrix}
    u_{11} & u_{12} & u_{13} & u_{14} & \dots & u_{1n}\\
    0 & u_{22} & u_{23} & u_{24} & \dots & u_{2n} \\
    0 & 0 & u_{33} & u_{34} & \dots & u_{3n} \\
    0 & 0 & 0 & u_{44} & \dots & u_{4n} \\
    \vdots & \vdots & \vdots  & \vdots & \ddots & \vdots\\
    0 & 0 & 0 & 0 & \dots & u_{nn} 
    \end{bmatrix}.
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
$$

$$
L=
    \begin{bmatrix}
    1 & 0 & 0 \\
    l_{21} & 1 & 0 \\
    l_{31} & l_{32} & 1
    \end{bmatrix},
$$

$$
U=
    \begin{bmatrix}
    u_{11} & u_{12} & u_{13} \\
    0 & u_{22} & u_{23} \\
    0 & 0 & u_{33}
    \end{bmatrix}.
$$

$$
LU=A
$$

$$
\begin{bmatrix}
    1 & 0 & 0 \\
    l_{21} & 1 & 0 \\
    l_{31} & l_{32} & 1
    \end{bmatrix}
    \begin{bmatrix}
    u_{11} & u_{12} & u_{13} \\
    0 & u_{22} & u_{23} \\
    0 & 0 & u_{33}
    \end{bmatrix}
    =
    \begin{bmatrix}
    a_{11} & a_{12} & a_{13} \\
    a_{21} & a_{22} & a_{23} \\
    a_{31} & a_{32} & a_{33}
    \end{bmatrix},
$$

En el método de Doolittle se tienen que generar de forma alternada, primero un renglón de $U$ y después una columna de $L$.  
**Renglón 1 de $U$:**

$$
u_{11} = a_{11},
$$

$$
u_{12} = a_{12},
$$

$$
u_{13} = a_{13}.
$$

**Columna 1 de $L$:**

$$
l_{21}u_{11} = a_{21}, \quad l_{21} = \frac{a_{21}}{u_{11}},
$$

$$
l_{31}u_{11} = a_{31}, \quad l_{31} = \frac{a_{31}}{u_{11}}
$$

**Renglón 2 de $U$:**

$$
l_{21}u_{12} + u_{22} = a_{22}, \quad u_{22} = a_{22} - l_{21}u_{12},
$$

$$
l_{21}u_{13} + u_{23} = a_{23}, \quad u_{23} = a_{23} - l_{21}u_{13}.
$$

**Columna 2 de $L$:**

$$
l_{31}u_{12} + l_{32}u_{22} = a_{32}, \quad l_{32} = \frac{a_{32} - l_{31}u_{12}}{u_{22}},
$$

**Renglón 3 de $U$:**

$$
l_{31}u_{13} + l_{32}u_{23} + u_{33} = a_{33}, \quad u_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23}.
$$

### Resumen de fórmulas

En notación compacta, el algoritmo se puede presentar de la siguiente manera:  
**Renglón 1 de $U$:**

$$
u_{1j} = a_{1j}, \quad j=1,\dots,n
$$

**Columna 1 de $L$:**

$$
l_{i1} = \frac{a_{i1}}{u_{11}}, \quad i=2,\dots,n,
$$

**Se alternan un renglón de $U$ y una columna de $L$, $n-2$ veces.**  
**Renglón $2 \leq i \leq n-1$ de $U$:**

$$
u_{ij} = a_{ij} - \sum_{k=1}^{i-1}l_{ik}u_{kj}, \quad j=i,\dots,n.
$$

**Columna $2 \leq j \leq n-1$ de $L$:**

$$
l_{ij} = \frac{ a_{ij} - \sum_{k=1}^{j-1}l_{ik}u_{kj} }{u_{jj}}, \quad i=j+1,\dots,n,
$$

**Último renglón de $U$:**

$$
u_{nn} = a_{nn} - \sum_{k=1}^{n-1}l_{nk}u_{kn}.
$$

## Solución de sistemas de ecuaciones

### Resolución de sistemas de ecuaciones lineales

![Resolución de sistemas de ecuaciones lineales](/course-images/analisis-numerico/tema-3/5/dLU.JPG)

Fuente: [3, cap. 10].

**Cálculo de $\vec{d}$ con sustitución hacia adelante:**

$$
L \vec{d} = \vec{b}
$$

$$
\begin{bmatrix}
    1 & 0 & 0 \\
    l_{21} & 1 & 0 \\
    l_{31} & l_{32} & 1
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
    \end{bmatrix},
$$

$$
d_1 = b_1,
$$

$$
l_{21}d_1 + d_2 = b_2, \quad d_2 = b_2 - l_{21}d_1,
$$

$$
l_{31}d_1 + l_{32}d_2  + d_3 = b_3, \quad d_3 = b_3 - l_{31}d_1 - l_{32}d_2.
$$

**Cálculo de $\vec{x}$ con sustitución hacia atrás:**

$$
U \vec{x} = \vec{d}
$$

$$
\begin{bmatrix}
    u_{11} & u_{12} & u_{13} \\
    0 & u_{22} & u_{23} \\
    0 & 0 & u_{33}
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
    \end{bmatrix},
$$

$$
u_{33}x_3 = d_3, \quad x_3 = \frac{d_3}{u_{33}},
$$

$$
u_{22}x_2 + u_{23}x_3 = d_2, \quad x_2 = \frac{d_2 - u_{23}x_3}{u_{22}},
$$

$$
u_{11}x_1 + u_{12}x_2 + u_{13}x_3 = d_1, \quad x_1 = \frac{d_1 - u_{12}x_2 - u_{13}x_3}{u_{11}}.
$$

### Resumen de fórmulas

**Cálculo de $\vec{d}$ con sustitución hacia adelante $i=1,2,\dots,n$:**

$$
d_i = b_i - \sum_{k=1}^{i-1}l_{ik}d_k,
$$

**Cálculo de $\vec{x}$ con sustitución hacia atrás $i=n,n-1,\dots,1$:**

$$
x_i = \frac{d_i - \sum_{k=i+1}^{n}u_{ik}x_k}{u_{ii}}.
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

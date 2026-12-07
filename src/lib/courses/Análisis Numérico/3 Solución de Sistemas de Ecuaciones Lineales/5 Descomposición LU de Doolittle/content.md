---
number: 5
title: "Descomposición LU de Doolittle"
description: "Descomposición LU en la forma de Doolittle: deducción y solución de sistemas de ecuaciones."
hasVideo: true
videoLink: "https://www.youtube.com/embed/NCyEpA8bfnY"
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

## Ejercicios resueltos

### Ejercicio 1: una descomposición, dos sistemas

> **Enunciado.** Resuelva los siguientes sistemas de ecuaciones con la descomposición LU de Doolittle, redondeando a tres cifras decimales:
>
> $$
> \text{a)}\;
> \begin{bmatrix} 2 & -5 & 3 \\ 4 & 6 & 8 \\ 5 & 5 & -2 \end{bmatrix} \vec{x} = \begin{bmatrix} 19 \\ 5 \\ 17 \end{bmatrix},
> \qquad
> \text{b)}\;
> \begin{bmatrix} 2 & -5 & 3 \\ 4 & 6 & 8 \\ 5 & 5 & -2 \end{bmatrix} \vec{x} = \begin{bmatrix} 9.5 \\ 2.5 \\ 8.5 \end{bmatrix}.
> $$

**Solución.** Los dos sistemas tienen la misma matriz $A$, así que la descomposición $A = LU$ se calcula una sola vez y se reutiliza. En la forma de Doolittle, $L$ tiene unos en la diagonal:

$$
\begin{aligned}
u_{11} &= 2, \quad u_{12} = -5, \quad u_{13} = 3, \\
l_{21} &= \frac{a_{21}}{u_{11}} = \frac{4}{2} = 2.000, \qquad l_{31} = \frac{a_{31}}{u_{11}} = \frac{5}{2} = 2.500, \\
u_{22} &= a_{22} - l_{21}u_{12} = 6 - (2)(-5) = 16.000, \qquad u_{23} = a_{23} - l_{21}u_{13} = 8 - (2)(3) = 2.000, \\
l_{32} &= \frac{a_{32} - l_{31}u_{12}}{u_{22}} = \frac{5 - (2.5)(-5)}{16} = 1.094, \\
u_{33} &= a_{33} - l_{31}u_{13} - l_{32}u_{23} = -2 - (2.5)(3) - (1.094)(2) = -11.688.
\end{aligned}
$$

$$
L = \left[\begin{array}{ccc}1 & 0 & 0 \\ 2 & 1 & 0 \\ 2.500 & 1.094 & 1\end{array}\right], \qquad U = \left[\begin{array}{ccc}2 & -5 & 3 \\ 0 & 16 & 2 \\ 0 & 0 & -11.688\end{array}\right]
$$

**a)** Sustitución hacia adelante, $L\vec{y} = \vec{b}_{a}$:

$$
\begin{aligned}
y_1 &= 19, \\
y_2 &= 5 - (2)(19) = -33, \\
y_3 &= 17 - (2.500)(19) - (1.094)(-33) = 5.602.
\end{aligned}
$$

Sustitución hacia atrás, $U\vec{x} = \vec{y}$:

$$
\begin{aligned}
x_3 &= \frac{5.602}{-11.688} = -0.479, \\
x_2 &= \frac{-33 - (2)(-0.479)}{16} = -2.003, \\
x_1 &= \frac{19 - (-5)(-2.003) - (3)(-0.479)}{2} = 5.211.
\end{aligned}
$$

**Resultado a).** $\vec{x} \approx \begin{bmatrix}5.211 \\ -2.003 \\ -0.479\end{bmatrix}$.

**b)** Sustitución hacia adelante, $L\vec{y} = \vec{b}_{b}$:

$$
\begin{aligned}
y_1 &= 9.500, \\
y_2 &= 2.500 - (2)(9.500) = -16.500, \\
y_3 &= 8.500 - (2.500)(9.500) - (1.094)(-16.500) = 2.801.
\end{aligned}
$$

Sustitución hacia atrás, $U\vec{x} = \vec{y}$:

$$
\begin{aligned}
x_3 &= \frac{2.801}{-11.688} = -0.240, \\
x_2 &= \frac{-16.500 - (2)(-0.240)}{16} = -1.001, \\
x_1 &= \frac{9.500 - (-5)(-1.001) - (3)(-0.240)}{2} = 2.608.
\end{aligned}
$$

**Resultado b).** $\vec{x} \approx \begin{bmatrix}2.608 \\ -1.001 \\ -0.240\end{bmatrix}$.

> **Observación.** El vector del inciso b) es la mitad del vector del inciso a), por lo que la solución exacta también es la mitad: $\vec{x}_b = \frac{1}{2}\vec{x}_a = (2.60561\ldots,\ -1.00134\ldots,\ -0.23930\ldots)^T$. La diferencia en la tercera cifra decimal de $x_1$ y $x_3$ proviene del redondeo de $l_{32} = 1.09375$ a $1.094$. Esta es la ventaja de la descomposición LU: con $L$ y $U$ ya calculadas, cada nuevo vector $\vec{b}$ solo requiere las dos sustituciones.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

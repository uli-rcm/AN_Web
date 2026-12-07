---
number: 4
title: "Descomposición LU y sistemas de ecuaciones lineales"
description: "Descomposición LU y su uso para resolver sistemas de ecuaciones lineales."
hasVideo: true
videoLink: "https://www.youtube.com/embed/u18OCg0Ms0M"
---
## Motivación

### Sistemas de ecuaciones en ingeniería

En ciertas ocasiones pueden surgir sistemas de ecuaciones con la misma estructura, en donde únicamente cambia el vector de términos independientes.

- **Ejemplo**: determine la corriente que circula por cada resistencia del siguiente circuito, considerando distintos voltajes de alimentación $V_A$ y $V_B$.

![Sistemas de ecuaciones en ingeniería](/course-images/analisis-numerico/tema-3/4/circuito.JPG)

### Solución ejemplo

Utilizando las leyes de Kirchhoff en el circuito, se forma el siguiente sistema de ecuaciones:

$$
\begin{split}
    R_1i_1 + R_3i_3 &= V_A, \\
    R_2i_2 + R_3i_3 &= V_B, \\
    i_1 + i_2 - i_3 &= 0,
    \end{split}
$$

el cual se puede expresar matricialmente de la siguiente manera

$$
\left[\begin{array}{ccc|c}
    R_1 & 0 & R_3 & V_A \\
    0 & R_2 & R_3 & V_B \\
    1 & 1 & -1 & 0
    \end{array}\right].
$$

**Pregunta obligada**: ¿Existe alguna forma de realizar la eliminación gaussiana considerando únicamente la matriz de coeficientes?

## Descomposición LU

### Introducción

Como se describió anteriormente, la eliminación de Gauss sirve para resolver sistemas de ecuaciones algebraicas lineales, es decir, ecuaciones de la forma

$$
A\vec{x}=\vec{b} \tag{1}
$$

Los métodos de descomposición LU separan el tiempo usado en las eliminaciones para la matriz $A$ de las manipulaciones en el lado derecho $\vec{b}$. Una vez que $A$ se ha *descompuesto*, los múltiples vectores del lado derecho $\vec{b}$ se pueden evaluar de manera eficiente.

### Deducción de la estrategia

Se ilustrará con el caso de un sistema de $3 \times 3$, pero los resultados pueden extenderse al caso de $n \times n$. El sistema (1) se puede reordenar como

$$
A\vec{x}-\vec{b}=\vec{0}, \tag{2}
$$

y suponga que la expresión anterior se puede expresar como un sistema triangular superior:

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
    \end{bmatrix}. \tag{3}
$$

Observe que esto es similar a la manipulación que ocurre en el primer paso de la eliminación de Gauss. Es decir, se utiliza la eliminación para reducir el sistema a una forma triangular superior. La ecuación (3) también se expresa en notación matricial y se reordena como

$$
U\vec{x} = \vec{d}
$$

$$
U\vec{x} - \vec{d} = \vec{0}. \tag{4}
$$

Ahora, suponga que existe una matriz triangular inferior

$$
L
    =
    \begin{bmatrix}
    l_{11} & 0 & 0 \\
    l_{21} & l_{22} & 0 \\
    l_{31} & l_{32} & l_{33} 
    \end{bmatrix}
$$

que tiene la propiedad de que cuando se premultiplica por la ecuación (4), el resultado es la ecuación (2). Es decir,

$$
L(U\vec{x} - \vec{d}) = A\vec{x} - \vec{b}.
$$

Si esta ecuación se satisface, según las reglas de multiplicación entre matrices, se obtendrán

$$
LU = A \tag{5}
$$

y

$$
L\vec{d} = \vec{b} \tag{6}
$$

### Descomposición LU y sistemas de ecuaciones lineales

Una estrategia de dos pasos para obtener soluciones se basa en las ecuaciones (4), (5) y (6):

1.  **Paso de descomposición LU**. $A$ se factoriza o *descompone* en las matrices triangulares inferior $L$ y superior $U$.

2.  **Paso de la sustitución**. $L$ y $U$ se usan para determinar una solución $\vec{x}$ para un lado derecho $\vec{b}$. Este paso, a su vez, se divide en dos. Primero, la ecuación (6) se usa para generar un vector intermedio $\vec{d}$ mediante sustitución hacia adelante. Después, el resultado se sustituye en la ecuación (4), la que se resuelve por sustitución hacia atrás para $\vec{x}$.

### Resumen de fórmulas

Se obtiene la descomposición $LU$ (para ello se puede optar por la versión de **Doolittle** o **Crout**), la cual es válida para cualquier vector $\vec{b}$.

$$
A = LU
$$

Para cada vector de términos independientes $\vec{b}$ se obtiene el vector $\vec{d}$ con sustitución hacia adelante.

$$
L\vec{d} = \vec{b}
$$

Después se obtiene la solución $\vec{x}$ con sustitución hacia atrás.

$$
U\vec{x} = \vec{d}
$$

### Resolución de sistemas de ecuaciones lineales

![Resolución de sistemas de ecuaciones lineales](/course-images/analisis-numerico/tema-3/4/dLU.JPG)

Fuente: [3, cap. 10].

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

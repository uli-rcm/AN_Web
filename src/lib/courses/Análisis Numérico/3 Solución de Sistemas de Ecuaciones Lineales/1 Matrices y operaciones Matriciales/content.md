---
number: 1
title: "Matrices y operaciones matriciales"
description: "Definición de matriz, operaciones matriciales y tipos de matrices."
hasVideo: true
videoLink: "https://www.youtube.com/embed/c-x2cFKnbhQ"
---
## Definición de matriz

### Matrices

> **Definición.** **Matriz**: Sean $n$ y $m$ enteros positivos. Una *matriz* $n\times m$ es un arreglo de la forma siguiente, donde cada uno de los términos $a_{ij}$ es un número real o complejo:
>
> $$
> A
>         =
>         \begin{bmatrix}
>         a_{11} & a_{12} & \dots & a_{1m} \\
>         a_{21} & a_{22} & \dots & a_{2m} \\
>         \vdots & \vdots &       & \vdots \\
>         a_{n1} & a_{n2} & \dots & a_{nm}
>         \end{bmatrix}
> $$
>
> [2, cap. 6]

Así, la matriz de la definición tiene $n$ renglones y $m$ columnas. Note que $a_{12}$ está en el renglón 1 y la columna 2 y $a_{21}$ está en el renglón 2 y la columna 1. Cada $a_{ij}$ es un elemento de la matriz.

## Operaciones matriciales

Sean dos matrices $A$, $B$ de $n\times m$ con coeficientes $a_{ij}$ y $b_{ij}$, respectivamente:

- Suma de matrices:

  $$
  S=A+B, \quad s_{ij}=a_{ij}+b_{ij}
  $$

  (Se suma componente a componente)

- Resta de matrices:

  $$
  R=A-B, \quad r_{ij}=a_{ij}-b_{ij}
  $$

  (Se resta componente a componente)

Sean dos matrices $A \in \mathbb{R}^{n\times m}$, $B \in \mathbb{R}^{m\times p}$ con coeficientes $a_{ij}$ y $b_{ij}$, respectivamente:

- Producto de matrices:

  $$
  C=AB, \quad c_{ij}=\sum_{k=1}^{m}a_{ik}b_{kj}
  $$

  (El elemento $(i,j)$ se genera al multiplicar el renglón $i$ de la matriz $A$ por la columna $j$ de $B$)

## Tipos de matrices

- Si $n = m$, entonces se obtiene una **matriz cuadrada de orden $n$** y los elementos $a_{ii}$ **son los elementos diagonales principales**.

  $$
  A
          =
          \begin{bmatrix}
          a_{11} & a_{12} & \dots & a_{1n} \\
          a_{21} & a_{22} & \dots & a_{2n} \\
          \vdots & \vdots &       & \vdots \\
          a_{n1} & a_{n2} & \dots & a_{nn}
          \end{bmatrix}
  $$

- Las matrices con dimensión $n \times 1$ se conocen como vectores columna.

  $$
  \vec{v} = 
          \begin{bmatrix}
          v_1 \\
          v_2 \\
          \vdots \\
          v_n
          \end{bmatrix}
  $$

### Tipos especiales de matrices cuadradas

- Una **matriz simétrica** es aquella donde $a_{ij} = a_{ji}$ para todo $i$ y $j$. Por ejemplo:

  $$
  A
          =
          \begin{bmatrix}
          5 & 1 & 2 \\
          1 & 3 & 7 \\
          2 & 7 & 8
          \end{bmatrix}
  $$

- Una **matriz diagonal** es una matriz cuadrada donde todos los elementos fuera de la diagonal principal son iguales a cero,

  $$
  A=
          \begin{bmatrix}
          a_{11} & 0 & 0 \\
          0 & a_{22} & 0 \\
          0 & 0 & a_{33}
          \end{bmatrix}
  $$

<!-- -->

- Una **matriz identidad** es una matriz diagonal donde todos los elementos de la diagonal principal son iguales a 1,

  $$
  I=
          \begin{bmatrix}
          1 & 0 & 0 \\
          0 & 1 & 0 \\
          0 & 0 & 1
          \end{bmatrix}
  $$

- Una **matriz triangular superior** es aquella donde todos los elementos por debajo de la diagonal principal son cero,

  $$
  A=
          \begin{bmatrix}
          a_{11} & a_{12} & a_{13} \\
          0 & a_{22} & a_{23} \\
          0 & 0 & a_{33}
          \end{bmatrix}
  $$

<!-- -->

- Una **matriz triangular inferior** es aquella donde todos los elementos por arriba de la diagonal principal son cero,

  $$
  A=
          \begin{bmatrix}
          a_{11} & 0 & 0 \\
          a_{21} & a_{22} & 0 \\
          a_{31} & a_{32} & a_{33}
          \end{bmatrix}
  $$

- La **matriz inversa** de $A$, denotada por $A^{-1}$ es aquella que si se multiplica por la matriz $A$ genera la identidad:

  $$
  AA^{-1}=A^{-1}A=I, \quad A^{-1}=\frac{1}{\det(A)}\operatorname{adj}(A)
  $$

  Para que una matriz tenga inversa su determinante tiene que ser distinto de cero. Una matriz que no tiene inversa se denomina **matriz singular**.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  S. I. Grossman y J. J. Flores Godoy, *Álgebra lineal*. 7.<sup>a</sup> ed., McGraw-Hill, México, 2012.

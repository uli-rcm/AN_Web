---
number: 9
title: "Método de Krylov"
description: "Teorema de Cayley-Hamilton y método de Krylov."
---
## Teorema de Cayley-Hamilton

> **Teorema.** Toda matriz cuadrada $A$ satisface su propia ecuación característica. [2]

Esto es:

$$
P(A) = \mathbf{0},
$$

donde $P(\lambda)$ es el polinomio característico de $A$ que se forma como

$$
P(\lambda) = \det(\lambda I - A) = \lambda^n + b_1\lambda^{n-1} + b_2\lambda^{n-2} + \dots + b_{n-1}\lambda + b_n.
$$

## Método de Krylov

### Descripción del método de Krylov

Este método permite obtener la ecuación característica de una matriz $A$. Consiste en aplicar el teorema de Cayley-Hamilton a una matriz, de forma que se obtiene:

$$
A^n + b_1A^{n-1} + b_2A^{n-2} + \dots + b_{n-1}A + b_n I = \mathbf{0}.
$$

Los términos de la ecuación anterior son matrices de $n \times n$ y su suma forma un sistema de ecuaciones lineales con incógnitas $b_1,b_2,b_3,\dots,b_n$ (coeficientes de la ecuación característica).

Sin embargo, para facilitar el proceso y evitar el cálculo de las potencias de $A$, es posible utilizar un vector auxiliar $\vec{y}$ (distinto del vector nulo). Con lo cual se genera la siguiente ecuación:

$$
A^n\vec{y} + b_1A^{n-1}\vec{y} + b_2A^{n-2}\vec{y} + \dots + b_{n-1}A\vec{y} + b_n \vec{y} = \vec{0}. \tag{1}
$$

$$
b_1A^{n-1}\vec{y} + b_2A^{n-2}\vec{y} + \dots + b_{n-1}A\vec{y} + b_n \vec{y} = - A^n\vec{y},
$$

De esta manera, los términos de la ecuación (1) son vectores en lugar de matrices y los productos $A$ por el vector $\vec{y}$ se obtienen en forma recursiva mediante la ecuación:

$$
A^k\vec{y} = A [A^{k-1}\vec{y}],
$$

donde $A^{k-1}\vec{y}$ es un vector de orden $n \times 1$. Al sumar los vectores de la ecuación (1) se obtiene un sistema de $n$ ecuaciones con $n$ incógnitas: $b_1,b_2,b_3,\dots,b_n$, y la solución de dicho sistema proporciona los coeficientes de la ecuación característica.

### Resumen del método

Finalmente, en notación compacta, el método se puede plantear de la siguiente manera:

$$
\begin{bmatrix}
    A^{n-1}\vec{y} & A^{n-2}\vec{y} & \dots & A\vec{y} & \vec{y}
    \end{bmatrix} \vec{b}
    = - A^n\vec{y}, \quad \vec{b} = [b_1 \ \ b_2 \ \ \dots \ \ b_n]^T
$$

$$
A^k\vec{y} = A [A^{k-1}\vec{y}].
$$

Y la solución obtenida con el método sería la ecuación característica, una vez que se ha resuelto el sistema de ecuaciones anterior:

$$
\lambda^n + b_1\lambda^{n-1} + b_2\lambda^{n-2} + \dots + b_{n-1}\lambda + b_n=0.
$$

### Condición para aplicar el método

El sistema anterior tiene solución única solo si la matriz de Krylov

$$
K = \begin{bmatrix} A^{n-1}\vec{y} & A^{n-2}\vec{y} & \dots & A\vec{y} & \vec{y} \end{bmatrix}
$$

es no singular, es decir, si los vectores $\vec{y}, A\vec{y}, \dots, A^{n-1}\vec{y}$ son linealmente independientes [2, 3].

- Si $\det(K) = 0$ (por ejemplo, si $\vec{y}$ es un vector característico de $A$), se elige otro vector $\vec{y}$.

- Si el polinomio mínimo de $A$ tiene grado menor que $n$ (por ejemplo, $A = I$), ningún vector $\vec{y}$ cumple la condición y debe emplearse otro método.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  D. K. Faddeev y V. N. Faddeeva, *Computational Methods of Linear Algebra*. W. H. Freeman, San Francisco, 1963.

3.  J. H. Wilkinson, *The Algebraic Eigenvalue Problem*. Clarendon Press, Oxford, 1965.

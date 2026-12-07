---
number: 9
title: "Método de Krylov"
description: "Teorema de Cayley-Hamilton y método de Krylov."
hasVideo: true
videoLink: "https://www.youtube.com/embed/1uJEw2hDxBU"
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

## Ejercicios resueltos

### Ejercicio 1: ecuación característica de una matriz de 3 × 3

> **Enunciado.** Obtenga la ecuación característica de la siguiente matriz aplicando el método de Krylov:
>
> $$
> A = \begin{bmatrix} 2 & 2 & 3 \\ -10 & 1 & 2 \\ -2 & 4 & 9 \end{bmatrix}.
> $$

**Solución.** Como $n = 3$, la ecuación característica es $\lambda^3 + b_1\lambda^2 + b_2\lambda + b_3 = 0$ y, por el teorema de Cayley-Hamilton, los coeficientes cumplen

$$
\begin{bmatrix} A^2\vec{y} & A\vec{y} & \vec{y} \end{bmatrix}
\begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix} = -A^3\vec{y}.
$$

Se elige $\vec{y} = (1, 0, 0)^T$ y se calculan las potencias multiplicando cada vector por $A$:

$$
A\vec{y} = \begin{bmatrix} 2 \\ -10 \\ -2 \end{bmatrix}, \qquad
A^2\vec{y} = A\left(A\vec{y}\right) = \begin{bmatrix} -22 \\ -34 \\ -62 \end{bmatrix}, \qquad
A^3\vec{y} = A\left(A^2\vec{y}\right) = \begin{bmatrix} -298 \\ 62 \\ -650 \end{bmatrix}.
$$

El sistema por resolver es

$$
\begin{bmatrix} -22 & 2 & 1 \\ -34 & -10 & 0 \\ -62 & -2 & 0 \end{bmatrix}
\begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix} =
\begin{bmatrix} 298 \\ -62 \\ 650 \end{bmatrix}.
$$

Las dos últimas ecuaciones solo contienen a $b_1$ y $b_2$:

$$
\begin{aligned}
-34b_1 - 10b_2 &= -62, \\
-62b_1 - 2b_2 &= 650,
\end{aligned}
\qquad\Longrightarrow\qquad b_1 = -12, \quad b_2 = 47,
$$

y de la primera, $b_3 = 298 + 22b_1 - 2b_2 = 298 - 264 - 94 = -60$.

**Resultado.**

$$
\boxed{\lambda^3 - 12\lambda^2 + 47\lambda - 60 = 0}
$$

**Valores característicos.** El polinomio se factoriza como $(\lambda - 3)(\lambda - 4)(\lambda - 5)$, de modo que $\lambda_1 = 5$, $\lambda_2 = 4$ y $\lambda_3 = 3$. Como comprobación, $\lambda_1 + \lambda_2 + \lambda_3 = 12 = \operatorname{tr}(A)$ y $\lambda_1\lambda_2\lambda_3 = 60 = \det(A)$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  D. K. Faddeev y V. N. Faddeeva, *Computational Methods of Linear Algebra*. W. H. Freeman, San Francisco, 1963.

3.  J. H. Wilkinson, *The Algebraic Eigenvalue Problem*. Clarendon Press, Oxford, 1965.

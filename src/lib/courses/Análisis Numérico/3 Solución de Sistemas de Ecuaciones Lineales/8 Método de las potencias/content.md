---
number: 8
title: Método de las potencias
description: Lorem ipsum dolor sit amet
---
## Cálculo de valores y vectores característicos

Un valor característico $\lambda$ y un vector característico $\vec{x}$ son aquellos valores que satisfacen la siguiente ecuación:

$$
A \vec{x} = \lambda \vec{x}, \quad \vec{x} \not = \vec{0}
$$

Para calcularlos, se pueden obtener las soluciones no triviales de la ecuación:

$$
A\vec{x} - \lambda \vec{x} = \vec{0}, \quad \Rightarrow  (A - \lambda I) \vec{x} = \vec{0}
$$

lo cual es posible si la matriz $\lambda I - A$ no es de rango completo. Matemáticamente, la condición es equivalente a que el determinante de dicha matriz sea nulo, es decir:

$$
P(\lambda) = \det(A - \lambda I) = 0
$$

A $P(\lambda) = \det(A - \lambda I)$ se le conoce como polinomio característico y a $P(\lambda)=0$ como ecuación característica.

## Método de las potencias: mayor valor característico

Este método es útil para determinar el mayor valor característico (en magnitud) de una matriz.

El procedimiento consiste en emplear la ecuación:

$$
A\vec{x} = \lambda \vec{x}
$$

en forma recursiva, es decir:

$$
\lambda_{i+1}\vec{x}_{i+1} = A\vec{x}_{i}
$$

Para ello se toma un vector inicial $\vec{x}_0 \not = \vec{0}$ para comenzar a iterar. Se realiza el producto $A\vec{x}_0$, se busca el elemento más grande en valor absoluto de dicho vector y ese valor se asigna a $\lambda_1$ considerando su signo. Después se normaliza el vector $A\vec{x}_0$ al dividirlo por $\lambda_1$ y el resultado se asigna a $\vec{x}_1$. El proceso se repite iterativamente.

## Método de las potencias: menor valor característico

Este método es útil para determinar el menor valor característico (en magnitud) de una matriz.

El procedimiento consiste en emplear la ecuación:

$$
A\vec{x} = \lambda \vec{x}
$$

$$
A^{-1}A\vec{x} = \lambda A^{-1}\vec{x}
$$

$$
A^{-1}\vec{x} = \frac{1}{\lambda}\vec{x}
$$

en forma recursiva, es decir:

$$
\frac{1}{\lambda_{i+1}}\vec{x}_{i+1} = A^{-1}\vec{x}_i
$$

Para ello se toma un vector inicial $\vec{x}_0 \not = \vec{0}$ para comenzar a iterar. Se realiza el producto $A^{-1}\vec{x}_0$, se busca el elemento más grande en valor absoluto de dicho vector y ese valor se asigna a $\frac{1}{\lambda_1}$ considerando su signo. Después se normaliza el vector $A^{-1}\vec{x}_0$ al multiplicarlo por $\lambda_1$ y el resultado se asigna a $\vec{x}_1$. El proceso se repite iterativamente.

## Referencias

* Burden, R. L. and Faires, J. D., *Análisis numérico*. 7a ed., Thomson, México, 2002.
* Chapra, S. C. and Canale, P. P., *Numerical Methods for Engineers*. 7a ed., McGraw-Hill, USA, 2015.
---
number: 8
title: "Método de las potencias: mayor y menor valor característico"
description: "Método de las potencias para obtener el mayor y el menor valor característico de una matriz."
---
## Cálculo de valores y vectores característicos

Un valor característico $\lambda$ y un vector característico $\vec{x}$ son aquellos valores que satisfacen la siguiente ecuación,

$$
A \vec{x} = \lambda \vec{x}, \quad \vec{x} \neq  \vec{0}
$$

Para calcularlos, se pueden obtener las soluciones no triviales de la ecuación,

$$
A\vec{x} - \lambda \vec{x} = \vec{0}, \quad \Rightarrow  (A - \lambda I) \vec{x} = \vec{0},
$$

lo cual es posible si la matriz $A - \lambda I$ no es de rango completo. Matemáticamente, la condición es equivalente a que el determinante de dicha matriz sea nulo, es decir,

$$
P(\lambda) = \det(\lambda I - A) = 0.
$$

A $P(\lambda) = \det(\lambda I - A)$ se le conoce como polinomio característico y a $P(\lambda)=0$ como ecuación característica.

## Método de las potencias: mayor valor característico

### Cálculo del mayor valor característico

Este método es útil para determinar el mayor valor característico (en magnitud) de una matriz.  
El procedimiento consiste en emplear la ecuación

$$
A\vec{x} = \lambda \vec{x},
$$

en forma recursiva, es decir,

$$
\lambda_{i+1}\vec{x}_{i+1} = A\vec{x}_{i}.
$$

Para ello se toma un vector inicial $\vec{x}_0 \neq  \vec{0}$ para comenzar a iterar. Se realiza el producto $A\vec{x}_0$, se busca el elemento más grande en valor absoluto de dicho vector y ese valor se asigna a $\lambda_1$ considerando su signo. Después se normaliza el vector $A\vec{x}_0$ al dividirlo por $\lambda_1$ y el resultado se asigna a $\vec{x}_1$. El proceso se repite iterativamente.

### Condiciones de convergencia

El método de las potencias converge al valor característico de mayor magnitud si [2, cap. 9]:

- $A$ tiene un valor característico dominante: $|\lambda_1| > |\lambda_2| \geq \dots \geq |\lambda_n|$.

- $A$ tiene $n$ vectores característicos linealmente independientes.

- El vector inicial $\vec{x}_0$ tiene una componente no nula en la dirección del vector característico asociado a $\lambda_1$.

La rapidez de convergencia depende del cociente $|\lambda_2/\lambda_1|$: mientras más cercano a 1, más lenta es la convergencia.  
Para el menor valor característico, las mismas condiciones deben cumplirse para $A^{-1}$ (cuyos valores característicos son $1/\lambda_i$): se requiere que $A$ sea no singular y que $|\lambda_n| < |\lambda_{n-1}|$.

## Método de las potencias: menor valor característico

### Cálculo del menor valor característico

Este método es útil para determinar el menor valor característico (en magnitud) de una matriz.  
El procedimiento consiste en emplear la ecuación

$$
A\vec{x} = \lambda \vec{x},
$$

$$
A^{-1}A\vec{x} = \lambda A^{-1}\vec{x},
$$

$$
A^{-1}\vec{x} = \frac{1}{\lambda}\vec{x},
$$

en forma recursiva, es decir,

$$
\frac{1}{\lambda_{i+1}}\vec{x}_{i+1} = A^{-1}\vec{x}_i.
$$

Para ello se toma un vector inicial $\vec{x}_0 \neq  \vec{0}$ para comenzar a iterar. Se realiza el producto $A^{-1}\vec{x}_0$, se busca el elemento más grande en valor absoluto de dicho vector y ese valor se asigna a $\frac{1}{\lambda_1}$ considerando su signo. Después se normaliza el vector $A^{-1}\vec{x}_0$ al multiplicarlo por $\lambda_1$ y el resultado se asigna a $\vec{x}_1$. El proceso se repite iterativamente.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  G. H. Golub y C. F. Van Loan, *Matrix Computations*. 4.<sup>a</sup> ed., Johns Hopkins University Press, Baltimore, 2013.

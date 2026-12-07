---
number: 8
title: "Método de las potencias: mayor y menor valor característico"
description: "Método de las potencias para obtener el mayor y el menor valor característico de una matriz."
hasVideo: true
videoLink: "https://www.youtube.com/embed/UHCbIk66Se0"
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

## Ejercicios resueltos

### Ejercicio 1: mayor valor característico

> **Enunciado.** Por medio del método iterativo de las potencias, obtenga el mayor valor característico de $A$ con su vector característico asociado (considere $\varepsilon_s = 0.1$, máximo 6 iteraciones):
>
> $$
> A = \begin{bmatrix} 4 & 2 & -2 \\ -5 & 3 & 2 \\ -2 & 4 & 1 \end{bmatrix}.
> $$

**Solución.** Se parte de $\vec{x}_0 = (1, 0, 0)^T$. En cada iteración se calcula $A\vec{x}_{i-1}$, se factoriza el elemento de mayor valor absoluto (que es la aproximación $\lambda_i$) y el vector que queda es $\vec{x}_i$. Se redondea a tres cifras decimales.

$$
A\vec{x}_{0} = \begin{bmatrix}4.000 \\ -5.000 \\ -2.000\end{bmatrix} = (-5.000)\begin{bmatrix}-0.800 \\ 1.000 \\ 0.400\end{bmatrix}\quad\Rightarrow\quad \lambda_{1} = -5.000
$$

$$
A\vec{x}_{1} = \begin{bmatrix}-2.000 \\ 7.800 \\ 6.000\end{bmatrix} = 7.800\begin{bmatrix}-0.256 \\ 1.000 \\ 0.769\end{bmatrix}\quad\Rightarrow\quad \lambda_{2} = 7.800,\ \ \varepsilon_{2} = \lvert \lambda_{2} - \lambda_{1} \rvert = 12.800
$$

$$
A\vec{x}_{2} = \begin{bmatrix}-0.562 \\ 5.818 \\ 5.281\end{bmatrix} = 5.818\begin{bmatrix}-0.097 \\ 1.000 \\ 0.908\end{bmatrix}\quad\Rightarrow\quad \lambda_{3} = 5.818,\ \ \varepsilon_{3} = \lvert \lambda_{3} - \lambda_{2} \rvert = 1.982
$$

$$
A\vec{x}_{3} = \begin{bmatrix}-0.204 \\ 5.301 \\ 5.102\end{bmatrix} = 5.301\begin{bmatrix}-0.038 \\ 1.000 \\ 0.962\end{bmatrix}\quad\Rightarrow\quad \lambda_{4} = 5.301,\ \ \varepsilon_{4} = \lvert \lambda_{4} - \lambda_{3} \rvert = 0.517
$$

$$
A\vec{x}_{4} = \begin{bmatrix}-0.076 \\ 5.114 \\ 5.038\end{bmatrix} = 5.114\begin{bmatrix}-0.015 \\ 1.000 \\ 0.985\end{bmatrix}\quad\Rightarrow\quad \lambda_{5} = 5.114,\ \ \varepsilon_{5} = \lvert \lambda_{5} - \lambda_{4} \rvert = 0.187
$$

$$
A\vec{x}_{5} = \begin{bmatrix}-0.030 \\ 5.045 \\ 5.015\end{bmatrix} = 5.045\begin{bmatrix}-0.006 \\ 1.000 \\ 0.994\end{bmatrix}\quad\Rightarrow\quad \lambda_{6} = 5.045,\ \ \varepsilon_{6} = \lvert \lambda_{6} - \lambda_{5} \rvert = 0.069
$$

**Resultado.** En la iteración 6, $\varepsilon = 0.069 < 0.1$:

$$
\lambda_{\max} \approx 5.045, \qquad \vec{x} \approx \begin{bmatrix}-0.006 \\ 1.000 \\ 0.994\end{bmatrix}.
$$

Los valores característicos exactos de $A$ son $5$, $2$ y $1$; el mayor es $\lambda = 5$, con vector característico $(0, 1, 1)^T$. El método converge con rapidez porque el cociente entre el segundo y el primer valor característico, $2/5$, es pequeño.

### Ejercicio 2: menor valor característico

> **Enunciado.** Por medio del método iterativo de las potencias, obtenga el menor valor característico de la misma matriz $A$ con su vector característico asociado (considere $\varepsilon_s = 0.1$, máximo 6 iteraciones).

**Solución.** Los valores característicos de $A^{-1}$ son los recíprocos de los de $A$, así que el mayor valor característico de $A^{-1}$ es $1/\lambda_{\min}$. Primero se calcula la inversa ($\det A = 10$):

$$
A^{-1} = \frac{1}{10}\begin{bmatrix} -5 & -10 & 10 \\ 1 & 0 & 2 \\ -14 & -20 & 22 \end{bmatrix}
= \begin{bmatrix} -0.5 & -1 & 1 \\ 0.1 & 0 & 0.2 \\ -1.4 & -2 & 2.2 \end{bmatrix}.
$$

Se aplica el método de las potencias a $A^{-1}$ con $\vec{x}_0 = (1, 0, 0)^T$:

$$
A^{-1}\vec{x}_{0} = \begin{bmatrix}-0.500 \\ 0.100 \\ -1.400\end{bmatrix} = (-1.400)\begin{bmatrix}0.357 \\ -0.071 \\ 1.000\end{bmatrix}\quad\Rightarrow\quad \frac{1}{\lambda_{1}} = -1.400,\ \ \lambda_{1} = -0.714
$$

$$
A^{-1}\vec{x}_{1} = \begin{bmatrix}0.893 \\ 0.236 \\ 1.842\end{bmatrix} = 1.842\begin{bmatrix}0.485 \\ 0.128 \\ 1.000\end{bmatrix}\quad\Rightarrow\quad \frac{1}{\lambda_{2}} = 1.842,\ \ \lambda_{2} = 0.543,\ \ \varepsilon_{2} = \lvert \lambda_{2} - \lambda_{1} \rvert = 1.257
$$

$$
A^{-1}\vec{x}_{2} = \begin{bmatrix}0.630 \\ 0.249 \\ 1.265\end{bmatrix} = 1.265\begin{bmatrix}0.498 \\ 0.197 \\ 1.000\end{bmatrix}\quad\Rightarrow\quad \frac{1}{\lambda_{3}} = 1.265,\ \ \lambda_{3} = 0.791,\ \ \varepsilon_{3} = \lvert \lambda_{3} - \lambda_{2} \rvert = 0.248
$$

$$
A^{-1}\vec{x}_{3} = \begin{bmatrix}0.554 \\ 0.250 \\ 1.109\end{bmatrix} = 1.109\begin{bmatrix}0.500 \\ 0.225 \\ 1.000\end{bmatrix}\quad\Rightarrow\quad \frac{1}{\lambda_{4}} = 1.109,\ \ \lambda_{4} = 0.902,\ \ \varepsilon_{4} = \lvert \lambda_{4} - \lambda_{3} \rvert = 0.111
$$

$$
A^{-1}\vec{x}_{4} = \begin{bmatrix}0.525 \\ 0.250 \\ 1.050\end{bmatrix} = 1.050\begin{bmatrix}0.500 \\ 0.238 \\ 1.000\end{bmatrix}\quad\Rightarrow\quad \frac{1}{\lambda_{5}} = 1.050,\ \ \lambda_{5} = 0.952,\ \ \varepsilon_{5} = \lvert \lambda_{5} - \lambda_{4} \rvert = 0.050
$$

**Resultado.** En la iteración 5, $\varepsilon = 0.050 < 0.1$:

$$
\lambda_{\min} \approx 0.952, \qquad \vec{x} \approx \begin{bmatrix}0.500 \\ 0.238 \\ 1.000\end{bmatrix}.
$$

El valor exacto es $\lambda_{\min} = 1$, con vector característico $(1, \tfrac{1}{2}, 2)^T$, proporcional a $(0.5, 0.25, 1)^T$.

> **Nota.** En el cálculo hecho en clase, el producto de la segunda iteración quedó mal: $A^{-1}\vec{x}_1$ con $\vec{x}_1 = (0.357, -0.071, 1.000)^T$ es $(0.892, 0.236, 1.842)^T$, no $(-0.714, 0.002, 0.002)^T$. Con el producto correcto, las aproximaciones $\lambda_i$ se acercan a 1.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  G. H. Golub y C. F. Van Loan, *Matrix Computations*. 4.<sup>a</sup> ed., Johns Hopkins University Press, Baltimore, 2013.

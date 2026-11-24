---
number: 7
title: "Métodos de Jacobi y Gauss-Seidel"
description: "Normas de vectores y métodos iterativos de Jacobi y Gauss-Seidel."
---
## Normas de vectores

Antes de introducir nuevos métodos para resolver sistemas de ecuaciones lineales, es conveniente recordar brevemente cómo se definen algunas normas de vectores.  
Sea $\vec{x}$ un vector $\vec{x}\in\mathbb{R}^n$ con componentes $\vec{x}=\left[ x_1 \ x_2 \ x_3 \ \dots \ x_n \right]^T$. Se definen las siguientes normas de $\vec{x}$:

- Norma 1,

  $$
  \lVert \vec{x}\rVert_1 = |x_1| + |x_2| + |x_3| + \dots + |x_n|.
  $$

- Norma 2 (euclidiana),

  $$
  \lVert \vec{x}\rVert_2 = \sqrt{x_1^2 + x_2^2 + x_3^2 + \dots + x_n^2}.
  $$

<!-- -->

- Norma $p$,

  $$
  \lVert \vec{x}\rVert_p = \left(|x_1|^p + |x_2|^p + |x_3|^p + \dots + |x_n|^p \right)^{\frac{1}{p}}.
  $$

- Norma $\infty$,

  $$
  \lVert \vec{x}\rVert_\infty = \max\{|x_1|, |x_2|, |x_3|, \dots, |x_n|\}.
  $$

## Método de Jacobi

A diferencia del método de Gauss-Jordan, el de Jacobi es un método de aproximaciones sucesivas. Al igual que los métodos estudiados en el tema anterior, este es iterativo, y cuando converge se aproxima a la solución en cada iteración, partiendo de un valor inicial.

Suponga que en el sistema de ecuaciones

$$
A\vec{x} = \vec{b}, \tag{1}
$$

la matriz $A$ se sustituye por

$$
A = D + R,
$$

donde $D$ es una matriz diagonal; es decir, una matriz cuadrada cuyos elementos de la diagonal principal son los únicos diferentes de cero y coinciden con los valores de los elementos de la diagonal principal de la matriz $A$ (se requiere $a_{ii} \neq 0$ para que exista $D^{-1}$).

$R$ es otra matriz que contiene ceros en su diagonal principal y los elementos restantes coinciden con los demás elementos de $A$. Se efectúa la sustitución en la ecuación (1):

$$
(D+R)\vec{x} = \vec{b},
$$

lo cual equivale a

$$
D \vec{x} + R \vec{x} = \vec{b}.
$$

Se resta $R \vec{x}$ en ambos miembros

$$
D \vec{x} = \vec{b} - R \vec{x},
$$

y se multiplica por $D^{-1}$ para obtener

$$
\vec{x} = D^{-1}\vec{b} - D^{-1}R \vec{x}.
$$

Ecuación que puede manejarse como fórmula de recurrencia de la siguiente forma:

$$
\boxed{\vec{x}^{(k+1)} = D^{-1}\vec{b} - D^{-1}R \vec{x}^{(k)}.} \tag{2}
$$

El método de Jacobi, definido por la fórmula de recurrencia (2) consiste en que dado el sistema (1) se despeje a $x_1$ de la primera ecuación, $x_2$ de la segunda, $x_3$ de la tercera y así sucesivamente.

$$
\begin{split}
    x_1^{(k+1)} &= \frac{1}{a_{11}}\left(b_1 - a_{12}x_2^{(k)} - a_{13}x_3^{(k)} - \dots - a_{1n}x_n^{(k)}\right), \\
    \vdots \\
    x_n^{(k+1)} &= \frac{1}{a_{nn}}\left(b_n - a_{n1}x_1^{(k)} - a_{n2}x_2^{(k)} - \dots - a_{n,n-1}x_{n-1}^{(k)}\right).
    \end{split}
$$

Se parte de una primera aproximación $\vec{x}^{(0)} = \left[ x_1^{(0)} \ x_2^{(0)} \ x_3^{(0)} \ \dots \ x_n^{(0)} \right]^T.$

Se considerará una buena aproximación a la solución del sistema aquella que cumpla con la condición

$$
\left\lVert \vec{x}^{(k+1)} - \vec{x}^{(k)} \right\rVert \leq \epsilon,
$$

donde $\epsilon$ es un valor de tolerancia preestablecido.

### Convergencia del método de Jacobi

Este método posee la desventaja de que no siempre converge a la solución del sistema y algunas veces lo hace lentamente.  
La **condición suficiente** para la convergencia es que la matriz $A$ sea diagonal estrictamente dominante por filas o por columnas.

Cuando esta condición se cumple puede asegurarse la convergencia, pero en el caso contrario no es posible asegurar nada.

- **Matriz estrictamente diagonal dominante por filas**: los coeficientes de la diagonal principal son mayores, en valor absoluto, que la suma de los demás elementos del renglón correspondiente.

  $$
  |a_{ii}| > \sum_{\substack{j=1\\ j\neq i}}^{n}|a_{ij}|, \quad \forall i \in \{1,2,\dots,n\}
  $$

- **Matriz estrictamente diagonal dominante por columnas**: los coeficientes de la diagonal principal son mayores, en valor absoluto, que la suma de los demás elementos de la columna correspondiente.

  $$
  |a_{jj}| > \sum_{\substack{i=1\\ i\neq j}}^{n}|a_{ij}|, \quad \forall j \in \{1,2,\dots,n\}
  $$

## Método de Gauss-Seidel

Este método **es prácticamente el mismo que el de Jacobi**, la única diferencia estriba en que el de Gauss-Seidel generalmente se acerca más rápidamente a la solución, siempre y cuando exista convergencia (mismo criterio que en el caso de Jacobi), debido a que una vez que se calcula el valor $x_i^{(k+1)}$, este se utiliza en la misma iteración; esto es:

$$
\begin{split}
    x_1^{(k+1)} &= \frac{1}{a_{11}}\left(b_1 - a_{12}x_2^{(k)} - a_{13}x_3^{(k)} - \dots - a_{1n}x_n^{(k)}\right), \\
    x_2^{(k+1)} &= \frac{1}{a_{22}}\left(b_2 - a_{21}x_1^{(k+1)} - a_{23}x_3^{(k)} - \dots - a_{2n}x_n^{(k)}\right), \\
    \vdots \\
    x_n^{(k+1)} &= \frac{1}{a_{nn}}\left(b_n - a_{n1}x_1^{(k+1)} - a_{n2}x_2^{(k+1)} - \dots - a_{n,n-1}x_{n-1}^{(k+1)}\right).
    \end{split}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

---
number: 4
title: "Forma vectorial de los métodos de Runge-Kutta"
description: "Paso de una EDO de orden n a la forma vectorial y problema de prueba de tercer orden."
---
Considere la siguiente forma vectorial para una ecuación diferencial ordinaria de orden $n$ (en general no lineal):

$$ \dot{\vec{x}} = \vec{f}(t; \vec{x}), \qquad \vec{x}(t_0) = \vec{x}_0 $$

donde $\dot{\vec{x}} = \dfrac{d\vec{x}}{dt}$, $\vec{x} \in \mathbb{R}^n$ es el vector de variables de estado, $\vec{f} : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n$ es un campo vectorial y $t \in \mathbb{R}$ es un escalar.

Para obtener las expresiones vectoriales, basta con realizar los siguientes cambios de variable en las fórmulas escalares:

| Escalar | Vectorial |
|:---:|:---:|
| $x$ | $t$ |
| $y$ | $\vec{x}$ |
| $y'$ | $\dot{\vec{x}}$ |
| $x_0$ | $t_0$ |
| $y_0$ | $\vec{x}_0$ |

**¿Cómo se lleva una EDO de orden $n$ a la forma vectorial?** Se despeja la derivada de mayor orden y se definen las variables de estado como la función y sus derivadas hasta el orden $n-1$:

$$ x_1 = x, \quad x_2 = \dot{x}, \quad \dots, \quad x_n = x^{(n-1)} $$

## Problema de prueba (vectorial)
Resolveremos la siguiente EDO no lineal de tercer orden en el intervalo $t \in [1, 4]$ con $h = 0.5$:

$$ 3t\,\dddot{x} - e^{-t}\,\ddot{x} - \dot{x} - \sin(t)\,x + 4\cos(t\,x) = 0, \qquad x(1) = 2,\quad \dot{x}(1) = 0,\quad \ddot{x}(1) = 0 $$

Con el cambio de variables $x_1 = x$, $x_2 = \dot{x}$, $x_3 = \ddot{x}$, se obtiene:

$$
\dot{\vec{x}} =
\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \\ \dot{x}_3 \end{bmatrix} =
\begin{bmatrix} x_2 \\ x_3 \\ \dfrac{1}{3t}\left(e^{-t}x_3 + x_2 + \sin(t)\,x_1 - 4\cos(t\,x_1)\right) \end{bmatrix}
= \vec{f}(t; \vec{x}),
\qquad
\vec{x}_0 = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}
$$

En Python, el vector $\vec{x}$ se maneja como un arreglo de `numpy`, de modo que las operaciones $\vec{x}_i + \tfrac{1}{2}\vec{k}_1$, $h\,\vec{f}$, etc., se realizan componente a componente de forma automática.

---
number: 5
title: "Métodos de Runge-Kutta para EDO de orden superior"
description: "Métodos de Runge-Kutta aplicados a ecuaciones diferenciales de orden superior."
---
## Introducción

Considere la siguiente forma vectorial de un sistema de $n$ ecuaciones diferenciales ordinarias de primer orden (en general no lineal), al que se puede reducir una EDO de orden $n$:

$$
\dot{\vec{x}} = \vec{f}(t;\vec{x})
$$

donde $\dot{\vec{x}} = \frac{\mathrm{d}\vec{x}}{\mathrm{d}t}$, $\vec{x} \in \mathbb{R}^n$ es el vector de variables de estado, $\vec{f}: \mathbb{R} \times \mathbb{R}^n \rightarrow \mathbb{R}^n$ es un campo vectorial y $t \in \mathbb{R}$ es un escalar.

Cabe mencionar que, generalmente, una ecuación diferencial de orden $n$ se puede llevar a esa representación mediante manipulaciones algebraicas.

## Métodos de Runge-Kutta

Para generar las expresiones de los métodos de Runge-Kutta para ecuaciones diferenciales de orden $n$, se puede partir de la forma genérica de una ecuación diferencial de primer orden (escalar) y realizar un cambio de variables para generar su representación vectorial.

- Representación escalar:

  $$
  y'=f(x,y), \quad y(x_0)= y_0
  $$

- Representación vectorial:

  $$
  \dot{\vec{x}} = \vec{f}(t;\vec{x}), \quad \vec{x}(t_0)=\vec{x}_0
  $$

Como se aprecia, deben realizarse los siguientes cambios de variable:

- $x \rightarrow t$

- $y \rightarrow \vec{x}$

- $y' \rightarrow \dot{\vec{x}}$

- $x_0 \rightarrow t_0$

- $y_0 \rightarrow \vec{x}_0$

Si este procedimiento es realizado en las expresiones de los métodos de Runge-Kutta se obtiene la forma vectorial de los mismos.

## Fórmulas básicas de Runge-Kutta

### RK1 (Runge-Kutta de primer orden)

Este método es equivalente al de Euler y se expresa como:

$$
\boxed{
    {\color{blue}
        \begin{aligned}
        \vec{x}_{i+1} &= \vec{x}_i + \vec{k}_1, \\
        \vec{k}_1 &= h \ \vec{f}(t_i;\vec{x}_i)
        \end{aligned}
    }
}
$$

### RK2 (Runge-Kutta de segundo orden)

Este método es equivalente al de Euler-Gauss y se expresa como:

$$
\boxed{
    {\color{blue}
        \begin{aligned}
        \vec{x}_{i+1} &= \vec{x}_i + \frac{1}{2}(\vec{k}_1+\vec{k}_2), \\
        \vec{k}_1 &= h \ \vec{f}(t_i;\vec{x}_i), \\
        \vec{k}_2 &= h \ \vec{f}(t_i+h;\vec{x}_i+\vec{k}_1)
        \end{aligned}
    }
}
$$

### RK3 (Runge-Kutta de tercer orden)

Este método se expresa como:

$$
\boxed{
{\color{blue}
\begin{aligned}
\vec{x}_{i+1} &= \vec{x}_i + \frac{1}{6}(\vec{k}_1 + 4\vec{k}_2 + \vec{k}_3), \\
\vec{k}_1 &= h \ \vec{f}(t_i;\vec{x}_i), \\
\vec{k}_2 &= h \ \vec{f}\left(t_i+\frac{1}{2}h;\vec{x}_i + \frac{1}{2}\vec{k}_1\right), \\
\vec{k}_3 &= h \ \vec{f}\left(t_i+h;\vec{x}_i - \vec{k}_1 +2\vec{k}_2\right)
\end{aligned}
}
}
$$

### RK4 (Runge-Kutta de cuarto orden)

Este método se expresa como:

$$
\boxed{
    {\color{blue}
        \begin{aligned}
        \vec{x}_{i+1} &= \vec{x}_i + \frac{1}{6}(\vec{k}_1 + 2\vec{k}_2 + 2\vec{k}_3 + \vec{k}_4), \\
        \vec{k}_1 &= h \ \vec{f}(t_i;\vec{x}_i), \\
        \vec{k}_2 &= h \ \vec{f}\left(t_i+\frac{1}{2}h;\vec{x}_i + \frac{1}{2}\vec{k}_1\right), \\
        \vec{k}_3 &= h \ \vec{f}\left(t_i+\frac{1}{2}h;\vec{x}_i + \frac{1}{2}\vec{k}_2\right), \\
        \vec{k}_4 &= h \ \vec{f}\left(t_i+h;\vec{x}_i + \vec{k}_3\right)
        \end{aligned}
    }
}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

---
number: 3
title: "Métodos de Runge-Kutta"
description: "Métodos de Runge-Kutta y sus fórmulas básicas."
---
## Introducción

Considere la forma genérica de una ecuación diferencial de primer orden:

$$
y'=f(x,y)
$$

donde $y'=\frac{\mathrm{d}y}{\mathrm{d}x}$. Cabe mencionar que una EDO de primer orden siempre se puede llevar a esta forma mediante manipulaciones algebraicas, es decir, despejando a $y'$. Para estudiar los métodos de Runge-Kutta, considere las estructuras de los métodos de Euler y de Euler-Gauss:

$$
{\color{blue}
        \left\{
        \begin{aligned}
        {\color{red}{{y_{i+1}}_E}} &= y_i + h f(x_i,y_i) \hspace{31mm} \leftarrow \text{{\color{red}{Euler}}} \\
        x_{i+1} &= x_i+h \\
        y_{i+1} &= y_i + \frac{h}{2}\left[f(x_i,y_i) + f(x_{i+1},{\color{red}{{y_{i+1}}_E}})\right] \leftarrow \text{{\color{red}{Euler-Gauss}}}
        \end{aligned}
        \right.
    }
$$

Ambos pueden escribirse como:

$$
y_{i+1} = y_i + h\phi(x_i,y_i) \tag{1}
$$

donde, en el método de Euler,

$$
\phi(x,y) = f(x,y)
$$

y en el de Euler-Gauss

$$
\phi(x,y) = \frac{1}{2}\left[f(x,y) + f(x+h,y+hy')\right]
$$

## Métodos de Runge-Kutta

Los métodos de Runge-Kutta consisten en obtener una ecuación similar a la expresión (1), considerando la siguiente forma genérica de aproximar el valor de $y_{i+1}$:

$$
y_{i+1} = y_i + (\omega_1k_1 + \omega_2k_2 + \omega_3k_3 + \dots + \omega_nk_n)
$$

donde

$$
\begin{aligned}
k_1 &= hf(x_i,y_i) \\
k_2 &= hf(x_i+\alpha_2h,y_i+\beta_{2,1}k_1) \\
k_3 &= hf(x_i+\alpha_3h,y_i + \beta_{3,1}k_1 + \beta_{3,2}k_2) \\
k_4 &= hf(x_i+\alpha_4h,y_i + \beta_{4,1}k_1 + \beta_{4,2}k_2 + \beta_{4,3}k_3) \\
& \ \ \vdots \\
k_n &= hf(x_i+\alpha_nh,y_i + \beta_{n,1}k_1 + \beta_{n,2}k_2 + \beta_{n,3}k_3 + \dots + \beta_{n,n-1}k_{n-1})
\end{aligned}
$$

Además, $\omega_1$, $\omega_2$, $\dots$, $\omega_n$, $\alpha_2$, $\alpha_3$, $\dots$, $\alpha_n$, $\beta_{2,1}$, $\beta_{3,1}$, $\beta_{3,2}$, $\dots$, $\beta_{n,n-1}$ son constantes que deben determinarse, de tal forma que proporcionen la mayor exactitud posible a la solución de la ecuación diferencial.

- El número de evaluaciones $k_i$ (etapas) determina el orden del método hasta orden 4; para órdenes mayores se requieren más etapas.

- Los métodos de Runge-Kutta de orden superior tienen un error menor que los de Euler y Euler-Gauss.

- Con respecto a la aproximación con polinomios de Taylor, tienen la ventaja de que no requieren evaluar ninguna derivada, sino únicamente la función $f(x,y)$.

## Fórmulas básicas de Runge-Kutta

### RK1 (Runge-Kutta de primer orden)

Este método es el de Euler y se expresa como:

$$
\boxed{
    {\color{blue}
        \begin{aligned}
        y_{i+1} &= y_i + k_1, \\
        k_1 &= h \ f(x_i,y_i)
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
        y_{i+1} &= y_i + \frac{1}{2}(k_1+k_2), \\
        k_1 &= h \ f(x_i,y_i), \\
        k_2 &= h \ f(x_i+h,y_i+k_1)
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
y_{i+1} &= y_i + \frac{1}{6}(k_1 + 4k_2 + k_3), \\
k_1 &= h \ f(x_i,y_i), \\
k_2 &= h \ f\left(x_i+\frac{1}{2}h,y_i + \frac{1}{2}k_1\right), \\
k_3 &= h \ f\left(x_i+h,y_i - k_1 +2k_2\right)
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
        y_{i+1} &= y_i + \frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4), \\
        k_1 &= h \ f(x_i,y_i), \\
        k_2 &= h \ f\left(x_i+\frac{1}{2}h,y_i + \frac{1}{2}k_1\right), \\
        k_3 &= h \ f\left(x_i+\frac{1}{2}h,y_i + \frac{1}{2}k_2\right), \\
        k_4 &= h \ f\left(x_i+h,y_i + k_3\right)
        \end{aligned}
    }
}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

---
number: 3
title: "Métodos de Runge-Kutta"
description: "Métodos de Runge-Kutta y sus fórmulas básicas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/AON5BE0evwM"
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

## Ejercicios resueltos

### Ejercicio 1: Runge-Kutta de orden 2 (opción múltiple)

> **Enunciado.** Resuelva la siguiente ecuación diferencial, sujeta a condiciones iniciales, empleando el método numérico de Runge-Kutta de orden 2 en el intervalo $0 \le x \le 5h$ (considere $h = 0.3$). Determine el valor de $y_5$ para $x = 1.5$. Redondee a tres cifras decimales.
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} + \left(-\operatorname{sen}(x) - 0.2\cos(x)\right)y = 0, \qquad y(0) = 4
> $$
>
> (a) 11.985 &nbsp; (b) 12.264 &nbsp; (c) 12.120 &nbsp; (d) 12.231

**Solución.** $y' = f(x, y) = \left(\operatorname{sen}(x) + 0.2\cos(x)\right)y$, con

$$
y_{i+1} = y_i + \frac{1}{2}(k_1 + k_2), \qquad k_1 = h\,f(x_i, y_i), \qquad k_2 = h\,f(x_i + h, y_i + k_1).
$$

En la primera iteración:

$$
\begin{aligned}
k_1 &= 0.3\left[\operatorname{sen}(0) + 0.2\cos(0)\right](4) = 0.2400, \\
k_2 &= 0.3\left[\operatorname{sen}(0.3) + 0.2\cos(0.3)\right](4 + 0.2400) = 0.6189, \\
y_1 &= 4 + \tfrac{1}{2}(0.2400 + 0.6189) = 4.4295.
\end{aligned}
$$

| $i$ | $x_i$ | $y_i$ | $k_1$ | $k_2$ | $y_{i+1}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.0$ | $4.0000$ | $0.2400$ | $0.6189$ | $4.4295$ |
| $1$ | $0.3$ | $4.4295$ | $0.6466$ | $1.1112$ | $5.3084$ |
| $2$ | $0.6$ | $5.3084$ | $1.1621$ | $1.7619$ | $6.7703$ |
| $3$ | $0.9$ | $6.7703$ | $1.8435$ | $2.5958$ | $8.9900$ |
| $4$ | $1.2$ | $8.9900$ | $2.7092$ | $3.5506$ | $12.1199$ |

Los valores intermedios se conservan con todas sus cifras en la calculadora (tecla ANS); aquí se muestran con cuatro decimales y el resultado final se redondea a tres.

**Resultado.** $y_5 = y(1.5) \approx 12.120$: **respuesta (c)**. Si cada valor intermedio se redondea a tres cifras antes de usarlo, se obtiene $12.121$; la diferencia en la última cifra se debe a ese redondeo. La solución exacta es $y = 4e^{1 - \cos(x) + 0.2\operatorname{sen}(x)}$, con $y(1.5) = 12.367$.

### Ejercicio 2: Runge-Kutta de orden 4 (opción múltiple)

> **Enunciado.** Resuelva la siguiente ecuación diferencial, sujeta a condiciones iniciales, empleando el método numérico de Runge-Kutta de orden 4 en el intervalo $0 \le x \le 5h$ (considere $h = 0.5$). Determine el valor de $y_5$ para $x = 2.5$. Redondee a tres cifras decimales.
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} + \left(-1.6 + e^{-x}\right)y = 0, \qquad y(0) = 3
> $$
>
> (a) 65.3897 &nbsp; (b) 65.3526 &nbsp; (c) 65.2131 &nbsp; (d) 65.3429

**Solución.** $y' = f(x, y) = \left(1.6 - e^{-x}\right)y$, con

$$
\begin{aligned}
y_{i+1} &= y_i + \tfrac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4), \\
k_1 &= h\,f(x_i, y_i), \qquad k_2 = h\,f\left(x_i + \tfrac{1}{2}h, y_i + \tfrac{1}{2}k_1\right), \\
k_3 &= h\,f\left(x_i + \tfrac{1}{2}h, y_i + \tfrac{1}{2}k_2\right), \qquad k_4 = h\,f(x_i + h, y_i + k_3).
\end{aligned}
$$

En la primera iteración:

$$
\begin{aligned}
k_1 &= 0.5\left(1.6 - e^{0}\right)(3) = 0.9000, \\
k_2 &= 0.5\left(1.6 - e^{-0.25}\right)(3 + \tfrac{1}{2}(0.9000)) = 1.4166, \\
k_3 &= 0.5\left(1.6 - e^{-0.25}\right)(3 + \tfrac{1}{2}(1.4166)) = 1.5226, \\
k_4 &= 0.5\left(1.6 - e^{-0.5}\right)(3 + 1.5226) = 2.2465, \\
y_1 &= 3 + \tfrac{1}{6}\left(0.9000 + 2(1.4166) + 2(1.5226) + 2.2465\right) = 4.5042.
\end{aligned}
$$

Las demás iteraciones:

| $i$ | $x_i$ | $y_i$ | $k_1$ | $k_2$ | $k_3$ | $k_4$ | $y_{i+1}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.0$ | $3.0000$ | $0.9000$ | $1.4166$ | $1.5226$ | $2.2465$ | $4.5042$ |
| $1$ | $0.5$ | $4.5042$ | $2.2374$ | $3.1703$ | $3.4332$ | $4.8899$ | $7.8932$ |
| $2$ | $1.0$ | $7.8932$ | $4.8627$ | $6.7806$ | $7.4104$ | $10.5355$ | $15.1899$ |
| $3$ | $1.5$ | $15.1899$ | $10.4573$ | $14.5607$ | $16.0238$ | $22.8588$ | $30.9375$ |
| $4$ | $2.0$ | $30.9375$ | $22.6565$ | $31.5852$ | $34.9214$ | $49.9840$ | $65.2131$ |

Los valores intermedios se conservan con todas sus cifras en la calculadora (tecla ANS); aquí se muestran con cuatro decimales y el resultado final se redondea a tres.

**Resultado.** $y_5 = y(2.5) \approx 65.213$ ($65.2131$ con cuatro cifras): **respuesta (c)**. La solución exacta es $y = 3e^{1.6x + e^{-x} - 1}$, con $y(2.5) = 65.411$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

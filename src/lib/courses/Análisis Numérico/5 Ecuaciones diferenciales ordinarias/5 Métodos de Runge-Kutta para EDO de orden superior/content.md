---
number: 5
title: "Métodos de Runge-Kutta para EDO de orden superior"
description: "Métodos de Runge-Kutta aplicados a ecuaciones diferenciales de orden superior."
hasVideo: true
videoLink: "https://www.youtube.com/embed/6D5UEqnLUzg"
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

## Ejercicios resueltos

Resuelva las siguientes ecuaciones diferenciales sujetas a condiciones iniciales utilizando los métodos de Runge-Kutta de 2° y 4° orden. Se redondea a cuatro cifras decimales. Para cada ecuación se usa la representación en variables de estado obtenida en los ejercicios de la sección «Ecuaciones diferenciales de orden superior».

En forma vectorial, los métodos son:

$$
\text{RK2:}\quad
\begin{aligned}
\vec{x}_{i+1} &= \vec{x}_i + \tfrac{1}{2}\left(\vec{K}_1 + \vec{K}_2\right), \\
\vec{K}_1 &= h\,\vec{f}(t_i;\vec{x}_i), \qquad \vec{K}_2 = h\,\vec{f}(t_i + h;\vec{x}_i + \vec{K}_1),
\end{aligned}
$$

$$
\text{RK4:}\quad
\begin{aligned}
\vec{x}_{i+1} &= \vec{x}_i + \tfrac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right), \\
\vec{K}_1 &= h\,\vec{f}(t_i;\vec{x}_i), \qquad \vec{K}_2 = h\,\vec{f}\left(t_i + \tfrac{1}{2}h;\vec{x}_i + \tfrac{1}{2}\vec{K}_1\right), \\
\vec{K}_3 &= h\,\vec{f}\left(t_i + \tfrac{1}{2}h;\vec{x}_i + \tfrac{1}{2}\vec{K}_2\right), \qquad \vec{K}_4 = h\,\vec{f}(t_i + h;\vec{x}_i + \vec{K}_3).
\end{aligned}
$$

### Ejercicio 1: ecuación de segundo orden

> **Enunciado.** $5\dfrac{\mathrm{d}^2P}{\mathrm{d}T^2} - P^2T\dfrac{\mathrm{d}P}{\mathrm{d}T} - 2\operatorname{sen}(T) = 0$, con condiciones iniciales $P(0) = 1$, $\left.\dfrac{\mathrm{d}P}{\mathrm{d}T}\right|_{T=0} = 2$, en el intervalo $0 \le T \le 0.6$ con un tamaño de paso $h = 0.2$.

**Modelo en variables de estado** ($x_1 = P$, $x_2 = P'$, $t = T$):

$$
\dot{\vec{x}} = \vec{f}(t;\vec{x}) = \begin{bmatrix} x_2 \\ \dfrac{1}{5}\left(x_1^2\,t\,x_2 + 2\operatorname{sen}(t)\right) \end{bmatrix},
\qquad
\vec{x}_0 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad t_0 = 0, \quad h = 0.2.
$$

Se requieren $\frac{0.6 - 0}{0.2} = 3$ iteraciones.

**RK4.** En la primera iteración, por ejemplo,

$$
\vec{K}_1 = (0.2)\begin{bmatrix} 2 \\ \frac{1}{5}\left((1)^2(0)(2) + 2\operatorname{sen}(0)\right) \end{bmatrix} = \begin{bmatrix} 0.4 \\ 0 \end{bmatrix},
\qquad
\vec{K}_2 = (0.2)\begin{bmatrix} 2 \\ \frac{1}{5}\left((1.2)^2(0.1)(2) + 2\operatorname{sen}(0.1)\right) \end{bmatrix} = \begin{bmatrix}0.4000 \\ 0.0195\end{bmatrix}.
$$

**Iteración 1** ($t_0 = 0$):

$$
\vec{K}_1 = \begin{bmatrix}0.4000 \\ 0.0000\end{bmatrix}, \quad \vec{K}_2 = \begin{bmatrix}0.4000 \\ 0.0195\end{bmatrix}, \quad \vec{K}_3 = \begin{bmatrix}0.4020 \\ 0.0196\end{bmatrix}, \quad \vec{K}_4 = \begin{bmatrix}0.4039 \\ 0.0477\end{bmatrix},
$$

$$
\vec{x}_{1} = \vec{x}_{0} + \frac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right) = \begin{bmatrix}1.4013 \\ 2.0210\end{bmatrix}.
$$

**Iteración 2** ($t_1 = 0.20$):

$$
\vec{K}_1 = \begin{bmatrix}0.4042 \\ 0.0476\end{bmatrix}, \quad \vec{K}_2 = \begin{bmatrix}0.4090 \\ 0.0867\end{bmatrix}, \quad \vec{K}_3 = \begin{bmatrix}0.4129 \\ 0.0875\end{bmatrix}, \quad \vec{K}_4 = \begin{bmatrix}0.4217 \\ 0.1422\end{bmatrix},
$$

$$
\vec{x}_{2} = \vec{x}_{1} + \frac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right) = \begin{bmatrix}1.8129 \\ 2.1107\end{bmatrix}.
$$

**Iteración 3** ($t_2 = 0.40$):

$$
\vec{K}_1 = \begin{bmatrix}0.4221 \\ 0.1421\end{bmatrix}, \quad \vec{K}_2 = \begin{bmatrix}0.4364 \\ 0.2171\end{bmatrix}, \quad \vec{K}_3 = \begin{bmatrix}0.4439 \\ 0.2215\end{bmatrix}, \quad \vec{K}_4 = \begin{bmatrix}0.4664 \\ 0.3302\end{bmatrix},
$$

$$
\vec{x}_{3} = \vec{x}_{2} + \frac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right) = \begin{bmatrix}2.2544 \\ 2.3356\end{bmatrix}.
$$

**RK2.**

**Iteración 1** ($t_0 = 0$):

$$
\vec{K}_1 = \begin{bmatrix}0.4000 \\ 0.0000\end{bmatrix}, \qquad \vec{K}_2 = \begin{bmatrix}0.4000 \\ 0.0473\end{bmatrix}, \qquad
\vec{x}_{1} = \begin{bmatrix}1.0000 \\ 2.0000\end{bmatrix} + \frac{1}{2}\left(\begin{bmatrix}0.4000 \\ 0.0000\end{bmatrix} + \begin{bmatrix}0.4000 \\ 0.0473\end{bmatrix}\right) = \begin{bmatrix}1.4000 \\ 2.0237\end{bmatrix}.
$$

**Iteración 2** ($t_1 = 0.20$):

$$
\vec{K}_1 = \begin{bmatrix}0.4047 \\ 0.0476\end{bmatrix}, \qquad \vec{K}_2 = \begin{bmatrix}0.4143 \\ 0.1391\end{bmatrix}, \qquad
\vec{x}_{2} = \begin{bmatrix}1.4000 \\ 2.0237\end{bmatrix} + \frac{1}{2}\left(\begin{bmatrix}0.4047 \\ 0.0476\end{bmatrix} + \begin{bmatrix}0.4143 \\ 0.1391\end{bmatrix}\right) = \begin{bmatrix}1.8095 \\ 2.1171\end{bmatrix}.
$$

**Iteración 3** ($t_2 = 0.40$):

$$
\vec{K}_1 = \begin{bmatrix}0.4234 \\ 0.1421\end{bmatrix}, \qquad \vec{K}_2 = \begin{bmatrix}0.4518 \\ 0.3155\end{bmatrix}, \qquad
\vec{x}_{3} = \begin{bmatrix}1.8095 \\ 2.1171\end{bmatrix} + \frac{1}{2}\left(\begin{bmatrix}0.4234 \\ 0.1421\end{bmatrix} + \begin{bmatrix}0.4518 \\ 0.3155\end{bmatrix}\right) = \begin{bmatrix}2.2471 \\ 2.3459\end{bmatrix}.
$$

**Resultados.**

| $t$ | $P$ (RK2) | $P'$ (RK2) | $P$ (RK4) | $P'$ (RK4) |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $1.0000$ | $2.0000$ | $1.0000$ | $2.0000$ |
| $0.20$ | $1.4000$ | $2.0237$ | $1.4013$ | $2.0210$ |
| $0.40$ | $1.8095$ | $2.1171$ | $1.8129$ | $2.1107$ |
| $0.60$ | $2.2471$ | $2.3459$ | $2.2544$ | $2.3356$ |

Con una solución de referencia muy precisa, $P(0.6) = 2.2544$ y $P'(0.6) = 2.3355$: RK4 difiere a lo más en una diezmilésima, mientras que el error de RK2 llega a una centésima.

### Ejercicio 2: ecuación de tercer orden

> **Enunciado.** $-3t\dddot{x} + e^{-t}\ddot{x} + \dot{x} + \operatorname{sen}(t)x - 4\cos(tx) = 0$, con condiciones iniciales $\ddot{x}(1) = 0$, $\dot{x}(1) = 0$, $x(1) = 2$, en el intervalo $1 \le t \le 1.5$ con dos iteraciones.

**Modelo en variables de estado** ($x_1 = x$, $x_2 = \dot{x}$, $x_3 = \ddot{x}$):

$$
\dot{\vec{x}} = \vec{f}(t;\vec{x}) = \begin{bmatrix} x_2 \\ x_3 \\ \dfrac{1}{3t}\left(e^{-t}x_3 + x_2 + \operatorname{sen}(t)x_1 - 4\cos(tx_1)\right) \end{bmatrix},
\qquad
\vec{x}_0 = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}, \quad t_0 = 1.
$$

Con dos iteraciones, $h = \dfrac{t_f - t_0}{n} = \dfrac{1.5 - 1}{2} = 0.25$.

**RK2.** En la primera iteración, por ejemplo,

$$
\vec{K}_1 = (0.25)\begin{bmatrix} 0 \\ 0 \\ \frac{1}{3(1)}\left(e^{-1}(0) + 0 + \operatorname{sen}(1)(2) - 4\cos\left((1)(2)\right)\right) \end{bmatrix} = \begin{bmatrix}0.0000 \\ 0.0000 \\ 0.2790\end{bmatrix},
$$

$$
\vec{K}_2 = (0.25)\begin{bmatrix} 0 \\ 0.2790 \\ \frac{1}{3(1.25)}\left(e^{-1.25}(0.2790) + 0 + \operatorname{sen}(1.25)(2) - 4\cos\left((1.25)(2)\right)\right) \end{bmatrix} = \begin{bmatrix}0.0000 \\ 0.0698 \\ 0.3455\end{bmatrix}.
$$

**Iteración 1** ($t_0 = 1$):

$$
\vec{K}_1 = \begin{bmatrix}0.0000 \\ 0.0000 \\ 0.2790\end{bmatrix}, \qquad \vec{K}_2 = \begin{bmatrix}0.0000 \\ 0.0698 \\ 0.3455\end{bmatrix}, \qquad
\vec{x}_{1} = \begin{bmatrix}2.0000 \\ 0.0000 \\ 0.0000\end{bmatrix} + \frac{1}{2}\left(\begin{bmatrix}0.0000 \\ 0.0000 \\ 0.2790\end{bmatrix} + \begin{bmatrix}0.0000 \\ 0.0698 \\ 0.3455\end{bmatrix}\right) = \begin{bmatrix}2.0000 \\ 0.0349 \\ 0.3123\end{bmatrix}.
$$

**Iteración 2** ($t_1 = 1.25$):

$$
\vec{K}_1 = \begin{bmatrix}0.0087 \\ 0.0781 \\ 0.3485\end{bmatrix}, \qquad \vec{K}_2 = \begin{bmatrix}0.0283 \\ 0.1652 \\ 0.3462\end{bmatrix}, \qquad
\vec{x}_{2} = \begin{bmatrix}2.0000 \\ 0.0349 \\ 0.3123\end{bmatrix} + \frac{1}{2}\left(\begin{bmatrix}0.0087 \\ 0.0781 \\ 0.3485\end{bmatrix} + \begin{bmatrix}0.0283 \\ 0.1652 \\ 0.3462\end{bmatrix}\right) = \begin{bmatrix}2.0185 \\ 0.1566 \\ 0.6597\end{bmatrix}.
$$

**RK4.**

**Iteración 1** ($t_0 = 1$):

$$
\vec{K}_1 = \begin{bmatrix}0.0000 \\ 0.0000 \\ 0.2790\end{bmatrix}, \quad \vec{K}_2 = \begin{bmatrix}0.0000 \\ 0.0349 \\ 0.3231\end{bmatrix}, \quad \vec{K}_3 = \begin{bmatrix}0.0044 \\ 0.0404 \\ 0.3250\end{bmatrix}, \quad \vec{K}_4 = \begin{bmatrix}0.0101 \\ 0.0813 \\ 0.3502\end{bmatrix},
$$

$$
\vec{x}_{1} = \vec{x}_{0} + \frac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right) = \begin{bmatrix}2.0032 \\ 0.0387 \\ 0.3209\end{bmatrix}.
$$

**Iteración 2** ($t_1 = 1.25$):

$$
\vec{K}_1 = \begin{bmatrix}0.0097 \\ 0.0802 \\ 0.3497\end{bmatrix}, \quad \vec{K}_2 = \begin{bmatrix}0.0197 \\ 0.1240 \\ 0.3568\end{bmatrix}, \quad \vec{K}_3 = \begin{bmatrix}0.0252 \\ 0.1248 \\ 0.3591\end{bmatrix}, \quad \vec{K}_4 = \begin{bmatrix}0.0409 \\ 0.1700 \\ 0.3511\end{bmatrix},
$$

$$
\vec{x}_{2} = \vec{x}_{1} + \frac{1}{6}\left(\vec{K}_1 + 2\vec{K}_2 + 2\vec{K}_3 + \vec{K}_4\right) = \begin{bmatrix}2.0266 \\ 0.1633 \\ 0.6763\end{bmatrix}.
$$

**Resultados.**

| $t$ | $x$ (RK2) | $\dot{x}$ (RK2) | $\ddot{x}$ (RK2) | $x$ (RK4) | $\dot{x}$ (RK4) | $\ddot{x}$ (RK4) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $2.0000$ | $0.0000$ | $0.0000$ | $2.0000$ | $0.0000$ | $0.0000$ |
| $1.25$ | $2.0000$ | $0.0349$ | $0.3123$ | $2.0032$ | $0.0387$ | $0.3209$ |
| $1.50$ | $2.0185$ | $0.1566$ | $0.6597$ | $2.0266$ | $0.1633$ | $0.6763$ |

Con una solución de referencia muy precisa, $x(1.5) = 2.0265$, $\dot{x}(1.5) = 0.1633$ y $\ddot{x}(1.5) = 0.6764$: RK4 difiere a lo más en dos diezmilésimas, y RK2 en casi dos centésimas.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

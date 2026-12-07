---
number: 2
title: "Método de Euler y Euler-Gauss"
description: "Métodos de Euler y Euler-Gauss para ecuaciones diferenciales ordinarias."
hasVideo: true
videoLink: "https://www.youtube.com/embed/WkRyrWijF1Y"
---
## Introducción

Los métodos numéricos que se presentan en este tema (y en los siguientes) se centran en la solución de ecuaciones diferenciales de primer orden ya que, en general, una EDO de orden $n$ se puede representar como un sistema de $n$ ecuaciones diferenciales de primer orden. Además, **la aproximación generará una función definida de forma tabular con espaciamiento constante $h$**.

La forma genérica de una ecuación diferencial de primer orden es:

$$
y'=f(x,y)
$$

donde $y'=\frac{\mathrm{d}y}{\mathrm{d}x}$. Cabe mencionar que una EDO de primer orden siempre se puede llevar a esta forma mediante manipulaciones algebraicas, es decir, despejando a $y'$.

## Método de Euler

- Uno de los métodos más sencillos para resolver EDO de primer orden, sujetas a condiciones iniciales, es el de Euler.

- Consiste en integrar la ecuación diferencial entre un punto $x_0$ y $x_1$ como se indica a continuación:

  $$
  \int_{x_0}^{x_1} y' \mathrm{d}x = \int_{x_0}^{x_1} f(x,y) \mathrm{d}x
  $$

  En el miembro izquierdo, la integral es inmediata.

  $$
  \left. y \right|_{x_0}^{x_1} = y_1-y_0 = \int_{x_0}^{x_1} f(x,y) \mathrm{d}x
  $$

En el miembro derecho se tiene que emplear integración numérica. Sin embargo, los métodos vistos anteriormente dependen de tener al menos dos puntos de una función (por ejemplo, trapecial necesita al menos 2 puntos). Por ello, se asume que $f(x,y)$ es constante en todo el intervalo de integración y toma el valor de $f(x_0,y_0)$.

$$
y_1-y_0 \approx \int_{x_0}^{x_1} f(x_0,y_0) \mathrm{d}x
$$

Al ser constante el argumento, sale de la integral.

$$
y_1-y_0 \approx f(x_0,y_0) \int_{x_0}^{x_1} \mathrm{d}x
$$

$$
y_1-y_0 \approx f(x_0,y_0) (x_1-x_0)= h f(x_0,y_0)
$$

Despejando a $y_1$ se obtiene:

$$
\left\{
\begin{aligned}
y_1 &= y_0 + h f(x_0,y_0) \\
x_1 &= x_0+h
\end{aligned}
\right. \tag{1}
$$

El resultado anterior se puede generalizar para cualquier pareja ordenada $(x_i,y_i)$.

$$
\boxed{
{\color{purple}
\left\{
\begin{aligned}
y_{i+1} &= y_i + h f(x_i,y_i) \\
x_{i+1} &= x_i+h
\end{aligned}
\right.
}
} \tag{2}
$$

La expresión (2) se conoce como **método de Euler**.

## Método de Euler-Gauss

- El método de Euler ofrece buenos resultados siempre y cuando $f(x,y)$ tenga variaciones pequeñas con el tamaño de paso $h$ seleccionado.

- Sin embargo, existen formas de mejorar la aproximación de la solución de la EDO, las cuales agregan modificaciones al método previo.

- Por ejemplo, una vez que se obtuvieron $x_1$ y $y_1$ con (1), se puede calcular $f(x_1,y_1)$ y con dos valores de $f(x,y)$ emplear integración trapecial en el miembro derecho, es decir,

  $$
  \int_{x_0}^{x_1} y' \mathrm{d}x = \int_{x_0}^{x_1} f(x,y) \mathrm{d}x \approx \frac{h}{2}\left[f(x_0,y_0) + f(x_1,y_1)\right]
  $$

Nuevamente, el miembro izquierdo tiene antiderivada directa, y se obtiene

$$
y_1-y_0 \approx \frac{h}{2}\left[f(x_0,y_0) + f(x_1,y_1)\right]
$$

$$
y_1 \approx y_0 + \frac{h}{2}\left[f(x_0,y_0) + f(x_1,{\color{red}{y_1}})\right]
$$

El valor de **$y_1$** se obtiene del método de **Euler**, con lo cual se llega a:

$$
\left\{
\begin{aligned}
{\color{red}{{y_{1}}_E}} &= y_0 + h f(x_0,y_0) \\
x_1 &= x_0+h \\
y_1 &= y_0 + \frac{h}{2}\left[f(x_0,y_0) + f(x_1,{\color{red}{{y_{1}}_E}})\right]
\end{aligned}
\right.
$$

El resultado previo se puede generalizar para cualquier pareja ordenada $(x_i,y_i)$.

$$
\boxed{
{\color{blue}
\left\{
\begin{aligned}
{\color{red}{{y_{i+1}}_E}} &= y_i + h f(x_i,y_i) \\
x_{i+1} &= x_i+h \\
y_{i+1} &= y_i + \frac{h}{2}\left[f(x_i,y_i) + f(x_{i+1},{\color{red}{{y_{i+1}}_E}})\right]
\end{aligned}
\right.
}
} \tag{3}
$$

La expresión (3) se conoce como **método de Euler-Gauss**.

## Ejercicios resueltos

### Ejercicio 1: método de Euler (opción múltiple)

> **Enunciado.** Resuelva la siguiente ecuación diferencial sujeta a las condiciones iniciales, empleando el método numérico de Euler en el intervalo $0 \le x \le 5h$ (considere $h = 0.1$). Determine el valor de $y_5$ para $x = 0.5$. Redondee a cuatro cifras decimales.
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} + \left(2 - \frac{1.4}{x + 1}\right)y = 0, \qquad y(0) = 4
> $$
>
> (a) 2.6109 &nbsp; (b) 2.4406 &nbsp; (c) 2.5103 &nbsp; (d) 2.5397

**Solución.** Se despeja la derivada, $y' = f(x, y) = -\left(2 - \dfrac{1.4}{x + 1}\right)y$, y se aplica

$$
\begin{cases}
y_{i+1} = y_i + h\,f(x_i, y_i) = y_i - 0.1\left(2 - \dfrac{1.4}{x_i + 1}\right)y_i, \\
x_{i+1} = x_i + 0.1.
\end{cases}
$$

Por ejemplo, $y_1 = 4 - 0.1\left(2 - \frac{1.4}{0 + 1}\right)(4) = 3.7600$.

| $i$ | $x_i$ | $y_i$ | $y_{i+1}$ |
| :---: | :---: | :---: | :---: |
| $0$ | $0.0$ | $4.0000$ | $3.7600$ |
| $1$ | $0.1$ | $3.7600$ | $3.4865$ |
| $2$ | $0.2$ | $3.4865$ | $3.1960$ |
| $3$ | $0.3$ | $3.1960$ | $2.9010$ |
| $4$ | $0.4$ | $2.9010$ | $2.6109$ |

**Resultado.** $y_5 = y(0.5) \approx 2.6109$: **respuesta (a)**. La solución exacta es $y = 4e^{-2x}(x + 1)^{1.4}$, con $y(0.5) = 2.5959$; el error de Euler ($0.015$) es del orden de $h$.

### Ejercicio 2: método de Euler-Gauss (opción múltiple)

> **Enunciado.** Resuelva la siguiente ecuación diferencial sujeta a las condiciones iniciales, empleando el método numérico de Euler-Gauss en el intervalo $0 \le x \le 5h$ (considere $h = 0.1$). Determine el valor de $y_5$ para $x = 0.5$. Redondee a cuatro cifras decimales.
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} + \left(-0.4\operatorname{sen}(x) + e^{-x}\right)y = 0, \qquad y(0) = 4
> $$
>
> (a) 2.6418 &nbsp; (b) 3.0200 &nbsp; (c) 2.8339 &nbsp; (d) 2.7515

**Solución.** $y' = f(x, y) = \left(0.4\operatorname{sen}(x) - e^{-x}\right)y$. El método de Euler-Gauss primero predice con Euler y después corrige con el promedio de las pendientes:

$$
\begin{cases}
{y_{i+1}}_E = y_i + 0.1\left(0.4\operatorname{sen}(x_i) - e^{-x_i}\right)y_i, \\
x_{i+1} = x_i + 0.1, \\
y_{i+1} = y_i + \dfrac{0.1}{2}\left[\left(0.4\operatorname{sen}(x_i) - e^{-x_i}\right)y_i + \left(0.4\operatorname{sen}(x_{i+1}) - e^{-x_{i+1}}\right){y_{i+1}}_E\right].
\end{cases}
$$

Por ejemplo, en la primera iteración ${y_1}_E = 4 + 0.1\left(0.4\operatorname{sen}(0) - e^{0}\right)(4) = 3.6000$ y

$$
y_1 = 4 + \frac{0.1}{2}\left[\left(0.4\operatorname{sen}(0) - e^{0}\right)(4) + \left(0.4\operatorname{sen}(0.1) - e^{-0.1}\right)(3.6)\right] = 3.6443.
$$

| $i$ | $x_i$ | $y_i$ | ${y_{i+1}}_E$ | $y_{i+1}$ |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.0$ | $4.0000$ | $3.6000$ | $3.6443$ |
| $1$ | $0.1$ | $3.6443$ | $3.3291$ | $3.3636$ |
| $2$ | $0.2$ | $3.3636$ | $3.1149$ | $3.1423$ |
| $3$ | $0.3$ | $3.1423$ | $2.9467$ | $2.9687$ |
| $4$ | $0.4$ | $2.9687$ | $2.8159$ | $2.8339$ |

**Resultado.** $y_5 = y(0.5) \approx 2.8339$: **respuesta (c)**. La solución exacta es $y(0.5) = 2.8343$: la corrección de Euler-Gauss reduce mucho el error respecto al método de Euler.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

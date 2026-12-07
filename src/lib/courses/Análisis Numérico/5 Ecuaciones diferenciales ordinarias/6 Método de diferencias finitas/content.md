---
number: 6
title: "Problema de valores en la frontera con diferencias finitas"
description: "Problemas de valores en la frontera para EDO de segundo orden con diferencias finitas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/fvjLp60wRfE"
---
## Introducción

Existen problemas en los cuales es necesario encontrar la solución de una ecuación diferencial ordinaria sujeta a condiciones de frontera, es decir, aproximar la solución de una ecuación diferencial en la cual se conocen ciertos valores de la función (y no condiciones iniciales).

Por ejemplo, considere una ecuación diferencial de segundo orden con las restricciones mostradas:

$$
\left\{ 
\begin{aligned}
y'' &= f(x,y,y'), \\
y(a) &= \alpha, \\
y(b) &= \beta 
\end{aligned}
\right.
$$

![Introducción](/course-images/analisis-numerico/tema-5/6/Segundo_orden.png)

El problema consiste en encontrar la función $y$ que satisfaga la ecuación diferencial y que pase por los puntos $(a,\alpha)$ y $(b,\beta)$.

## Valores en la frontera para una EDO de segundo orden lineal

### Problema de valores en la frontera para una EDO de segundo orden lineal

Considere una EDO de segundo orden lineal

$$
a_2(x)y'' + a_1(x)y'+a_0(x)y=g(x)
$$

sujeta a las condiciones de frontera:

$$
\begin{split}
y(a) &= \alpha, \\
y(b) &= \beta \\
a &< b
\end{split}
$$

El problema consiste en encontrar la función $y$ que satisfaga la EDO y las 2 condiciones de frontera.

## Diferencias finitas

Este método consiste en aproximar la solución de la EDO anterior en el intervalo $[a,b]$. Para ello se tienen que seguir los siguientes pasos:

- Divida el intervalo $[a,b]$ en $n$ subintervalos de ancho $h=\frac{b-a}{n}$, con $x_i=a+ih$. Es decir, defina un conjunto de parejas ordenadas $(x_i,y_i)$:

  $$
  \begin{split}
      y(x_0) &= y_0 = \alpha \\
      y(x_1) &= y_1 \\
      & \vdots \\
      y(x_n) &= y_n = \beta
      \end{split}
  $$

- Sustituya las derivadas de $y$ en la ecuación diferencial por fórmulas de derivación con el mismo orden de error y referidas al mismo punto pivote.

Utilizando un polinomio de grado 2.

$$
\begin{split}
y'_k &= \frac{1}{h}\left( y_1 - y_0 + \frac{2k-1}{2}(y_2-2y_1+y_0) \right) \\
y''_k &= \frac{1}{h^2}(y_2-2y_1+y_0)
\end{split}
$$

Si se escoge el valor de $k=1$ (se toma la derivada en el valor central $x_1$) se obtiene:

$$
\begin{split}
y'_1 &= \frac{1}{2h}\left( y_2 - y_0 \right) \\
y''_1 &= \frac{1}{h^2}(y_2-2y_1+y_0)
\end{split}
$$

Además, el resultado anterior se puede generalizar para cualquier punto $x_i$

$$
\begin{split}
y'_i &= \frac{1}{2h}\left( y_{i+1} - y_{i-1} \right) \\
y''_i &= \frac{1}{h^2}(y_{i+1}-2y_i+y_{i-1})
\end{split}
$$

Con estos resultados, la EDO se transforma en la siguiente expresión:

$$
\frac{1}{h^2}(y_{i+1}-2y_i+y_{i-1})a_2(x_i) + \frac{1}{2h}\left( y_{i+1} - y_{i-1} \right)a_1(x_i)+a_0(x_i)y_i=g(x_i)
$$

- Con la expresión obtenida para $i=1,\dots,n-1$ se plantea un sistema tridiagonal de $n-1$ ecuaciones lineales y se resuelve para obtener la solución.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

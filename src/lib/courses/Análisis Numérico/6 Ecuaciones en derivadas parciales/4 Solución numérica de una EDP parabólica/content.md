---
number: 4
title: "Solución numérica de una EDP parabólica (teoría)"
description: "Ecuaciones parabólicas y su solución numérica con diferencias progresivas y regresivas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/0BayMwT0aEk"
---
## EDP parabólicas

- A diferencia de la categoría elíptica, las ecuaciones parabólicas ($B^2-4AC = 0$) determinan cómo una incógnita varía tanto en el espacio como en el tiempo.

- Esto se manifiesta por la presencia de las derivadas espacial y temporal, como la ecuación de conducción de calor **$\frac{\partial T}{\partial t} = \alpha^2\frac{\partial^2 T}{\partial x^2}$**.

- Tales casos se conocen como problemas de propagación, puesto que la solución se *propaga*, o cambia, con el tiempo.

## Solución de una EDP parabólica

La ecuación diferencial parcial parabólica que se estudiará es la de calor o difusión

$$
\frac{\partial u(x,t)}{\partial t} = \alpha^2 \frac{\partial^2 u(x,t)}{\partial x^2}, \quad 0<x<\ell, \quad t>0,
$$

sujeta a las condiciones de frontera

$$
u(0,t) = u(\ell,t) = 0, \quad t>0,
$$

y a la condición inicial

$$
u(x,0) = f(x), \quad 0\leq x \leq \ell.
$$

El método de solución es similar al previo, puesto que el primer paso consiste en seleccionar un entero $n$, y en definir los tamaños de paso $h=\frac{\ell}{n}$ para $x$ y $k$ para $t$. Los puntos de red para este caso son $(x_i,t_j)$, donde $x_i=ih$ para $i=0,1,\dots,n$, y $t_j=jk$, para $j=0,1,\dots$  
Tomando una aproximación de primer grado para la derivada temporal y de segundo para la espacial, se obtienen las siguientes expresiones:

$$
\frac{\partial u(x,t)}{\partial t} \approx \frac{u(x_{i},t_{j+1})-u(x_{i},t_{j})}{k}.
$$

$$
\frac{\partial^2 u(x,t)}{\partial x^2} \approx \frac{u(x_{i-1},t_j)-2u(x_i,t_j)+u(x_{i+1},t_j)}{h^2}.
$$

![Solución de una EDP parabólica](/course-images/analisis-numerico/tema-6/4/Diagrama.png)

La ecuación diferencial parcial implica que en los puntos de red interiores:

$$
\frac{\partial u(x_i,t_j)}{\partial t} - \alpha^2 \frac{\partial^2 u(x_i,t_j)}{\partial x^2}=0.
$$

Y al emplear las aproximaciones se obtiene la siguiente expresión.

$$
\frac{u(x_{i},t_{j+1})-u(x_{i},t_{j})}{k} - \alpha^2 \frac{u(x_{i-1},t_j)-2u(x_i,t_j)+u(x_{i+1},t_j)}{h^2} = 0.
$$

Despejando $u(x_{i},t_{j+1})$ se obtiene:

$$
u(x_{i},t_{j+1}) = \left( 1 -  \frac{2 \alpha^2 k}{h^2} \right) u(x_{i},t_{j}) +  \frac{\alpha^2 k}{h^2}\left[ u(x_{i-1},t_j) + u(x_{i+1},t_j) \right].
$$

Esta expresión permite aproximar explícitamente los valores de $u(x_{i},t_{j+1})$ utilizando la información calculada anteriormente. Es decir, que con $u(x,0)=f(x)$ se calculan los valores de $u(x,t_1)$ y así sucesivamente. A esto se le conoce con el nombre de **método de diferencias progresivas**.

**Condición de estabilidad**

Si se define $\lambda = \frac{\alpha^2 k}{h^2}$, entonces el método será estable si y solo si:

$$
\lambda \leq \frac{1}{2}.
$$

Este es un método explícito, condicionalmente estable. Existen métodos incondicionalmente estables, como el de las diferencias regresivas, pero no son explícitos (se tiene que resolver un sistema de ecuaciones para cada valor de $t_j$).

![Solución de una EDP parabólica](/course-images/analisis-numerico/tema-6/4/Diagrama2.png)

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

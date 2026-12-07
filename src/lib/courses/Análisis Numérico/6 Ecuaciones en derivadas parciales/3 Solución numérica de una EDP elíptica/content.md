---
number: 3
title: "Solución numérica de una EDP elíptica (teoría)"
description: "Ecuaciones elípticas y su solución numérica con diferencias finitas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/usoyWn9TN6w"
---
## EDP elípticas

- Comúnmente, las ecuaciones elípticas ($B^2-4AC < 0$) se utilizan para caracterizar sistemas en estado estacionario.

- Como en la ecuación de Laplace **$\frac{\partial^2 T}{\partial x^2} + \frac{\partial^2 T}{\partial y^2} = 0$**, esto se indica por la ausencia de una derivada con respecto al tiempo.

- Así, estas ecuaciones se emplean para determinar la distribución en estado estacionario de una incógnita en dos dimensiones espaciales.

## Solución de una EDP elíptica

En esta sección se estudiará la ecuación diferencial elíptica de Poisson,

$$
\nabla^2u(x,y) = f(x,y),
$$

$$
\frac{\partial^2 u(x,y)}{\partial x^2} + \frac{\partial^2 u(x,y)}{\partial y^2} = f(x,y).
$$

en $R=\left\{ (x,y) \mid a<x<b,\ c<y<d \right\}$, con

$$
u(x,y) = g(x,y), \quad \text{para} \quad (x,y) \in S.
$$

donde $S$ denota la frontera de $R$ y la función $g(x,y)$ corresponde a las condiciones de frontera.

El método utilizado es una adaptación del método de diferencias finitas para problemas con valores en la frontera. El primer paso consiste en seleccionar los enteros $m$ y $n$, y en definir los tamaños de paso $h$ y $k$ mediante $h=\frac{b-a}{n}$ y $k=\frac{d-c}{m}$. La división del intervalo $[a,b]$ en $n$ partes iguales de ancho $h$, y del intervalo $[c,d]$ en $m$ partes iguales de ancho $k$, da como resultado una cuadrícula en el rectángulo $R$ al trazar líneas verticales y horizontales a través de los puntos con coordenadas $(x_i,y_j)$, donde

$$
\begin{split}
    x_i &= a + ih, \quad i=0,1,\dots,n,\\
    y_j &= c + jk, \quad j=0,1,\dots,m.
    \end{split}
$$

![Solución de una EDP elíptica](/course-images/analisis-numerico/tema-6/3/Diagrama.png)

Las líneas $x=x_i$ y $y=y_j$ son *líneas de cuadrícula*, y sus intersecciones son los *puntos de red* de la cuadrícula.

![Solución de una EDP elíptica](/course-images/analisis-numerico/tema-6/3/Diagrama2.png)

En cada punto de red del interior de la cuadrícula $(x_i,y_j)$ con $i=1,\dots,n-1$ y con $j=1,\dots,m-1$, se utilizan las fórmulas de derivación centradas obtenidas con polinomios de segundo grado.

$$
\frac{\partial^2 u(x,y)}{\partial x^2} \approx \frac{u(x_{i-1},y_j)-2u(x_i,y_j)+u(x_{i+1},y_j)}{h^2}.
$$

$$
\frac{\partial^2 u(x,y)}{\partial y^2} \approx \frac{u(x_i,y_{j-1})-2u(x_i,y_j)+u(x_i,y_{j+1})}{k^2}.
$$

El uso de estas fórmulas en la ecuación de Poisson permite expresarla en los puntos $(x_i, y_j)$ como:

$$
\begin{split}
    \frac{u(x_{i-1},y_j)-2u(x_i,y_j)+u(x_{i+1},y_j)}{h^2}
    &+ \frac{u(x_i,y_{j-1})-2u(x_i,y_j)+u(x_i,y_{j+1})}{k^2} \\
    &=
    f(x_i,y_j),
    \end{split}
$$

para toda $i=1,\dots,n-1$ y $j=1,\dots,m-1$, y las condiciones de frontera como

$$
\begin{matrix}
    u(x_0,y_j)=g(x_0,y_j) & \text{y} & u(x_n,y_j) =g(x_n,y_j), & \forall j=1,\dots,m-1, \\
    u(x_i,y_0)=g(x_i,y_0) & \text{y} & u(x_i,y_m) =g(x_i,y_m), & \forall i=1,\dots,n-1.
    \end{matrix}
$$

En la forma de la ecuación de diferencias, esto da como resultado el **método de las diferencias centrales**:

$$
\begin{split}
    &2\left[\left( \frac{h}{k} \right)^2+1\right]u(x_i,y_j) - \left[u(x_{i-1},y_j) + u(x_{i+1},y_j)\right] \\
    &-\left( \frac{h}{k} \right)^2 \left[u(x_{i},y_{j-1}) + u(x_{i},y_{j+1})\right] = -h^2f(x_i,y_j).
    \end{split}
$$

Al utilizar la información de la frontera, siempre que sea conveniente en el sistema dado por la ecuación en diferencias, es decir, en todos los puntos $(x_i,y_j)$ adyacentes al punto de red de la frontera, se tendrá un sistema de ecuaciones lineales de $(n-1)(m-1)\times(n-1)(m-1)$ cuyas incógnitas son las aproximaciones $u(x_i,y_j)$ en el interior de los puntos de red.

El sistema lineal que contiene estas incógnitas se expresa más eficientemente en cálculos matriciales si se marcan consecutivamente los puntos de red de izquierda a derecha y de arriba abajo.

![Solución de una EDP elíptica](/course-images/analisis-numerico/tema-6/3/Diagrama3.png)

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

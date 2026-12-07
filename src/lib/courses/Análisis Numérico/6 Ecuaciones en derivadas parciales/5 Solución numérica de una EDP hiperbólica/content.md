---
number: 5
title: "Solución numérica de una EDP hiperbólica (teoría)"
description: "Ecuaciones hiperbólicas y su solución numérica con diferencias finitas."
hasVideo: true
videoLink: "https://www.youtube.com/embed/TqQQCCUTQ9s"
---
## EDP hiperbólicas

- La clase final de EDP, la categoría hiperbólica ($B^2-4AC > 0$), también tiene que ver con problemas de propagación.

- Sin embargo, una importante diferencia manifestada por la ecuación de onda **$\frac{\partial^2 u}{\partial t^2} = \alpha^2\frac{\partial^2 u}{\partial x^2}$**, es que la incógnita se caracteriza por una segunda derivada con respecto al tiempo. En consecuencia, la solución oscila.

## Solución de una EDP hiperbólica

En esta sección estudiaremos la solución numérica para la ecuación de onda, que es un ejemplo de una ecuación diferencial parcial hiperbólica, la cual está dada por:

$$
\frac{\partial^2 u(x,t)}{\partial t^2} - \alpha^2 \frac{\partial^2 u(x,t)}{\partial x^2} = 0,
$$

sujeta a las condiciones de frontera

$$
u(0,t) = u(\ell,t) = 0, \quad t>0,
$$

y a las condiciones iniciales

$$
u(x,0) = f(x), \quad \text{y} \quad \frac{\partial u}{\partial t}(x,0)=g(x), \quad \text{para} \quad \quad 0\leq x \leq \ell,
$$

donde $\alpha$ es una constante.

Para establecer el método de diferencias finitas, se selecciona un entero $n > 0$ y el tamaño de paso de tiempo $k > 0$. Con $h=\frac{\ell}{n}$, los puntos de red $(x_i,t_j)$ son:

$$
x_i=ih, \quad \text{y} \quad t_j=jk,
$$

para cada $i=0,1,\dots,n$ y $j=0,1,\dots$  
El método de diferencias finitas se obtiene al aproximar las segundas derivadas parciales con polinomios de segundo grado centrados en el punto $(x_i,t_j)$.

$$
\frac{\partial^2 u(x,t)}{\partial x^2} \approx \frac{u(x_{i-1},t_j)-2u(x_i,t_j)+u(x_{i+1},t_j)}{h^2}.
$$

$$
\frac{\partial^2 u(x,t)}{\partial t^2} \approx \frac{u(x_i,t_{j-1})-2u(x_i,t_j)+u(x_i,t_{j+1})}{k^2}.
$$

![Solución de una EDP hiperbólica](/course-images/analisis-numerico/tema-6/5/Diagrama.png)

Sustituyendo en la ecuación en derivadas parciales se obtiene:

$$
\begin{split}
    &\frac{u(x_i,t_{j-1})-2u(x_i,t_j)+u(x_i,t_{j+1})}{k^2} \\
    &- \alpha^2 \frac{u(x_{i-1},t_j)-2u(x_i,t_j)+u(x_{i+1},t_j)}{h^2} = 0.
    \end{split}
$$

Al despejar $u(x_i,t_{j+1})$ se obtiene:

$$
\begin{split}
    u(x_i,t_{j+1})
    &=
    2 \left[ 1 - \frac{\alpha^2k^2}{h^2} \right] u(x_i,t_j)\\
    &+
    \frac{\alpha^2k^2}{h^2} \left[ u(x_{i-1},t_j) + u(x_{i+1},t_j) \right]
    -
    u(x_i,t_{j-1}).
    \end{split}
$$

El único problema es que cuando $j=0$ el último término no se conoce, es decir, que se necesitaría $u(x_i,t_{-1})$. Sin embargo, la primera iteración completa se puede determinar a partir de las condiciones iniciales, al aproximar la primera derivada parcial con respecto al tiempo.

$$
\left.\frac{\partial u}{\partial t}\right|_{(x_i,0)}
    \approx
    \frac{u(x_i,t_1) - u(x_i,t_0)}{k}.
$$

$$
g(x_i)
    \approx
    \frac{u(x_i,t_1) - f(x_i)}{k}.
$$

Al despejar a $u(x_i,t_1)$ se obtiene la expresión que permite realizar la primera iteración:

$$
\boxed{ u(x_i,t_1) = f(x_i) + kg(x_i) }.
$$

**Condición de estabilidad**

Si se define $\lambda = \frac{\alpha k}{h}$, entonces el método será estable si y solo si:

$$
\lambda \leq 1.
$$

### Primer paso de segundo orden

La aproximación anterior tiene un error de orden $O(k)$, mientras que el resto del método es de orden $O(h^2 + k^2)$. Si $f$ tiene segunda derivada, se puede usar el desarrollo de Taylor

$$
u(x_i,t_1) = u(x_i,0) + k\frac{\partial u}{\partial t}(x_i,0) + \frac{k^2}{2}\frac{\partial^2 u}{\partial t^2}(x_i,0) + O(k^3),
$$

junto con $\frac{\partial^2 u}{\partial t^2}(x,0) = \alpha^2 \frac{\partial^2 u}{\partial x^2}(x,0) = \alpha^2 f''(x)$. Al aproximar $f''(x_i)$ con diferencias centrales se obtiene [2, cap. 12]:

$$
\boxed{u(x_i,t_1) = (1-\lambda^2) f(x_i) + \frac{\lambda^2}{2}\left[f(x_{i+1}) + f(x_{i-1})\right] + k\,g(x_i)},
$$

con un error local de orden $O(k^3 + h^2k^2)$.

![Primer paso de segundo orden](/course-images/analisis-numerico/tema-6/5/Diagrama2.png)

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

---
number: 2
title: "Clasificación de EDP de segundo orden"
description: "Clasificación de las ecuaciones en derivadas parciales de segundo orden, con ejemplos."
hasVideo: true
videoLink: "https://www.youtube.com/embed/XajMs38rGOo"
---
## EDP de segundo orden

Las ecuaciones diferenciales en derivadas parciales (EDP) son expresiones en las que aparecen derivadas de una función de varias variables.

En particular, las de segundo orden forman una clase de ecuaciones diferenciales que son de gran utilidad debido a su amplia aplicación en ingeniería.

Para dos variables independientes, tales ecuaciones se pueden expresar de la forma general siguiente:

$$
{\color{red} A}\frac{\partial^2 u}{\partial x^2} + {\color{blue} B}\frac{\partial^2 u}{\partial x \partial y} + {\color{magenta} C}\frac{\partial^2 u}{\partial y^2} + {\color[RGB]{0,128,0} D} = 0.
$$

donde **$A$**, **$B$** y **$C$** son funciones de $x$ y $y$, y **$D$** es una función de $x$, $y$, $u$, $\partial u/ \partial x$ y $\partial u/ \partial y$.

## Clasificación de EDP de segundo orden

Dependiendo de los valores de los coeficientes de los términos de la segunda derivada (**$A$**, **$B$** y **$C$**), la ecuación se clasifica en una de tres categorías.

Esta clasificación es útil debido a que cada categoría se relaciona con problemas de ingeniería específicos y distintos, que demandan técnicas de solución especiales.

Deberá observarse que en los casos donde **$A$**, **$B$** y **$C$** dependen de $x$ y $y$, la ecuación puede encontrarse en una categoría diferente, dependiendo de la ubicación en el dominio donde la ecuación se satisface. Por sencillez, en este curso se limitará el análisis a las EDP que pertenecen exclusivamente a una de las categorías.

| $B^2-4AC$ |    Categoría    |                                         Ejemplo                                          |
|:---------:|:---------------:|:----------------------------------------------------------------------------------------:|
|   $<0$    |  **Elíptica**   |                                   Ecuación de Laplace                                    |
|           |                 |                               (estado estacionario con dos                               |
|           |                 |                                 dimensiones espaciales)                                  |
|           |                 |     **$\frac{\partial^2 T}{\partial x^2} + \frac{\partial^2 T}{\partial y^2} = 0$**      |
|   $=0$    | **Parabólica**  |                             Ecuación de conducción del calor                             |
|           |                 |                                (variable de tiempo y una                                 |
|           |                 |                                   dimensión espacial)                                    |
|           |                 |     **$\frac{\partial T}{\partial t} = \alpha^2\frac{\partial^2 T}{\partial x^2}$**      |
|   $>0$    | **Hiperbólica** |                                     Ecuación de onda                                     |
|           |                 |                                (variable de tiempo y una                                 |
|           |                 |                                   dimensión espacial)                                    |
|           |                 | **$\frac{\partial^2 u}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2 u}{\partial t^2}$** |

## Ejemplos de clasificación

### Ejemplo 1

$$
\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial x \partial y}  -6\frac{\partial^2 u}{\partial y^2} + 4\frac{\partial u}{\partial x} = 0
$$

**Solución:**

$A = 1$, $B=1$, $C=-6$.

$B^2-4AC = 1^2 - 4(1)(-6) = 1+24 = 25 > 0$.

Por lo tanto es una EDP **hiperbólica**.

### Ejemplo 2

$$
\frac{\partial^2 u}{\partial x^2} =  -\frac{\partial^2 u}{\partial y^2}
$$

**Solución:**

Reacomodando la EDP:

$$
\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0
$$

$A = 1$, $B=0$, $C=1$.

$B^2-4AC = 0^2 - 4(1)(1) = 0 - 4 = -4 < 0$.

Por lo tanto es una EDP **elíptica**.

### Ejemplo 3

$$
\frac{\partial^2 u}{\partial x^2}  + x\frac{\partial^2 u}{\partial y^2} = 0
$$

**Solución:**

$A = 1$, $B=0$, $C=x$.

$B^2-4AC = 0^2 - 4(1)(x) = 0 - 4x = -4x$.

Por lo tanto, dependiendo del valor de $x$, la EDP corresponde a un tipo distinto.

- Si $x < 0$, entonces $B^2-4AC > 0$ y la EDP es **hiperbólica**.

- Si $x = 0$, entonces $B^2-4AC = 0$ y la EDP es **parabólica**.

- Si $x > 0$, entonces $B^2-4AC < 0$ y la EDP es **elíptica**.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

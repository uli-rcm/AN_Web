---
number: 4
title: Teorema del punto fijo y métodos abiertos
description: Lorem ipsum dolor sit amet
---
## Punto fijo

### Definición de punto fijo

Un *punto fijo* de una función $g(x)$ es un número $\bar{x}$ para el cual $g(\bar{x}) = \bar{x}$.

![PF1](/course-images/analisis-numerico/tema-2/4/PF1.jpg)

![PF2](/course-images/analisis-numerico/tema-2/4/PF2.jpg)
### Ejemplo

La función $g(x)=x^2-2$, para $-2\leq x \leq 3$, tiene puntos fijos en $x=-1$ y en $x=2$, porque
$$
g(-1) = (-1)^2 -2 = -1 \text{ y } g(2) = (2)^2 -2 = 2.
$$

![PF3](/course-images/analisis-numerico/tema-2/4/PF3.jpg)

### Equivalencia entre punto fijo y raíz

Existe una relación entre los problemas de punto fijo y los de búsqueda de raíces, y estos son equivalentes en el siguiente sentido:

Dado un problema de buscar una raíz $f(\bar{x})=0$, se puede definir una función $g$ con un punto fijo en $\bar{x}$ de diversas formas; por ejemplo, como $g(x)=x+f(x)$ o como $g(x)=x+3f(x)$.

Por el contrario, si la función $g$ tiene un punto fijo $\bar{x}$, entonces la función definida por $f(x) = g(x) - x$ tiene un cero en $\bar{x}$.

## Teorema del punto fijo

Sea $g\in \mathcal{C}[a,b]$ tal que $g(x)\in[a,b]$ para toda $x$ en $[a,b]$. Además suponga que existe $g'$ en $(a,b)$ y una constante positiva $0<k<1$ tales que
$$
|g'(x)| \leq k, \text{ para toda } x\in(a,b). 
$$
Entonces, para cualquier número $x_0\in[a,b]$, la sucesión definida por
$$
x_{i+1} = g(x_i), \ n\geq 1, 
$$
converge al único punto fijo en $[a,b]$.

![PF4](/course-images/analisis-numerico/tema-2/4/PF4.jpg)

![PF5](/course-images/analisis-numerico/tema-2/4/PF5.jpg)

![PF6](/course-images/analisis-numerico/tema-2/4/PF6.jpg)

![PF7](/course-images/analisis-numerico/tema-2/4/PF7.jpg)

## Métodos abiertos

Los métodos abiertos se basan en expresiones que requieren únicamente de un sólo valor de inicio $x_0$ o que empiecen con un par de ellos, pero que no necesariamente encierren a la raíz.

Estos, algunas veces divergen o se alejan de la raíz verdadera a medida que se avanza en el cálculo. Sin embargo, cuando los métodos abiertos convergen, en general, lo hacen mucho más rápido que los métodos cerrados.

Si la fórmula de recurrencia satisface el teorema del punto fijo, su convergencia está asegurada.

## Referencias

- R. L. Burden and J. D. Faires, Análisis numérico. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, Numerical Methods for Engineers. 7a ed., McGraw-Hill, USA, 2015.
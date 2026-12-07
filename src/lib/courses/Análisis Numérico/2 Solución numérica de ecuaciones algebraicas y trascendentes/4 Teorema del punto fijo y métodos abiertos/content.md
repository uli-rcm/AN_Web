---
number: 4
title: "Teorema del punto fijo y métodos abiertos"
description: "Punto fijo de una función, teorema del punto fijo y fundamentos de los métodos abiertos."
hasVideo: true
videoLink: "https://www.youtube.com/embed/1nrSnwg-jec"
---
## Punto fijo

### Definición de punto fijo

> **Definición.** Un *punto fijo* de una función $g(x)$ es un número $\bar{x}$ para el cual $g(\bar{x}) = \bar{x}$. [2, cap. 2]

![Definición de punto fijo](/course-images/analisis-numerico/tema-2/4/PF1.jpg)

![Definición de punto fijo](/course-images/analisis-numerico/tema-2/4/PF2.jpg)

### Ejemplo

> **Ejemplo.** La función $g(x)=x^2-2$, para $-2\leq x \leq 3$, tiene puntos fijos en $x=-1$ y en $x=2$, porque
>
> $$
> g(-1) = (-1)^2 -2 = -1 \text{ y } g(2) = (2)^2 -2 = 2.
> $$

![Ejemplo](/course-images/analisis-numerico/tema-2/4/PF3.jpg)

### Equivalencia entre punto fijo y raíz

Existe una relación entre los problemas de punto fijo y los de búsqueda de raíces, y estos son equivalentes en el siguiente sentido:  
Dado un problema de buscar una raíz $f(\bar{x})=0$, se puede definir una función $g$ con un punto fijo en $\bar{x}$ de diversas formas; por ejemplo, como $g(x)=x+f(x)$ o como $g(x)=x+3f(x)$.  
Por el contrario, si la función $g$ tiene un punto fijo $\bar{x}$, entonces la función definida por $f(x) = g(x) - x$ tiene una raíz en $\bar{x}$.

## Teorema del punto fijo

> **Teorema.** Sea $g\in \mathcal{C}[a,b]$ tal que $g(x)\in[a,b]$ para toda $x$ en $[a,b]$. Además suponga que existe $g'$ en $(a,b)$ y una constante positiva $0<k<1$ tales que
>
> $$
> |g'(x)| \leq k, \text{ para toda } x\in(a,b).
> $$
>
> Entonces, para cualquier número $x_0\in[a,b]$, la sucesión definida por
>
> $$
> x_{i+1} = g(x_i), \quad i\geq 0,
> $$
>
> converge al único punto fijo en $[a,b]$. [2, cap. 2]

![Teorema del punto fijo](/course-images/analisis-numerico/tema-2/4/PF4.jpg)

![Teorema del punto fijo](/course-images/analisis-numerico/tema-2/4/PF5.jpg)

![Teorema del punto fijo](/course-images/analisis-numerico/tema-2/4/PF6.jpg)

![Teorema del punto fijo](/course-images/analisis-numerico/tema-2/4/PF7.jpg)

## Métodos abiertos

Los métodos abiertos se basan en expresiones que requieren un solo valor de inicio $x_0$, o un par de ellos, que no necesariamente encierran a la raíz.  
Estos algunas veces divergen o se alejan de la raíz verdadera a medida que se avanza en el cálculo. Sin embargo, cuando los métodos abiertos convergen, en general, lo hacen mucho más rápido que los métodos cerrados.  
Si la fórmula de recurrencia satisface las hipótesis del teorema del punto fijo, su convergencia está asegurada.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

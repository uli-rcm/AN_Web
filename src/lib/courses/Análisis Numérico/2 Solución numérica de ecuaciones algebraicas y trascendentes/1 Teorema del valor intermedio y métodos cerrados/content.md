---
number: 1
title: "Teorema del valor intermedio y su relación con los métodos cerrados de solución de ecuaciones"
description: "Teorema del valor intermedio, raíces de ecuaciones y su relación con los métodos cerrados."
hasVideo: true
videoLink: "https://www.youtube.com/embed/EOapGxgj2VQ"
---
## Teorema del valor intermedio

$\mathcal{C}(X)$ denota el conjunto de funciones que son continuas en $X$. Cuando $X$ es un intervalo de la recta real, se omiten los paréntesis en esta notación. Por ejemplo, el conjunto de todas las funciones continuas en el intervalo cerrado $[a,b]$ se denota $\mathcal{C}[a,b]$, asimismo, es posible tener funciones continuas en intervalos abiertos o semiabiertos como $\mathcal{C}(a,b)$ o $\mathcal{C}(a,b]$.

> **Teorema.** Si $f\in\mathcal{C}[a,b]$ y $k$ es cualquier número entre $f(a)$ y $f(b)$, entonces existe un número $c$ en $(a,b)$ tal que $f(c) = k$. [2, cap. 1]

![Teorema del valor intermedio](/course-images/analisis-numerico/tema-2/1/valorIntermedio.png)

![Teorema del valor intermedio](/course-images/analisis-numerico/tema-2/1/valorIntermedioraiz.png)

## Raíces de ecuaciones

### Definición

> **Raíz**
>
> Se dice que $\bar{x}$ es una raíz de $f(x)$ si se cumple que $f(\bar{x})=0$.

Una ecuación $f(x)=0$ puede poseer una o más raíces o carecer completamente de ellas; que tenga raíces equivale a que la gráfica de $f(x)$ corte o toque el eje $x$.

### Ejemplo

![Ejemplo](/course-images/analisis-numerico/tema-2/1/raices.png)

## Métodos cerrados

> **Métodos cerrados**
>
> Son procedimientos que explotan el hecho de que una función continua cambia de signo en la vecindad de una raíz de multiplicidad impar (teorema del valor intermedio) y se denominan *métodos cerrados* porque es necesario definir el intervalo en el que se desea realizar la búsqueda [2].

### Ejemplo

![Ejemplo](/course-images/analisis-numerico/tema-2/1/cerrados.png)

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

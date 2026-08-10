---
number: 1
title: Teorema del valor intermedio y su relación con los métodos cerrados de solución de ecuaciones
description: Lorem ipsum dolor sit amet
---
## Teorema del valor intermedio

$\mathcal{C}(X)$ denota el conjunto de funciones que son continuas en $X$. Cuando $X$ es un intervalo de la recta real, se omiten los paréntesis en esta notación. Por ejemplo, el conjunto de todas las funciones continuas en el intervalo cerrado $[a,b]$ se denota $\mathcal{C}[a,b]$, así mismo, también es posible tener funciones continuas en intervalos abiertos o semiabiertos como $\mathcal{C}(a,b)$ o $\mathcal{C}(a,b]$.

> Si $f\in\mathcal{C}[a,b]$ y $k$ es cualquier número entre $f(a)$ y $f(b)$, entonces existe un número $c$ en $(a,b)$ tal que $f(c) = k$.

![Valor intermedio raíz](/course-images/analisis-numerico/tema-2/1/valorIntermedioraiz.png)

![Valor intermedio](/course-images/analisis-numerico/tema-2/1/valorIntermedio.png)
## Raíces de ecuaciones

### Definición

Se dice que $\bar{x}$ es una raíz de $f(x)$ si se cumple que $f(\bar{x})=0$.

Una ecuación $f(x)$ puede poseer una o más raíces o carecer completamente de ellas, lo cual es equivalente a que la gráfica de $f(x)$ tenga intersección con el eje $x$.

![Valor intermedio](/course-images/analisis-numerico/tema-2/1/raices.png)
## Métodos Cerrados

Son procedimientos que explotan el hecho de que una función continua cambia de signo en la vecindad de una raíz (teorema del valor intermedio) y se denominan *métodos cerrados* porque es necesario definir el intervalo en el que se desea realizar la búsqueda [1].

![Valor intermedio](/course-images/analisis-numerico/tema-2/1/cerrados.png)
## Referencias

- R. L. Burden and J. D. Faires, *Análisis numérico*. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, *Numerical Methods for Engineers*. 7a ed., McGraw-Hill, USA, 2015.
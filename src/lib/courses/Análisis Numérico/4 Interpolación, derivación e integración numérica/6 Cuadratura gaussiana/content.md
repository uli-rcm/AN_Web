---
number: 6
title: "Cuadratura gaussiana"
description: "Cuadratura gaussiana para la integración numérica."
hasVideo: true
videoLink: "https://www.youtube.com/embed/2D5-R__3YtU"
---
## Motivación

- Las fórmulas vistas anteriormente se dedujeron integrando los polinomios interpolantes de Newton de grado $n$.

- Y serán exactas cuando aproximen cualquier polinomio de grado menor o igual a $n$.

- En todas las fórmulas se emplearon valores de la función en puntos equidistantes de $x$ (tamaño de paso constante $h$), pero esta restricción puede afectar considerablemente la exactitud de la aproximación.

La fórmula de integración trapecial aproxima la integral de la función, mediante el área bajo la recta que une los puntos extremos de su gráfica. Sin embargo, como se aprecia en la figura, esta no es la mejor recta para aproximar la integral.

![Motivación](/course-images/analisis-numerico/tema-4/6/trapecial.png)

A continuación se muestra una mejor forma de elegir una recta con la cual se mejora la aproximación de la integral definida.

![Motivación](/course-images/analisis-numerico/tema-4/6/cuadraturaTrapecial.png)

## Cuadratura gaussiana

### Descripción del método

La cuadratura gaussiana selecciona los puntos de la evaluación de manera óptima y no en una forma igualmente espaciada. Se escogen los nodos $x_1, x_2, \dots, x_n$ en el intervalo $[-1,1]$ y los coeficientes $\omega_1,\omega_2,\dots,\omega_n$ para reducir en lo posible el error esperado que se obtiene al efectuar la siguiente aproximación:

$$
\int_{-1}^{1} f(x) \mathrm{d}x \approx \sum_{i=1}^{n} \omega_i \ f(x_i)= \omega_1 \ f(x_1) + \omega_2 \ f(x_2) + \dots + \omega_n \ f(x_n) \tag{1}
$$

En esta aproximación, los coeficientes $\omega_1,\omega_2,\dots,\omega_n$ son arbitrarios, y los nodos $x_1, x_2, \dots, x_n$ están restringidos solo por la especificación de que se encuentren en $[-1,1]$, es decir, en el intervalo de integración.

Considerando que tanto los nodos $(x_i)$ como los coeficientes $(\omega_i)$ se pueden elegir arbitrariamente, se tienen $2n$ parámetros, lo que indica que con la cuadratura gaussiana se puede alcanzar la precisión de un polinomio de grado $2n-1$.

Entonces, si los parámetros se seleccionan correctamente, ese sería el tipo de polinomios más amplio en los cuales la fórmula generaría resultados exactos.

Por ejemplo, un polinomio de grado 3 tiene cuatro grados de libertad:

$$
p_3(x) = a_3x^3 + a_2x^2 + a_1x + a_0
$$

### Polinomios de Legendre

Por otra parte, el conjunto relacionado con el problema de determinar dichos parámetros es el de los polinomios de Legendre, el cual es $\left\{ P_0(x), P_1(x), \dots, P_n(x), \dots \right\}$ y cuenta con las siguientes propiedades:

- Para cada $n$, $P_n(x)$ es un polinomio de grado $n$.

- $\int_{-1}^{1} P_m(x) P_n(x) \,\mathrm{d}x = 0$ para $m \neq n$, con $m, n \geq 0$ (ortogonalidad respecto al producto escalar de $L^2$ en el intervalo $[-1, 1]$).

- Una fórmula explícita para generar $P_n(x)$ (los polinomios de Legendre) es:

  $$
  P_n(x)=\frac{1}{2^n}\sum_{k=0}^{n}
      \binom{n}{k}^2
      \left( x+1 \right)^{n-k} \left(x-1\right)^k
  $$

Los primeros cinco polinomios de Legendre son los siguientes (observe que $P_n(1)=1$):

- $P_0(x) = 1$

- $P_1(x) = x$

- $P_2(x) = \frac{1}{2}(3x^2-1)$

- $P_3(x) = \frac{1}{2}(5x^3-3x)$

- $P_4(x) = \frac{1}{8}(35x^4-30x^2+3)$

### Polinomios de Legendre y cuadratura gaussiana

Los nodos $x_1, \dots, x_n$ son las **raíces del polinomio $P_n(x)$**, y los pesos $\omega_1, \dots, \omega_n$ se obtienen con la expresión:

$$
\omega_i = \frac{2}{(1-x_i^2)[P'_n(x_i)]^2}
$$

donde $P'_n(x_i)$ es la derivada de $P_n(x)$ con respecto a $x$ evaluada en $x_i$.

De esta manera se puede obtener la fórmula para cualquier valor de $n$.

Usted puede consultar en libros o internet tablas en las que se incluyen los nodos $x_i$ y los pesos. Por ejemplo, si busca cuadratura gaussiana en Wikipedia, aparece la siguiente tabla [4]:

![Polinomios de Legendre y cuadratura gaussiana](/course-images/analisis-numerico/tema-4/6/tablaPesos.png)

La integral mostrada se realiza en el intervalo $[-1,1]$. Sin embargo, si se realiza el siguiente cambio de variables en (1):

$$
x=\frac{2t-a-b}{b-a} \Leftrightarrow t=\frac{1}{2}[(b-a)x+a+b]
$$

Finalmente, se obtiene la fórmula para aproximar la integral en el intervalo $[a,b]$.

$$
\boxed{\int_{a}^{b} f(t) \,\mathrm{d}t \approx \frac{b-a}{2} \sum_{i=1}^{n} \omega_i \ f\left(\frac{b-a}{2}x_i+\frac{a+b}{2}\right)}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  Wikipedia, “Cuadratura de Gauss”, <https://es.wikipedia.org/wiki/Cuadratura_de_Gauss> (consultado el 23 de noviembre de 2026).

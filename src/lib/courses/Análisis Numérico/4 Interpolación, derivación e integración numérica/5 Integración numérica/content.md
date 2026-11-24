---
number: 5
title: "Integración numérica"
description: "Integración numérica: regla trapecial y fórmulas de Simpson 1/3 y 3/8."
---
## Motivación

### Definición de un matemático

De pasada, puede ser curioso señalar que Liouville inspiró a William Thomson, Lord Kelvin, el famoso físico escocés, una de las más satisfactorias definiciones de un matemático que jamás se han dado. “¿Saben ustedes lo que es un matemático?”, preguntó una vez Kelvin a la clase. Avanzó hasta la pizarra y escribió:

$$
\int_{-\infty}^{\infty}e^{-x^2}\mathrm{d}x = \sqrt{\pi}.
$$

Poniendo el dedo sobre lo que había escrito, se volvió hacia la clase y dijo: “Un matemático es aquel para el que esto resulta tan obvio, como que dos y dos suman cuatro lo es para ustedes. Liouville era un matemático.”

¿Puede usted someterse a la prueba y decir cómo ve que la anterior fórmula es cierta?

<u>Extracto del libro “El discreto encanto de las matemáticas” de Mariano Mataix</u> [4].

### Funciones sin antiderivada elemental

A diferencia de la derivación, existe una gran cantidad de integrales que no se pueden resolver analíticamente. Por ejemplo:

$$
\int_0^1 e^{-x^2}\mathrm{d}x.
$$

$$
\int_0^\pi \operatorname{sen}(x^2)\mathrm{d}x.
$$

Sin embargo, se pueden obtener aproximaciones numéricas para los valores de dichas integrales definidas.

### Objetivo de la integración numérica

El objetivo de la integración numérica es obtener aproximaciones de integrales definidas de una función tabulada.

Se parte de que la función está tabulada con espaciamientos constantes, según la tabla:

|       $x$        | $y=f(x)$ |
|:----------------:|:--------:|
|      $x_0$       |  $y_0$   |
| $x_1 = x_0 + h$  |  $y_1$   |
| $x_2 = x_0 + 2h$ |  $y_2$   |
|     $\vdots$     | $\vdots$ |
| $x_n = x_0 + nh$ |  $y_n$   |

## Deducción de los esquemas de integración

Se acepta que la función se puede aproximar por un polinomio de grado $j$, dado por:

$$
f(x) \approx p_j(x) = y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\binom{k}{3}
\Delta^3 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0
$$

(Aproximación con interpolación de Newton.)

Integrando con respecto a $x$, en el intervalo $[x_0,x_j]$.

$$
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = \int_{x_0}^{x_j} \left[ y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\mathrm{d}x
$$

La integral anterior se realiza con respecto a $x$. Sin embargo, el argumento depende explícitamente de $k$. Por ello se emplea la expresión de $k$ para cambiar el diferencial.

$$
k= \frac{x-x_0}{h}, \quad x=hk+x_0 \quad \Rightarrow \mathrm{d}x=h\mathrm{d}k
$$

Además, por el cambio de variable, se modifican los límites de la integral.

$$
\begin{split}
x &=x_0 \quad \Rightarrow k=0 \\
x &=x_j \quad \Rightarrow k=j
\end{split}
$$

Sustituyendo el diferencial y los nuevos límites, la integral se convierte en:

$$
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = h\int_{0}^{j} \left[ y_0 +
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\mathrm{d}k
$$

Para calcular las combinaciones, se emplea la expresión vista anteriormente:

$$
\binom{k}{i}
=
\frac{k(k-1)(k-2)(k-3)\cdots(k-i+1)}{i!}
$$

$$
\binom{k}{1}
=
k
$$

$$
\binom{k}{2}
=
\frac{k(k-1)}{2!}
=
\frac{k^2-k}{2}
$$

$$
\binom{k}{3}
=
\frac{k(k-1)(k-2)}{3!}
=
\frac{k^3-3k^2+2k}{6}
$$

Con ello, se obtiene:

$$
\begin{gathered}
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = h\int_{0}^{j} \left[ y_0 +
k
\Delta y_0
+
\frac{k^2-k}{2}
\Delta^2 y_0 
+
\frac{k^3-3k^2+2k}{6}\Delta^3 y_0 
\right. \\
\left.
+
\dots
+
\binom{k}{j}
\Delta^j y_0 
\right]
\mathrm{d}k
\end{gathered}
$$

Realizando la integración y evaluando de $0$ a $j$ se obtiene:

$$
\begin{gathered}
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = h \left[ jy_0 +
\frac{j^2}{2}
\Delta y_0
+
\left( \frac{j^3}{6} - \frac{j^2}{4} \right)
\Delta^2 y_0 
+
\left( \frac{j^4}{24} - \frac{j^3}{6} + \frac{j^2}{6} \right)
\Delta^3 y_0 
\right. \\
\left.
+
\dots
+
\int_{0}^{j}
\binom{k}{j}
\Delta^j y_0 \mathrm{d}k
\right]
\end{gathered}
$$

Las diferencias de orden $m$ de $y_0$ ($\Delta^m y_0$) se pueden calcular empleando los coeficientes del binomio de Newton o el triángulo de Pascal:

|        |     |     |     |     |     |     |     |     |     |
|-------:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $m=0$: |     |     |     |     |  1  |     |     |     |     |
| $m=1$: |     |     |     |  1  |     |  1  |     |     |     |
| $m=2$: |     |     |  1  |     |  2  |     |  1  |     |     |
| $m=3$: |     |  1  |     |  3  |     |  3  |     |  1  |     |
| $m=4$: |  1  |     |  4  |     |  6  |     |  4  |     |  1  |
|        |     |     |     |     |     |     |     |     |     |

Con lo anterior y, alternando signos se obtiene que,

$$
\begin{split}
\Delta y_0 &= y_1 - y_0 \\
\Delta^2 y_0 &= y_2 - 2y_1 + y_0 \\
\Delta^3 y_0 &= y_3 - 3y_2 + 3y_1 - y_0
\end{split}
$$

## Integración trapecial (polinomio de grado 1)

### Polinomios de grado 1, $(j=1)$, $\Delta^2 y_0 = 0$

Si se tienen únicamente dos puntos:

$$
\int_{x_0}^{x_1} p_1(x) \mathrm{d}x = 
h \left[ jy_0 +
\frac{j^2}{2}
\Delta y_0 
\right]
=
h \left[ y_0 +
\frac{1}{2}
\Delta y_0 
\right]
$$

Al sustituir la primera diferencia de $y_0$, se obtiene:

$$
\int_{x_0}^{x_1} p_1(x) \mathrm{d}x = 
h \left[ y_0 +
\frac{1}{2}
(y_1-y_0)
\right]
=
\frac{h}{2} \left[ 2y_0 +
(y_1-y_0)
\right]
$$

Con lo que se obtiene:

$$
\boxed{
\int_{x_0}^{x_1} f(x) \mathrm{d}x \approx 
\frac{h}{2} \left[ y_0 + y_1
\right]
} \tag{1}
$$

La expresión anterior se conoce como **fórmula de integración trapecial**.

Gráficamente, la expresión anterior es equivalente a calcular el área de un trapecio:

![Polinomios de grado 1, ,](/course-images/analisis-numerico/tema-4/5/Trapecio1.png)

Si se tuvieran $n+1$ puntos, se podría utilizar la fórmula (1) entre cada dos puntos y sumar el resultado para obtener la integral en el intervalo $[x_0,x_n]$.

$$
\begin{split}
    \int_{x_1}^{x_2} p_1(x) \mathrm{d}x &= 
    \frac{h}{2} \left[ y_1 + y_2
    \right] \\
    & \vdots \\ 
    \int_{x_{n-1}}^{x_n} p_1(x) \mathrm{d}x &= 
    \frac{h}{2} \left[ y_{n-1} + y_n
    \right]
\end{split}
$$

Recuerde que la integral de una función se puede obtener sumando integrales parciales:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x =
\int_{x_0}^{x_1} f(x) \mathrm{d}x
+ 
\int_{x_1}^{x_2} f(x) \mathrm{d}x
+  
\dots
+ 
\int_{x_{n-1}}^{x_n} f(x) \mathrm{d}x
$$

Con lo que se obtiene:

$$
\int_{x_0}^{x_n} p_1(x) \mathrm{d}x =
\frac{h}{2} \left[ y_0 + y_1
\right]
+ 
\frac{h}{2} \left[ y_1 + y_2
\right]
+  
\dots
+ 
\frac{h}{2} \left[ y_{n-1} + y_n
\right]
$$

Simplificando:

$$
\int_{x_0}^{x_n} p_1(x) \mathrm{d}x =
\frac{h}{2} \left[ \textcolor{red}{y_0 + y_1}
+ 
\textcolor[RGB]{0,128,0}{y_1 + y_2}
+  
\dots
+
\textcolor{orange}{y_{n-2} + y_{n-1}}
+ 
\textcolor{magenta}{y_{n-1} + y_n}
\right]
$$

Finalmente:

$$
\boxed{
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx
\frac{h}{2} \left[ y_0 + y_n + 2\sum_{i=1}^{n-1} y_i \right]
}
$$

La expresión anterior se conoce como **fórmula de integración trapecial compuesta**.

Gráficamente, la expresión anterior es equivalente a calcular la suma de las áreas de $n$ trapecios:

![Polinomios de grado 1, ,](/course-images/analisis-numerico/tema-4/5/Trapecio2.png)

## Fórmula de Simpson 1/3 (polinomio de grado 2)

### Polinomios de grado 2, $(j=2)$, $\Delta^3 y_0 = 0$

Si se tienen tres puntos:

$$
\int_{x_0}^{x_2} p_2(x) \mathrm{d}x = 
h \left[ jy_0 +
\frac{j^2}{2}
\Delta y_0
+
\left( \frac{j^3}{6} - \frac{j^2}{4} \right)
\Delta^2 y_0 
\right]
$$

Al sustituir $j=2$ y las diferencias de $y_0$, se obtiene:

$$
\int_{x_0}^{x_2} p_2(x) \mathrm{d}x = 
h \left[ 2y_0 +
2
(y_1-y_0)
+ \left( \frac{4}{3} - 1 \right)
(y_2-2y_1+y_0)
\right]
$$

$$
\int_{x_0}^{x_2} p_2(x) \mathrm{d}x = 
h \left[ 2y_0 +
2
(y_1-y_0)
+ \frac{1}{3}
(y_2-2y_1+y_0)
\right]
$$

$$
\int_{x_0}^{x_2} p_2(x) \mathrm{d}x = 
\frac{h}{3} \left[ 6y_0 +
6(y_1-y_0)
+
(y_2-2y_1+y_0)
\right]
$$

Con lo que se obtiene:

$$
\boxed{
    \int_{x_0}^{x_2} f(x) \mathrm{d}x \approx 
    \frac{h}{3} \left[ y_0 + 4y_1 + y_2
    \right]
} \tag{2}
$$

La expresión anterior se conoce como **fórmula de Simpson 1/3**.

Si se tuvieran $n+1$ puntos, se podría utilizar la fórmula (2) entre cada tres puntos y sumar el resultado para obtener la integral en el intervalo $[x_0,x_n]$.

$$
\begin{split}
\int_{x_2}^{x_4} p_2(x) \mathrm{d}x &= 
\frac{h}{3} \left[ y_2 + 4y_3 + y_4
\right] \\
& \vdots \\ 
\int_{x_{n-2}}^{x_n} p_2(x) \mathrm{d}x &= 
\frac{h}{3} \left[ y_{n-2} + 4y_{n-1} + y_n
\right]
\end{split}
$$

Recuerde que la integral de una función se puede obtener sumando integrales parciales:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x =
\int_{x_0}^{x_2} f(x) \mathrm{d}x
+ 
\int_{x_2}^{x_4} f(x) \mathrm{d}x
+  
\dots
+ 
\int_{x_{n-2}}^{x_n} f(x) \mathrm{d}x
$$

Con lo que se obtiene:

$$
\begin{gathered}
\int_{x_0}^{x_n} p_2(x) \mathrm{d}x =
\frac{h}{3} \left[\textcolor{red}{y_0 + 4y_1 + y_2}
+ \textcolor{blue}{y_2 + 4y_3 + y_4}
+  
\dots
+ 
\right. \\
\left.
\textcolor{orange}{y_{n-4} + 4y_{n-3} + y_{n-2}}
+ 
\textcolor{magenta}{y_{n-2} + 4y_{n-1} + y_n}
\right]
\end{gathered}
$$

Finalmente, al simplificar:

$$
\boxed{
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx
\frac{h}{3} \left[ y_0 + y_n + 4\sum\nolimits_{i=1,3,\dots}^{n-1} y_i + 2\sum\nolimits_{i=2,4,\dots}^{n-2} y_i \right], \quad \text{con } n \text{ par}
}
$$

La expresión anterior se conoce como **fórmula de Simpson 1/3 compuesta** y se requiere que $n$ sea par.

## Fórmula de Simpson 3/8 (polinomio de grado 3)

### Polinomios de grado 3, $(j=3)$, $\Delta^4 y_0 = 0$

Si se tienen cuatro puntos:

$$
\int_{x_0}^{x_3} p_3(x) \mathrm{d}x = 
h \left[ jy_0 +
\frac{j^2}{2}
\Delta y_0
+
\left( \frac{j^3}{6} - \frac{j^2}{4} \right)
\Delta^2 y_0 
+
\left( \frac{j^4}{24} - \frac{j^3}{6} + \frac{j^2}{6} \right)
\Delta^3 y_0 
\right]
$$

Al sustituir $j=3$ y las diferencias de $y_0$, se obtiene:

$$
\int_{x_0}^{x_3} p_3(x) \mathrm{d}x = 
h \left[ 3y_0 +
\frac{9}{2}
(y_1-y_0)
+ \left( \frac{27}{6} - \frac{9}{4} \right)
(y_2-2y_1+y_0)
\right.
$$

$$
\left.
+ \left( \frac{81}{24} - \frac{27}{6} + \frac{9}{6} \right)
(y_3 - 3y_2 + 3y_1 - y_0)
\right]
$$

$$
\int_{x_0}^{x_3} p_3(x) \mathrm{d}x = 
h \left[ 
3y_0 +
\frac{9}{2}
(y_1-y_0)
+ \frac{9}{4}
(y_2-2y_1+y_0)
\right.
$$

$$
\left.
+ \frac{3}{8}
(y_3 - 3y_2 + 3y_1 - y_0)
\right]
$$

Al factorizar 3/8 de la expresión anterior:

$$
\begin{gathered}
\int_{x_0}^{x_3} p_3(x) \mathrm{d}x = 
\frac{3h}{8} \left[ 
8y_0 +
12
(y_1-y_0)
+ 6
(y_2-2y_1+y_0)
\right. \\
\left.
+
(y_3 - 3y_2 + 3y_1 - y_0)
\right]
\end{gathered}
$$

Con lo que se obtiene:

$$
\boxed{
\int_{x_0}^{x_3} f(x) \mathrm{d}x \approx 
\frac{3h}{8} \left[ y_0 + 3y_1 + 3y_2 + y_3
\right]
} \tag{3}
$$

La expresión anterior se conoce como **fórmula de Simpson 3/8**.

Si se tuvieran $n+1$ puntos, se podría utilizar la fórmula (3) entre cada cuatro puntos y sumar el resultado para obtener la integral en el intervalo $[x_0,x_n]$.

$$
\begin{split}
\int_{x_3}^{x_6} p_3(x) \mathrm{d}x &= 
\frac{3h}{8} \left[ y_3 + 3y_4 + 3y_5 + y_6
\right] \\
& \vdots \\ 
\int_{x_{n-3}}^{x_n} p_3(x) \mathrm{d}x &= 
\frac{3h}{8} \left[ y_{n-3} + 3y_{n-2} + 3y_{n-1} + y_n
\right]
\end{split}
$$

Recuerde que la integral de una función se puede obtener sumando integrales parciales:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x =
\int_{x_0}^{x_3} f(x) \mathrm{d}x
+ 
\int_{x_3}^{x_6} f(x) \mathrm{d}x
+  
\dots
+ 
\int_{x_{n-3}}^{x_n} f(x) \mathrm{d}x
$$

Con lo que se obtiene:

$$
\begin{gathered}
\int_{x_0}^{x_n} p_3(x) \mathrm{d}x =
\frac{3h}{8} \left[\textcolor{red}{y_0 + 3y_1 + 3y_2 + y_3}
+ \textcolor{blue}{y_3 + 3y_4 + 3y_5 + y_6}
+  
\dots
+ 
\right. \\
\left.
\textcolor{orange}{y_{n-6} + 3y_{n-5} + 3y_{n-4} + y_{n-3}}
+ 
\textcolor{magenta}{y_{n-3} + 3y_{n-2} + 3y_{n-1} + y_n}
\right]
\end{gathered}
$$

Finalmente, al simplificar:

$$
\boxed{
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx
\frac{3h}{8} \left[ y_0 + y_n + 2\sum\nolimits_{i=3,6,\dots}^{n-3} y_i + 3\sum\nolimits_{\text{resto}} y_i \right], \quad \text{con } n \text{ múltiplo de 3}
}
$$

La expresión anterior se conoce como **fórmula de Simpson 3/8 compuesta** y se requiere que $n$ sea múltiplo de 3.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  M. Mataix Lorda, *El discreto encanto de las matemáticas*. Marcombo, Barcelona, 1988.

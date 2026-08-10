---
number: 5
title: Integración numérica
description: Lorem ipsum dolor sit amet
---
## Motivación

### Funciones sin antiderivada analítica
A diferencia de la derivación, existe una gran cantidad de integrales que no se pueden resolver analíticamente mediante funciones elementales. Por ejemplo:

$$
\int_0^1 e^{-x^2}\mathrm{d}x, \quad \int_0^\pi \sin(x^2)\mathrm{d}x
$$

Sin embargo, es posible obtener aproximaciones numéricas sumamente precisas para los valores de dichas integrales definidas.

### Objetivo de la Integración Numérica
El objetivo de la integración numérica es aproximar el valor de la integral definida de una función de la cual solo se conocen sus puntos en forma tabulada. Se parte de que la función cuenta con un espaciamiento constante $h$:

| $x$ | $y=f(x)$ |
| :---: | :---: |
| $x_0$ | $y_0$ |
| $x_1 = x_0 + h$ | $y_1$ |
| $x_2 = x_0 + 2h$ | $y_2$ |
| $\vdots$ | $\vdots$ |
| $x_n = x_0 + nh$ | $y_n$ |

---

## Deducción de los esquemas de integración

Se asume que la función se puede aproximar por un polinomio de grado $j$ mediante la interpolación de Newton con diferencias hacia adelante:

$$
f(x) \approx p_j(x) = y_0 +
\begin{pmatrix} k \\ 1 \end{pmatrix} \Delta y_0 +
\begin{pmatrix} k \\ 2 \end{pmatrix} \Delta^2 y_0 +
\dots +
\begin{pmatrix} k \\ j \end{pmatrix} \Delta^j y_0
$$

Integrando con respecto a $x$ en el intervalo $[x_0, x_j]$:

$$
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = \int_{x_0}^{x_j} \left[ y_0 + \sum_{i=1}^{j} \begin{pmatrix} k \\ i \end{pmatrix} \Delta^i y_0 \right] \mathrm{d}x
$$

Dado que el polinomio depende explícitamente de $k$, se realiza un cambio de variable utilizando la relación lineal de los nodos equiespaciados:

$$
k = \frac{x-x_0}{h} \implies x = hk + x_0 \implies \mathrm{d}x = h\mathrm{d}k
$$

Modificando los límites de integración bajo este cambio de variable:
* Si $x = x_0 \implies k = 0$
* Si $x = x_j \implies k = j$

Sustituyendo el diferencial y los nuevos límites, la integral se transforma en:

$$
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = h\int_{0}^{j} \left[ y_0 + k\Delta y_0 + \frac{k^2-k}{2}\Delta^2 y_0 + \frac{k^3-3k^2+2k}{6}\Delta^3 y_0 + \dots \right] \mathrm{d}k
$$

Realizando la integración término a término y evaluando de $0$ a $j$, se obtiene la expresión general base:

$$
\int_{x_0}^{x_j} p_j(x) \mathrm{d}x = h \left[ jy_0 + \frac{j^2}{2}\Delta y_0 + \left( \frac{j^3}{6} - \frac{j^2}{4} \right)\Delta^2 y_0 + \left( \frac{j^4}{24} - \frac{j^3}{6} + \frac{j^2}{6} \right)\Delta^3 y_0 + \dots + \int_{0}^{j} \begin{pmatrix} k \\ j \end{pmatrix} \Delta^j y_0 \mathrm{d}k \right]
$$

Las diferencias hacia adelante se obtienen alternando los signos de los coeficientes binomiales (Triángulo de Pascal):

$$
\begin{split}
\Delta y_0 &= y_1 - y_0 \\
\Delta^2 y_0 &= y_2 - 2y_1 + y_0 \\
\Delta^3 y_0 &= y_3 - 3y_2 + 3y_1 - y_0
\end{split}
$$

---

## Integración Trapecial (Polinomio de grado 1)

### Fórmula Trapecial Simple
Si se tienen únicamente dos puntos ($j=1$), los términos de diferencias de orden superior se anulan ($\Delta^2 y_0 = 0$). Evaluando la expresión general:

$$
\int_{x_0}^{x_1} p_1(x) \mathrm{d}x = h \left[ y_0 + \frac{1}{2}\Delta y_0 \right] = h \left[ y_0 + \frac{1}{2}(y_1 - y_0) \right]
$$

$$
\int_{x_0}^{x_1} f(x) \mathrm{d}x \approx \frac{h}{2} [y_0 + y_1]
$$

Gráficamente, esta expresión equivale a aproximar el área bajo la curva mediante el área de un trapecio recto.



### Fórmula Trapecial Compuesta
Cuando se dispone de $n+1$ puntos, se puede aplicar la regla del trapecio en cada par de intervalos adyacentes y sumar las áreas parciales para cubrir el intervalo total $[x_0, x_n]$:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x = \int_{x_0}^{x_1} f(x) \mathrm{d}x + \int_{x_1}^{x_2} f(x) \mathrm{d}x + \dots + \int_{x_{n-1}}^{x_n} f(x) \mathrm{d}x
$$

Sustituyendo la fórmula simple en cada término y agrupando los nodos intermedios:

$$
\int_{x_0}^{x_n} p_1(x) \mathrm{d}x = \frac{h}{2} [y_0 + y_1] + \frac{h}{2} [y_1 + y_2] + \dots + \frac{h}{2} [y_{n-1} + y_n]
$$

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx \frac{h}{2} \left[ y_0 + y_n + 2\sum_{i=1}^{n-1} y_i \right]
$$



---

## Regla de Simpson 1/3 (Polinomio de grado 2)

### Regla de Simpson 1/3 Simple
Si se tienen tres puntos tabulados ($j=2$) y se trunca la aproximación en la segunda diferencia ($\Delta^3 y_0 = 0$), se sustituye $j=2$ en la ecuación general:

$$
\int_{x_0}^{x_2} p_2(x) \mathrm{d}x = h \left[ 2y_0 + 2(y_1-y_0) + \frac{1}{3}(y_2-2y_1+y_0) \right]
$$

Multiplicando y simplificando la fracción:

$$
\int_{x_0}^{x_2} f(x) \mathrm{d}x \approx \frac{h}{3} [y_0 + 4y_1 + y_2]
$$

Esta fórmula aproxima la geometría de la función original por medio de una parábola que pasa por los tres puntos.

### Regla de Simpson 1/3 Compuesta
Para extender el método a lo largo de un intervalo grande subdividido, se aplica la regla simple de manera consecutiva cada tres puntos (es decir, tomando bloques de dos intervalos). Al realizar la suma algebraica de las aproximaciones:

$$
\int_{x_0}^{x_n} p_2(x) \mathrm{d}x = \frac{h}{3} [y_0 + 4y_1 + y_2] + \frac{h}{3} [y_2 + 4y_3 + y_4] + \dots + \frac{h}{3} [y_{n-2} + 4y_{n-1} + y_n]
$$

Simplificando los coeficientes repetidos se obtiene:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx \frac{h}{3} \left[ y_0 + y_n + 4\sum_{i \in \text{impares}} y_i + 2\sum_{i \in \text{pares}} y_i \right]
$$

> **Restricción:** Para poder emplear la fórmula de Simpson 1/3 compuesta es obligatorio que el número total de intervalos $n$ sea **par** (lo que equivale a tener un número impar de puntos tabulados).

---

## Regla de Simpson 3/8 (Polinomio de grado 3)

### Regla de Simpson 3/8 Simple
Si se disponen de cuatro puntos equiespaciados ($j=3$), se modela el segmento con un polinomio cúbico. Sustituyendo $j=3$ y las expansiones de las diferencias finitas hasta la tercera etapa:

$$
\int_{x_0}^{x_3} p_3(x) \mathrm{d}x = h \left[ 3y_0 + \frac{9}{2}(y_1-y_0) + \frac{9}{4}(y_2-2y_1+y_0) + \frac{3}{8}(y_3 - 3y_2 + 3y_1 - y_0) \right]
$$

Factorizando el término escalar $\frac{3h}{8}$:

$$
\int_{x_0}^{x_3} f(x) \mathrm{d}x \approx \frac{3h}{8} [y_0 + 3y_1 + 3y_2 + y_3]
$$

### Regla de Simpson 3/8 Compuesta
Si el dominio cuenta con múltiples subdivisiones y se acoplan bloques sucesivos de cuatro puntos (grupos de 3 intervalos), se suman los términos algebraicos parciales:

$$
\int_{x_0}^{x_n} p_3(x) \mathrm{d}x = \frac{3h}{8} [y_0 + 3y_1 + 3y_2 + y_3] + \frac{3h}{8} [y_3 + 3y_4 + 3y_5 + y_6] + \dots
$$

Agrupando los coeficientes de las fronteras internas compartidas:

$$
\int_{x_0}^{x_n} f(x) \mathrm{d}x \approx \frac{3h}{8} \left[ y_0 + y_n + 2\sum_{i \in \text{múlt. de 3}} y_i + 3\sum_{i \notin \text{múlt. de 3}} y_i \right]
$$

> **Restricción:** Para aplicar la fórmula de Simpson 3/8 compuesta es requisito indispensable que el número de subintervalos $n$ sea un **múltiplo de 3**.
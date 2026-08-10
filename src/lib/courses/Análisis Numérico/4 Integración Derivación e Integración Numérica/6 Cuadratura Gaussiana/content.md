---
number: 6
title: Cuadratura Gaussiana
description: Lorem ipsum dolor sit amet
---
## Motivación

Las fórmulas tradicionales de integración numérica (como la Regla del Trapecio o las de Simpson) se dedujeron integrando polinomios interpolantes de Newton con nodos equiespaciados (tamaño de paso constante $h$). Sin embargo, restringir los puntos a distancias fijas puede limitar la exactitud de la aproximación.

Por ejemplo, la regla trapecial simple aproxima la integral mediante el área bajo la línea recta que conecta los dos extremos del intervalo:



Como se puede observar, fijar los nodos en los extremos genera una cantidad considerable de error residual. Si se elimina la restricción de que los nodos sean equiespaciados, es posible seleccionar una línea recta con una inclinación y posición óptimas que compense las áreas de pérdida y exceso, mejorando drásticamente la aproximación:



---

## Cuadratura Gaussiana

### Descripción del método
La **Cuadratura Gaussiana** selecciona tanto los puntos de evaluación (nodos) como sus ponderaciones (pesos) de manera óptima en lugar de fijarlos de forma equidistante. Originalmente formulada para el intervalo normalizado $[-1, 1]$, busca resolver la aproximación:

$$
\int_{-1}^{1} f(x) \mathrm{d}x \approx \sum_{i=1}^{n} \omega_i \ f(x_i)= \omega_1 \ f(x_1) + \omega_2 \ f(x_2) + \dots + \omega_n \ f(x_n)
$$

Donde:
* $x_i$ representan los nodos óptimos contenidos estrictamente dentro de $[-1, 1]$.
* $\omega_i$ corresponden a los pesos o coeficientes de ponderación.

Al disponer de libertad total para elegir de forma independiente $n$ nodos y $n$ pesos, se cuenta con un total de **$2n$ grados de libertad (parámetros libres)**. Esto implica que la Cuadratura Gaussiana con $n$ puntos es exacta para todos los polinomios de grado menor o igual a **$2n - 1$**.

### Polinomios de Legendre
El fundamento algebraico para determinar de manera única dichos parámetros descansa sobre la familia de los **Polinomios de Legendre** $\left\{ P_0(x), P_1(x), \dots, P_n(x) \right\}$, los cuales poseen propiedades fundamentales:

1. Para cada nivel $n$, $P_n(x)$ es un polinomio ortogonal de grado exactamente $n$.
2. Cumplen con la propiedad de ortogonalidad respecto al producto escalar en el espacio funcional $L^2$ sobre el intervalo $[-1, 1]$:
   $$
   \int_{-1}^{1} P_m(x) P_n(x) \mathrm{d}x = 0, \quad \forall m \neq n
   $$
3. Se pueden generar explícitamente mediante la fórmula general de Rodrigues o su equivalente sumatorio:
   $$
   P_n(x)=\frac{1}{2^n}\sum_{k=0}^{n} \begin{pmatrix} n \\ k \end{pmatrix}^2 \left( x+1 \right)^{n-k} \left(x-1\right)^k
   $$

Los primeros cinco polinomios normalizados de Legendre (donde se cumple de forma canónica que $P_n(1)=1$) son:

* $P_0(x) = 1$
* $P_1(x) = x$
* $P_2(x) = \frac{1}{2}(3x^2-1)$
* $P_3(x) = \frac{1}{2}(5x^3-3x)$
* $P_4(x) = \frac{1}{8}(35x^4-30x^2+3)$

### Determinación de Nodos y Pesos
Para una cuadratura de $n$ puntos:
* Los nodos $x_1, x_2, \dots, x_n$ corresponden exactamente a las **raíces (ceros) del polinomio de Legendre de grado $n$ ($P_n(x)$)**.
* Los pesos asociados $\omega_i$ se calculan formalmente a partir de la siguiente expresión analítica:

$$
\omega_i = \frac{2}{(1-x_i^2)[P'_n(x_i)]^2}
$$

Donde $P'_n(x_i)$ representa la primera derivada del polinomio de Legendre evaluada analíticamente en la raíz correspondiente $x_i$.

A modo de referencia rápida, las configuraciones básicas más utilizadas se resumen en la siguiente tabla:

| Puntos ($n$) | Raíces / Nodos ($x_i$) | Pesos / Coeficientes ($\omega_i$) | Grado Máx. Exacto ($2n-1$) |
| :---: | :---: | :---: | :---: |
| **1** | $0$ | $2$ | Grad 1 ($ax + b$) |
| **2** | $\pm\frac{1}{\sqrt{3}} \approx \pm 0.57735$ | $1$ | Grad 3 ($ax^3 + \dots$) |
| **3** | $0$<br>$\pm\sqrt{\frac{3}{5}} \approx \pm 0.77459$ | $\frac{8}{9} \approx 0.88889$<br>$\frac{5}{9} \approx 0.55556$ | Grad 5 ($ax^5 + \dots$) |

---

## Transformación a un Intervalo General [a,b]

Dado que la fórmula base está restringida estrictamente al dominio simétrico $[-1,1]$, para evaluar cualquier integral definida sobre un intervalo generalizado $[a, b]$ se debe aplicar una transformación lineal afín de variables:

Definiendo la variable de mapeo $t \in [-1, 1]$ para la variable física $x \in [a, b]$:

$$
t = \frac{2x - a - b}{b - a} \iff x = \frac{b - a}{2}t + \frac{a + b}{2}
$$

Diferenciando el cambio de variable:

$$
\mathrm{d}x = \frac{b - a}{2}\mathrm{d}t
$$

Sustituyendo el diferencial y la transformación en la expresión general, se obtiene la **ecuación final de la Cuadratura Gaussiana**:

$$
\int_{a}^{b} f(x) \mathrm{d}x \approx \frac{b-a}{2} \sum_{i=1}^{n} \omega_i \ f\left(\frac{b-a}{2}x_i+\frac{a+b}{2}\right)
$$

---
number: 6
title: Método de diferencias finitas
description: Lorem ipsum dolor sit amet
---
## Introducción

A diferencia de los problemas de valor inicial (PVI), donde todas las condiciones del sistema físico están fijadas en un único punto de partida (como $t_0$), existen escenarios de ingeniería donde las restricciones se distribuyen en los extremos o límites del dominio espacial. Estos problemas se conocen como **Problemas de Valores en la Frontera (PVF)**.

Considere un sistema gobernado por una ecuación diferencial ordinaria (EDO) de segundo orden con restricciones especificadas en ambos extremos de un intervalo $[a, b]$:

$$
\begin{cases} 
y'' = f(x, y, y') \\ 
y(a) = \alpha \\ 
y(b) = \beta 
\end{cases}
$$



El objetivo matemático consiste en hallar una función continua $y(x)$ que satisfaga simultáneamente la ley dinámica de la EDO en el interior del dominio y cuyas alturas coincidan con los puntos fijos conocidos $(a, \alpha)$ y $(b, \beta)$.

---

## Formulación Lineal de Segundo Orden

En el caso particular de que la EDO de segundo orden sea lineal, la ecuación se estructura de la siguiente manera:

$$
a_2(x)y'' + a_1(x)y' + a_0(x)y = g(x)
$$

Sujeta a las condiciones de contorno:

$$
y(a) = \alpha, \quad y(b) = \beta \quad \text{con } a < b
$$

Los métodos tradicionales de integración por pasos hacia adelante (como Runge-Kutta) no pueden aplicarse de manera directa aquí, dado que carecemos de la pendiente inicial $y'(a)$. Para resolver este tipo de problemas de forma acoplada, se recurre al **Método de Diferencias Finitas**.

---

## Método de Diferencias Finitas

El método de diferencias finitas transforma el problema continuo (derivadas diferenciales) en un problema discreto (un sistema acoplado de ecuaciones lineales algebraicas) mediante la aproximación local de las derivadas por operadores aritméticos.

### Paso 1: Discretización de la Malla Espacial
Se divide el intervalo continuo $[a, b]$ en $n$ subintervalos de longitud constante uniforme $h$. Esto define un conjunto de nodos discretos equiespaciados $x_i$ y sus respectivas aproximaciones de altura $y_i$:

$$
h = \frac{b - a}{n}, \quad x_i = a + ih \quad \forall i \in \{0, 1, \dots, n\}
$$

Las alturas en las fronteras extremas de la malla están determinadas directamente por los datos del problema:

$$
\begin{cases}
y(x_0) = y_0 = \alpha \\
y(x_1) = y_1 \\
\ \ \vdots \\
y(x_n) = y_n = \beta
\end{cases}
$$



### Paso 2: Sustitución por Operadores Centrados
Para mantener el mismo orden de error de truncamiento local $\mathcal{O}(h^2)$ y la simetría respecto a un nodo pivote intermedio $x_i$, se reemplazan las derivadas de la EDO mediante **fórmulas de diferencias finitas centrales**:

* **Primera Derivada Central ($y'_i$):**
  $$
  y'_i \approx \frac{y_{i+1} - y_{i-1}}{2h}
  $$
* **Segunda Derivada Central ($y''_i$):**
  $$
  y''_i \approx \frac{y_{i+1} - 2y_i + y_{i-1}}{h^2}
  $$

### Paso 3: Construcción del Sistema de Ecuaciones
Sustituyendo estos dos operadores algebraicos en la EDO lineal original para un nodo genérico interno $x_i$, se obtiene la ecuación algebraica de diferencias:

$$
\left[\frac{y_{i+1} - 2y_i + y_{i-1}}{h^2}\right]a_2(x_i) + \left[\frac{y_{i+1} - y_{i-1}}{2h}\right]a_1(x_i) + a_0(x_i)y_i = g(x_i)
$$

Agrupando los términos en función de las incógnitas del sistema ($y_{i-1}, y_i, y_{i+1}$):

$$
\left( \frac{a_2(x_i)}{h^2} - \frac{a_1(x_i)}{2h} \right) y_{i-1} + \left( a_0(x_i) - \frac{2a_2(x_i)}{h^2} \right) y_i + \left( \frac{a_2(x_i)}{h^2} + \frac{a_1(x_i)}{2h} \right) y_{i+1} = g(x_i)
$$

Al evaluar esta relación lineal de forma sistemática para cada uno de los nodos internos ($i = 1, 2, \dots, n-1$), las condiciones de frontera $y_0 = \alpha$ e $y_n = \beta$ se desplazan hacia el miembro derecho como términos conocidos. Esto genera un **sistema de ecuaciones lineales con matriz tridiagonal**, el cual puede resolverse de manera exacta y eficiente empleando algoritmos optimizados como el de Thomas.
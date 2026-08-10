---
number: 4
title: Ecuaciones diferenciales de orden superior
description: Lorem ipsum dolor sit amet
---
## Introducción

Para implementar y comprender con precisión los algoritmos de simulación numérica, es indispensable fundamentar el análisis en la teoría analítica de las ecuaciones diferenciales ordinarias (EDO). Este módulo aborda dos pilares matemáticos esenciales:

1. La representación en el espacio de estados de una EDO de orden $n$.
2. Las condiciones rigurosas de existencia y unicidad de soluciones, las cuales garantizan que los algoritmos numéricos converjan a resultados físicamente válidos.

---

## Ecuación Diferencial de Orden n

### Formulación en el Espacio de Estados
Cualquier ecuación diferencial ordinaria de orden $n$ (lineal o no lineal) puede estructurarse vectorialmente en un sistema compacto de primer orden mediante la introducción de variables de estado. La formulación general se expresa como:

$$
\dot{\vec{x}} = \vec{f}(t; \vec{x})
$$

Donde:
* $\dot{\vec{x}} = \frac{\mathrm{d}\vec{x}}{\mathrm{d}t}$ es el vector de derivadas temporales de primer orden.
* $\vec{x} \in \mathbb{R}^n$ representa el **vector de variables de estado**:
  $$
  \vec{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}
  $$
* $\vec{f}: \mathbb{R} \times \mathbb{R}^n \rightarrow \mathbb{R}^n$ es un **campo vectorial** acoplado continuo o continuo a tramos:
  $$
  \vec{f}(t; \vec{x}) = \begin{bmatrix} f_1(t; \vec{x}) \\ f_2(t; \vec{x}) \\ \vdots \\ f_n(t; \vec{x}) \end{bmatrix}
  $$
* $t \in \mathbb{R}$ es la variable independiente. Aunque suele modelar el tiempo en sistemas dinámicos, abstractamente representa cualquier variable escalar de progresión continua.

Expandiendo el campo vectorial de forma explícita, el sistema acoplado se comporta como:

$$
\begin{split}
\dot{x}_1 &= f_1(t; x_1, x_2, \dots, x_n) \\
\dot{x}_2 &= f_2(t; x_1, x_2, \dots, x_n) \\
&\vdots \\
\dot{x}_n &= f_n(t; x_1, x_2, \dots, x_n)
\end{split}
$$

### Interpretación Geométrica y Planos de Fase
Geométricamente, una EDO autónoma (donde $\vec{f}$ no depende explícitamente de $t$) se interpreta como un **campo vectorial dinámico** inmerso en un espacio $n$-dimensional. A cada coordenada del espacio geométrico se le asigna un vector que define la dirección y magnitud de la velocidad del sistema en ese instante.



Para sistemas de segundo orden ($n=2$), este espacio bidimensional se denomina **plano de fase**. Al graficar el campo de vectores en este plano, es posible trazar líneas de flujo continuas conocidas como **trayectorias de estado**. Estas trayectorias permiten predecir cualitativamente la evolución y estabilidad del sistema a partir de cualquier condición inicial sin necesidad de resolver la ecuación analíticamente.



---

## Existencia y Unicidad de Soluciones (Local)

Antes de ejecutar cualquier esquema de integración (como RK4 o Euler), es mandatorio demostrar analíticamente que la solución del problema de valor inicial (PVI) **existe** y es **única**. De lo contrario, los métodos numéricos pueden divergir, oscilar caóticamente o converger a una solución espuria.

### Conceptos Fundamentales

> ### Definición: Continuidad a tramos
> Una función $\vec{f}(t; \vec{x})$ es continua a tramos respecto a $t$ en un intervalo $J \subset \mathbb{R}$ si, para cualquier subintervalo acotado $J_0 \subset J$, la función es continua en todo punto excepto en un número finito de discontinuidades de salto finito.

> ### Definición: Condición de Lipschitz Local
> Una función $\vec{f}(t; \vec{x})$ se define como **localmente Lipschitz** en $\vec{x}$ en la vecindad de un punto $\vec{x}_0$, si existen una constante $L > 0$ y un entorno abierto $N(\vec{x}_0, r) = \left\{\vec{x} \in \mathbb{R}^n \mid \|\vec{x} - \vec{x}_0\| < r\right\}$ tales que para cualquier par de puntos $\vec{x}, \vec{y} \in N$ se cumple la desigualdad:
> $$
> \|\vec{f}(t; \vec{x}) - \vec{f}(t; \vec{y})\| \leq L \|\vec{x} - \vec{y}\|
> $$

En términos geométricos elementales para el caso escalar ($n=1$):
* La condición de Lipschitz impone que la pendiente de la secante que une dos puntos cualesquiera sobre la superficie de $f(x)$ está estrictamente acotada por la constante de Lipschitz $L$.
* Cualquier función con pendiente infinita (derivada vertical) o discontinuidades de salto en una vecindad **no es localmente Lipschitz**.
* **Criterio Práctico:** Si el jacobiano o las derivadas parciales $\frac{\partial f_i}{\partial x_j}$ existen y son continuas en un dominio abierto, la función es garantizadamente localmente Lipschitz en esa región.

### Teorema de Existencia y Unicidad Local (Lema de Picard)
Si $\vec{f}(t; \vec{x})$ es continua a tramos en $t$ y **localmente Lipschitz** en $\vec{x}$ alrededor del punto inicial $\vec{x}_0$ para todo $t \in [t_0, t_1]$, entonces existe un intervalo de tiempo pequeño $\delta > 0$ tal que el PVI:

$$
\dot{\vec{x}} = \vec{f}(t; \vec{x}), \quad \vec{x}(t_0) = \vec{x}_0
$$

posee una **solución única** $\vec{x}(t) = \varphi(t; t_0, \vec{x}_0)$ confinada estrictamente en el intervalo local $[t_0, t_0 + \delta]$.

> ### Ejemplo: Violación de la Unicidad
> Considere el PVI escalar: $\dot{x} = x^{1/3}$ con $x(0) = 0$.
> 
> La derivada parcial es $\frac{\partial f}{\partial x} = \frac{1}{3x^{2/3}}$, la cual diverge a infinito cuando $x \to 0$. Al no ser localmente Lipschitz en el origen, la unicidad colapsa. El sistema presenta dos soluciones válidas para la misma condición inicial:
> $$
> x(t) = 0 \quad \text{y} \quad x(t) = \left(\frac{2t}{3}\right)^{3/2}
> $$

---

## Existencia Global y Unicidad de Soluciones

El teorema de Picard es intrínsecamente local: asegura la solución en un entorno $[t_0, t_0 + \delta]$, pero no descarta que la variable de estado diverja antes de completar el intervalo de interés $[t_0, t_1]$.

> ### Ejemplo: Tiempo de escape finito
> Sea $\dot{x} = -x^2$ con $x(0) = -1$. La función es suave y localmente Lipschitz en cualquier entorno compacto. No obstante, al resolver por separación de variables se obtiene:
> $$
> x(t) = \frac{1}{t - 1}
> $$
> Notemos que $\lim_{t \to 1^-} x(t) = -\infty$. La solución deja de existir en $t=1$ debido a un **tiempo de escape finito**, colapsando cualquier simulación numérica en ese punto.

### Extensión Global

> ### Definición: Condición de Lipschitz Global
> Una función es **globalmente Lipschitz** si cumple la desigualdad de acotación para **cualquier par de puntos** del espacio global $\mathbb{R}^n$ utilizando la misma constante uniforme $L$:
> $$
> \|\vec{f}(t; \vec{x}) - \vec{f}(t; \vec{y})\| \leq L \|\vec{x} - \vec{y}\|, \quad \forall \vec{x}, \vec{y} \in \mathbb{R}^n
> $$
> Para funciones diferenciables, esto exige que todas las derivadas parciales de la función estén acotadas uniformemente en todo el espacio.

### Teorema de Existencia y Unicidad Global
Si $\vec{f}(t; \vec{x})$ es continua a tramos en $t$ y **globalmente Lipschitz** en $\vec{x}$ para todo $t \in [t_0, t_1]$, entonces el sistema garantiza una solución única y acotada a lo largo de **todo** el intervalo completo $[t_0, t_1]$.

Esta rigurosa condición global se cumple de forma nativa en sistemas lineales continuos de la forma:

$$
\dot{\vec{x}} = A(t)\vec{x} + \vec{g}(t)
$$

siempre que la matriz dinámicamente acotada $A(t)$ no diverja en el intervalo de interés. Para sistemas fuertemente no lineales, la condición global es sumamente restrictiva, por lo que se suele recurrir alternativamente a teoremas de acotación en conjuntos invariantes compactos (como los criterios de estabilidad de Lyapunov).
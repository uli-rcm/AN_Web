---
number: 3
title: Solución numérica de una EDP elíptica
description: Lorem ipsum dolor sit amet
---
## EDPs Elípticas y la Ecuación de Poisson

Las ecuaciones diferenciales parciales (EDP) elípticas ($B^2 - 4AC < 0$) modelan sistemas físicos que han alcanzado el **estado estacionario** o de equilibrio dinámico, lo que significa que las variables de estado son independientes del tiempo.

El modelo elíptico fundamental en dos dimensiones espaciales es la **Ecuación de Poisson**:

$$
\nabla^2 u(x,y) = f(x,y) \implies \frac{\partial^2 u(x,y)}{\partial x^2} + \frac{\partial^2 u(x,y)}{\partial y^2} = f(x,y)
$$

Este problema se define sobre una región geométrica rectangular $R = \{ (x,y) \mid a < x < b, \, c < y < d \}$ y está sujeto a **condiciones de frontera de Dirichlet**, donde los valores de la función son conocidos sobre todo el contorno cerrado $S$:

$$
u(x,y) = g(x,y) \quad \forall (x,y) \in S
$$

Si la función fuente es nula ($f(x,y) = 0$), el modelo se reduce a la célebre **Ecuación de Laplace**, que gobierna distribuciones térmicas estables, potenciales electrostáticos y flujos laminares incompresibles.

---

## Discretización del Dominio: La Malla Bidimensional

Para resolver numéricamente el problema mediante el **Método de Diferencias Finitas**, el dominio continuo $R$ se transforma en una cuadrícula discreta o retícula espacial.



1. Se seleccionan los enteros $n$ y $m$ para particionar los ejes espaciales.
2. Se definen los tamaños de paso constantes para cada dirección:
   $$
   h = \frac{b - a}{n}, \quad k = \frac{d - c}{m}
   $$
3. Se generan las líneas de cuadrícula a través de las coordenadas discretas $(x_i, y_j)$:
   $$
   \begin{split}
   x_i = a + ih, \quad i = 0, 1, \dots, n \\
   y_j = c + jk, \quad j = 0, 1, \dots, m
   \end{split}
   $$

Las intersecciones entre estas líneas se denominan **puntos de red o nodos**. Estos se clasifican en:
* **Nodos de Frontera:** Aquellos donde $i = 0, n$ o $j = 0, m$. En estos puntos, el valor de $u_{i,j}$ es conocido de antemano por la función de contorno $g(x_i, y_j)$.
* **Nodos Internos:** Aquellos donde $i \in \{1, \dots, n-1\}$ y $j \in \{1, \dots, m-1\}$. Sus valores son las incógnitas algebraicas que el método debe calcular.

---

## El Operador de Diferencias Centrales

Para cada nodo de red interno $(x_i, y_j)$, las derivadas parciales de segundo orden de la ecuación continua se reemplazan por sus respectivas aproximaciones de diferencias finitas centrales de segundo orden de precisión ($\mathcal{O}(h^2)$ y $\mathcal{O}(k^2)$):

$$
\frac{\partial^2 u(x,y)}{\partial x^2} \approx \frac{u(x_{i-1},y_j) - 2u(x_i,y_j) + u(x_{i+1},y_j)}{h^2}
$$

$$
\frac{\partial^2 u(x,y)}{\partial y^2} \approx \frac{u(x_i,y_{j-1}) - 2u(x_i,y_j) + u(x_i,y_{j+1})}{k^2}
$$

Sustituyendo estas expresiones mecánicas en la ecuación original de Poisson, obtenemos la ecuación algebraica local para el nodo $(i,j)$:

$$
\frac{u(x_{i-1},y_j) - 2u(x_i,y_j) + u(x_{i+1},y_j)}{h^2} + \frac{u(x_i,y_{j-1}) - 2u(x_i,y_j) + u(x_i,y_{j+1})}{k^2} = f(x_i,y_j)
$$

---

## La Molécula Computacional de 5 Puntos

Para simplificar la estructura algebraica y optimizar el cálculo computacional, multiplicamos toda la ecuación por $-h^2$ y agrupamos los términos en función de la razón de aspecto de la malla $\left(\frac{h}{k}\right)^2$. Esto da lugar al esquema acoplado de **Diferencias Centrales**:

$$
2\left[\left( \frac{h}{k} \right)^2+1\right]u(x_i,y_j) - \left[u(x_{i-1},y_j) + u(x_{i+1},y_j)\right] - \left( \frac{h}{k} \right)^2 \left[u(x_{i},y_{j-1}) + u(x_{i},y_{j+1})\right] = -h^2f(x_i,y_j)
$$

Si se adopta una malla cuadrada ideal donde los espaciamientos son idénticos ($h = k$), la ecuación se simplifica drásticamente en la clásica relación de **Estrella de 5 puntos**:

$$
4u(x_i,y_j) - u(x_{i-1},y_j) - u(x_{i+1},y_j) - u(x_i,y_{j-1}) - u(x_i,y_{j+1}) = -h^2f(x_i,y_j)
$$



Esta molécula computacional establece que el estado en cualquier nodo interno está acoplado algebraicamente de forma directa con sus cuatro vecinos inmediatos (izquierdo, derecho, inferior y superior).

---

## Estructuración del Sistema Lineal Global

Al aplicar la molécula de diferencias en cada uno de los nodos internos, se genera un sistema interconectado de $(n-1) \times (m-1)$ ecuaciones lineales algebraicas simultáneas.

Para organizar eficientemente este sistema en una estructura matricial de la forma $A\vec{u} = \vec{b}$, se realiza un proceso de **ordenamiento lexicográfico** (u ordenamiento natural). Las variables del arreglo bidimensional $u(x_i, y_j)$ se vectorizan linealmente recorriendo la malla consecutivamente de izquierda a derecha y fila por fila de arriba hacia abajo (o de abajo hacia arriba):



A partir de este mapeo unidimensional, la matriz de coeficientes global $A$ adopta una estructura simétrica de **matriz en bandas tridiagonal por bloques**. Debido a que la gran mayoría de los elementos de la matriz son ceros, este sistema se resuelve eficientemente mediante métodos numéricos iterativos adaptados para matrices dispersas, tales como Gauss-Seidel, Sobrerelajación Sucesiva (SOR) o el método de Gradiente Conjugado.
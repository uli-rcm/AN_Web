---
number: 1
title: "Métodos de Runge-Kutta: introducción"
description: "Forma general de los métodos de Runge-Kutta y problema de prueba con solución analítica."
---
## Objetivo de la clase
Programar los métodos de **Runge-Kutta de segundo orden (RK2)** y **de cuarto orden (RK4)** para resolver ecuaciones diferenciales ordinarias (EDO) de primer orden sujetas a una condición inicial; extenderlos a su **forma vectorial** para resolver EDO de orden superior y sistemas de EDO; y aplicar RK4 vectorial a dos sistemas dinámicos: el **atractor de Lorenz** y un **péndulo con fricción viscosa y entrada**.

> Cada sección de esta clase es independiente: para reproducirla, copia sus celdas en un cuaderno nuevo (Jupyter o Colab) y ejecútalas en orden.

Considere la forma genérica de una ecuación diferencial de primer orden sujeta a una condición inicial (problema de valor inicial):

$$ y' = f(x, y), \qquad y(x_0) = y_0 $$

donde $y' = \dfrac{dy}{dx}$. Los métodos de Runge-Kutta aproximan el valor de $y_{i+1}$ a partir de $(x_i, y_i)$ con la forma genérica:

$$ y_{i+1} = y_i + \left(\omega_1 k_1 + \omega_2 k_2 + \dots + \omega_n k_n\right) $$

$$
\begin{aligned}
k_1 &= h\,f(x_i,\, y_i) \\
k_2 &= h\,f(x_i + \alpha_2 h,\, y_i + \beta_{2,1} k_1) \\
k_3 &= h\,f(x_i + \alpha_3 h,\, y_i + \beta_{3,1} k_1 + \beta_{3,2} k_2) \\
&\ \ \vdots \\
k_n &= h\,f(x_i + \alpha_n h,\, y_i + \beta_{n,1} k_1 + \dots + \beta_{n,n-1} k_{n-1})
\end{aligned}
$$

El número de constantes $k$ coincide con el orden del método solo hasta orden 4; para órdenes mayores se necesitan más (al menos seis para orden 5). A diferencia de la aproximación con polinomios de Taylor, **no requieren valuar ninguna derivada**, únicamente la función $f(x, y)$. La aproximación genera una función definida de forma tabular con espaciamiento constante $h$.

Más información: [Método de Runge-Kutta (Wikipedia)](https://es.wikipedia.org/wiki/M%C3%A9todo_de_Runge-Kutta).

```python
import numpy as np
import matplotlib.pyplot as plt

# Configurar parámetros generales de las gráficas
plt.rcParams.update({'font.size': 10})
plt.rcParams["figure.figsize"] = (8,4)
```

### Problema de prueba (escalar)
Para poder medir el error de cada método, usaremos un problema cuya solución analítica es conocida:

$$ y' = x + 2xy, \qquad y(0) = 1, \qquad x \in [0, 1] $$

La ecuación es separable, $\dfrac{dy}{1 + 2y} = x\,dx$, y su solución es:

$$ y(x) = \frac{3e^{x^2} - 1}{2} $$

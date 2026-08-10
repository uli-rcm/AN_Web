---
number: 3
title: Métodos de Runge-Kutta
description: Lorem ipsum dolor sit amet
---
## Introducción

Recordemos la formulación estándar de una ecuación diferencial ordinaria (EDO) de primer orden con condiciones iniciales:

$$
y' = f(x,y) \quad \text{donde } y' = \frac{\mathrm{d}y}{\mathrm{d}x}
$$

Los esquemas iterativos básicos vistos anteriormente (Euler y Euler-Gauss) comparten una misma estructura algebraica subyacente para calcular el siguiente punto de la función tabular:

$$
y_{i+1} = y_i + h\phi(x_i, y_i)
$$

Donde la función de incremento $\phi(x_i, y_i)$ actúa como una pendiente promedio representativa a lo largo del intervalo $[x_i, x_{i+1}]$. Dependiendo del método elegido, esta función varía:

* **En el Método de Euler:** La pendiente se evalúa únicamente de manera local al inicio del intervalo.
  $$
  \phi(x,y) = f(x,y)
  $$
* **En el Método de Euler-Gauss:** La pendiente es el promedio aritmético entre los dos extremos del paso.
  $$
  \phi(x,y) = \frac{1}{2}\left[f(x,y) + f(x+h, y+hy')\right]
  $$

---

## Métodos de Runge-Kutta

Los **Métodos de Runge-Kutta (RK)** generalizan esta estrategia al construir una pendiente promedio ponderada a partir de múltiples evaluaciones intermedias de la derivada dentro del intervalo de integración. La estructura genérica para calcular la solución es:

$$
y_{i+1} = y_i + \sum_{j=1}^{n} \omega_j k_j = y_i + (\omega_1k_1 + \omega_2k_2 + \dots + \omega_nk_n)
$$

Donde los coeficientes internos $k_j$ representan muestreos secuenciales de la pendiente a diferentes profundidades del intervalo $h$:

$$
\begin{split}
k_1 &= hf(x_i, y_i) \\
k_2 &= hf(x_i + \alpha_2h, y_i + \beta_{2,1}k_1) \\
k_3 &= hf(x_i + \alpha_3h, y_i + \beta_{3,1}k_1 + \beta_{3,2}k_2) \\
&\ \ \vdots \\
k_n &= hf\left(x_i + \alpha_nh, y_i + \sum_{m=1}^{n-1} \beta_{n,m}k_m\right)
\end{split}
$$

Las constantes libres ($\omega_j, \alpha_j, \beta_{j,m}$) se determinan formalmente igualando los términos de la expansión en series de Taylor de la EDO, buscando eliminar los coeficientes de error de los órdenes inferiores.

### Ventajas del Esquema RK
* **Orden de Exactitud:** El número de evaluaciones de pendiente ($k$) por paso define el orden del método. A mayor orden, el error de truncamiento global disminuye drásticamente.
* **Eficiencia Algorítmica:** A diferencia del método directo de las series de Taylor, los esquemas Runge-Kutta alcanzan la misma precisión **sin necesidad de calcular derivadas analíticas parciales o totales** de $f(x,y)$, requiriendo únicamente evaluaciones de la función original.

---

## Fórmulas Básicas de Runge-Kutta

### Runge-Kutta de Primer Orden (RK1)
Es exactamente equivalente al método clásico de Euler. Al realizar una sola evaluación, posee un error de truncamiento local de orden $\mathcal{O}(h^2)$.

$$
\begin{cases}
y_{i+1} = y_i + k_1 \\
k_1 = h f(x_i, y_i)
\end{cases}
$$

### Runge-Kutta de Segundo Orden (RK2)
Es equivalente al método de Euler-Gauss (Heun). Evalúa la pendiente en ambos extremos del subintervalo y promedia sus efectos de forma simétrica.

$$
\begin{cases}
y_{i+1} = y_i + \frac{1}{2}(k_1 + k_2) \\
k_1 = h f(x_i, y_i) \\
k_2 = h f(x_i + h, y_i + k_1)
\end{cases}
$$

### Runge-Kutta de Tercer Orden (RK3)
Introduce un punto intermedio en la mitad del paso espacial y ajusta algebraicamente los pesos mediante una aproximación basada en la regla de integración de Simpson.

$$
\begin{cases}
y_{i+1} = y_i + \frac{1}{6}(k_1 + 4k_2 + k_3) \\
k_1 = h f(x_i, y_i) \\
k_2 = h f\left(x_i + \frac{1}{2}h, y_i + \frac{1}{2}k_1\right) \\
k_3 = h f\left(x_i + h, y_i - k_1 + 2k_2\right)
\end{cases}
$$

### Runge-Kutta de Cuarto Orden (RK4)
Es el estándar clásico en computación científica debido a su excelente balance entre costo computacional y precisión, presentando un error de truncamiento local de orden $\mathcal{O}(h^5)$. 



El método realiza cuatro muestreos estratégicos: uno en el extremo inicial, dos cruzados en el punto medio del intervalo y un último muestreo predictivo en el extremo final.

$$
\begin{cases}
y_{i+1} = y_i + \frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4) \\
k_1 = h f(x_i, y_i) \\
k_2 = h f\left(x_i + \frac{1}{2}h, y_i + \frac{1}{2}k_1\right) \\
k_3 = h f\left(x_i + \frac{1}{2}h, y_i + \frac{1}{2}k_2\right) \\
k_4 = h f\left(x_i + h, y_i + k_3\right)
\end{cases}
$$
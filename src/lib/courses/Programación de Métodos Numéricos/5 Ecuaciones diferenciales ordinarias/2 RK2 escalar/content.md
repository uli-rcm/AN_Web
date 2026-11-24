---
number: 2
title: "Método de Runge-Kutta de segundo orden (RK2) escalar"
description: "Programación del método RK2 para una EDO de primer orden y comparación con la solución exacta."
---
Este método es equivalente al de Euler-Gauss y se expresa como:

$$
\begin{aligned}
y_{i+1} &= y_i + \frac{1}{2}\left(k_1 + k_2\right) \\
k_1 &= h\,f(x_i,\, y_i) \\
k_2 &= h\,f(x_i + h,\, y_i + k_1) \\
x_{i+1} &= x_i + h
\end{aligned}
$$

Se resuelve el problema de prueba $y' = x + 2xy$, $y(0) = 1$, en $x \in [0, 1]$ con $h = 0.1$, y al final se compara con la solución exacta $y(x) = \dfrac{3e^{x^2} - 1}{2}$.

```python
import numpy as np

#Método de RK2 escalar

#Función 
def f(x,y):
    return x + 2*x*y

#Datos del problema
h = 0.1
x0 = 0
y0 = 1
xn = 1
n = int(np.round((xn - x0)/h,0))

for i in range(n):
    k1 = h*f(x0, y0)
    k2 = h*f(x0 + h, y0 + k1)
    y1 = y0 + (1/2)*(k1 + k2)
    x1 = x0 + h

    x0 = x1
    y0 = y1
    
    print(f"{i+1}.- k1 = {k1:.4f}, k2 = {k2:.4f}, x{i+1} = {x1:.4f}, y{i+1} = {y1:.4f}")
    
print(f"\nEl resultado con RK2 es y{n} = {y1:.4f}, y se obtuvo con {i+1} iteraciones.")

#Comparación con la solución exacta
y_exacta = (3*np.exp(xn**2) - 1)/2
print(f"La solución exacta es y({xn}) = {y_exacta:.4f}, por lo que el error es {abs(y_exacta - y1):.4e}.")
```

```output
1.- k1 = 0.0000, k2 = 0.0300, x1 = 0.1000, y1 = 1.0150
2.- k1 = 0.0303, k2 = 0.0618, x2 = 0.2000, y2 = 1.0611
3.- k1 = 0.0624, k2 = 0.0974, x3 = 0.3000, y3 = 1.1410
4.- k1 = 0.0985, k2 = 0.1392, x4 = 0.4000, y4 = 1.2598
5.- k1 = 0.1408, k2 = 0.1901, x5 = 0.5000, y5 = 1.4252
6.- k1 = 0.1925, k2 = 0.2541, x6 = 0.6000, y6 = 1.6485
7.- k1 = 0.2578, k2 = 0.3369, x7 = 0.7000, y7 = 1.9459
8.- k1 = 0.3424, k2 = 0.4461, x8 = 0.8000, y8 = 2.3402
9.- k1 = 0.4544, k2 = 0.5930, x9 = 0.9000, y9 = 2.8639
10.- k1 = 0.6055, k2 = 0.7939, x10 = 1.0000, y10 = 3.5636

El resultado con RK2 es y10 = 3.5636, y se obtuvo con 10 iteraciones.
La solución exacta es y(1) = 3.5774, por lo que el error es 1.3837e-02.
```

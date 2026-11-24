---
number: 5
title: "Método RK2 vectorial"
description: "Programación del método RK2 en forma vectorial para una EDO de tercer orden."
---
$$
\begin{aligned}
\vec{x}_{i+1} &= \vec{x}_i + \frac{1}{2}\left(\vec{k}_1 + \vec{k}_2\right) \\
\vec{k}_1 &= h\,\vec{f}(t_i;\, \vec{x}_i) \\
\vec{k}_2 &= h\,\vec{f}(t_i + h;\, \vec{x}_i + \vec{k}_1) \\
t_{i+1} &= t_i + h
\end{aligned}
$$

Se resuelve el problema de prueba de tercer orden

$$ 3t\,\dddot{x} - e^{-t}\,\ddot{x} - \dot{x} - \sin(t)\,x + 4\cos(t\,x) = 0, \qquad x(1) = 2,\quad \dot{x}(1) = 0,\quad \ddot{x}(1) = 0 $$

en $t \in [1, 4]$ con $h = 0.5$, escrito en forma vectorial:

$$
\dot{\vec{x}} =
\begin{bmatrix} x_2 \\ x_3 \\ \dfrac{1}{3t}\left(e^{-t}x_3 + x_2 + \sin(t)\,x_1 - 4\cos(t\,x_1)\right) \end{bmatrix},
\qquad
\vec{x}_0 = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}
$$

```python
import numpy as np

#Método RK2 vectorial

#Función
def f(t, x):
    x1 = x[0]
    x2 = x[1]
    x3 = x[2]
    return np.array([x2, x3, (1/(3*t))*(np.exp(-t)*x3 + x2 + np.sin(t)*x1 - 4*np.cos(t*x1))])

#Datos del problema
h = 0.5
t0 = 1
x0 = np.array([2.0, 0.0, 0.0])
tn = 4
n = int(np.round((tn-t0)/h,0))

for i in range(n):
    k1 = h*f(t0, x0)
    k2 = h*f(t0 + h, x0 + k1)
    x1 = x0 + (1/2)*(k1 + k2)
    t1 = t0 + h

    t0 = t1
    x0 = x1

    print(f"Iteración {i+1}:")
    print(f" k1 = {np.round(k1,4)}")
    print(f" k2 = {np.round(k2,4)}")
    print(f" x{i+1} = {np.round(x1,4)}")
    print(f" t{i+1} = {np.round(t1,4)} \n")
```

```output
Iteración 1:
 k1 = [0.     0.     0.5579]
 k2 = [0.     0.279  0.6755]
 x1 = [2.     0.1395 0.6167]
 t1 = 1.5

Iteración 2:
 k1 = [0.0697 0.3084 0.6924]
 k2 = [0.2239 0.6546 0.3896]
 x2 = [2.1468 0.6209 1.1577]
 t2 = 2.0

Iteración 3:
 k1 = [0.3105 0.5789 0.363 ]
 k2 = [ 0.5999  0.7604 -0.0777]
 x3 = [2.602  1.2906 1.3004]
 t3 = 2.5

Iteración 4:
 k1 = [ 0.6453  0.6502 -0.0632]
 k2 = [0.9704 0.6186 0.3478]
 x4 = [3.4099 1.925  1.4427]
 t4 = 3.0

Iteración 5:
 k1 = [0.9625 0.7214 0.2917]
 k2 = [1.3232 0.8672 0.2306]
 x5 = [4.5527 2.7193 1.7039]
 t5 = 3.5

Iteración 6:
 k1 = [1.3596 0.8519 0.2415]
 k2 = [ 1.7856  0.9727 -0.0507]
 x6 = [6.1253 3.6316 1.7993]
 t6 = 4.0
```

---
number: 5
title: "Método del punto fijo"
description: "Programación del método del punto fijo a partir de la forma x = g(x)."
---
Es un método abierto. Consiste en reescribir algebraicamente la ecuación original $f(x) = 0$ de la forma $x = g(x)$. Se parte de una aproximación inicial $x_0$ y se evalúa iterativamente.
Para nuestro problema $e^{-x} - x = 0$, podemos despejar y definir $g(x) = e^{-x}$.

**Ecuación de iteración:**
$$ x_{i+1} = g(x_i) $$

```python
import numpy as np

def f(x):
    return np.exp(-x) - x

def g(x):
    return np.exp(-x)

max_iter = 100
epsilon = 1e-5
x0 = 0.5

for i in range(max_iter):
    xi = g(x0)

    e = abs(xi - x0)
    x0 = xi

    print(f"{i+1}.- x{i+1} = {round(xi,5)}, e={round(e,5)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xi}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- x1 = 0.60653, e=0.10653
2.- x2 = 0.54524, e=0.06129
3.- x3 = 0.5797, e=0.03446
4.- x4 = 0.56006, e=0.01964
5.- x5 = 0.57117, e=0.01111
6.- x6 = 0.56486, e=0.00631
7.- x7 = 0.56844, e=0.00358
8.- x8 = 0.56641, e=0.00203
9.- x9 = 0.56756, e=0.00115
10.- x10 = 0.56691, e=0.00065
11.- x11 = 0.56728, e=0.00037
12.- x12 = 0.56707, e=0.00021
13.- x13 = 0.56719, e=0.00012
14.- x14 = 0.56712, e=7e-05
15.- x15 = 0.56716, e=4e-05
16.- x16 = 0.56714, e=2e-05
17.- x17 = 0.56715, e=1e-05
18.- x18 = 0.56714, e=1e-05
La raíz aproximada es: 0.5671407632698067, y se obtuvo con 18 iteraciones.
```

Segundo ejemplo: $f(x) = x^2 - 2x - 3$, cuyas raíces son $x = -1$ y $x = 3$. Al despejar se obtiene $g(x) = \dfrac{x^2 - 3}{2}$; se parte de $x_0 = 2.236$ con $\epsilon = 0.3$.

```python
def f(x):
    return x**2 - 2*x - 3

def g(x):
    return (x**2-3)/2

max_iter = 100
epsilon = 0.3
x0 = 2.236

for i in range(max_iter):
    xi = g(x0)

    e = abs(xi - x0)
    x0 = xi

    print(f"{i+1}.- x{i+1} = {round(xi,5)}, e={round(e,5)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xi}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- x1 = 0.99985, e=1.23615
2.- x2 = -1.00015, e=2.0
3.- x3 = -0.99985, e=0.0003
La raíz aproximada es: -0.9998480000017563, y se obtuvo con 3 iteraciones.
```

---
number: 3
title: "Método de bisección"
description: "Programación del método de bisección con criterio de paro por error absoluto."
---
Es un método numérico cerrado que requiere un intervalo inicial $[a, b]$ tal que la función cambie de signo en dicho intervalo, es decir, $f(a) \cdot f(b) < 0$. El intervalo se divide a la mitad de forma iterativa hasta acotar la raíz.

**Ecuación (Punto medio):**
$$ x_m = \frac{a + b}{2} $$

```python
import numpy as np

def f(x):
    return np.exp(-x) - x

a = 0.5
b = 0.7
max_iter = 100
epsilon = 1e-5
x0 = a

for i in range(max_iter):
    a0 = a
    b0 = b
    xm = (a+b)/2
    if f(a)*f(xm)<0:
        b = xm
    elif f(xm)*f(b)<0:
        a = xm
    else:
        print(f"La raíz es: {xm}")
        break

    e = abs(xm - x0)
    x0 = xm

    print(f"{i+1}.- a={round(a0,4)}, b={round(b0,4)}, xm={round(xm,4)}, f(a)={round(f(a0),4)}, f(b)={round(f(b0),4)}, f(xm)={round(f(xm),4)}, e={round(e,4)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xm}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- a=0.5, b=0.7, xm=0.6, f(a)=0.1065, f(b)=-0.2034, f(xm)=-0.0512, e=0.1
2.- a=0.5, b=0.6, xm=0.55, f(a)=0.1065, f(b)=-0.0512, f(xm)=0.0269, e=0.05
3.- a=0.55, b=0.6, xm=0.575, f(a)=0.0269, f(b)=-0.0512, f(xm)=-0.0123, e=0.025
4.- a=0.55, b=0.575, xm=0.5625, f(a)=0.0269, f(b)=-0.0123, f(xm)=0.0073, e=0.0125
5.- a=0.5625, b=0.575, xm=0.5687, f(a)=0.0073, f(b)=-0.0123, f(xm)=-0.0025, e=0.0062
6.- a=0.5625, b=0.5687, xm=0.5656, f(a)=0.0073, f(b)=-0.0025, f(xm)=0.0024, e=0.0031
7.- a=0.5656, b=0.5687, xm=0.5672, f(a)=0.0024, f(b)=-0.0025, f(xm)=-0.0001, e=0.0016
8.- a=0.5656, b=0.5672, xm=0.5664, f(a)=0.0024, f(b)=-0.0001, f(xm)=0.0012, e=0.0008
9.- a=0.5664, b=0.5672, xm=0.5668, f(a)=0.0012, f(b)=-0.0001, f(xm)=0.0005, e=0.0004
10.- a=0.5668, b=0.5672, xm=0.567, f(a)=0.0005, f(b)=-0.0001, f(xm)=0.0002, e=0.0002
11.- a=0.567, b=0.5672, xm=0.5671, f(a)=0.0002, f(b)=-0.0001, f(xm)=0.0001, e=0.0001
12.- a=0.5671, b=0.5672, xm=0.5671, f(a)=0.0001, f(b)=-0.0001, f(xm)=0.0, e=0.0
13.- a=0.5671, b=0.5672, xm=0.5672, f(a)=0.0, f(b)=-0.0001, f(xm)=-0.0, e=0.0
14.- a=0.5671, b=0.5672, xm=0.5672, f(a)=0.0, f(b)=-0.0, f(xm)=-0.0, e=0.0
15.- a=0.5671, b=0.5672, xm=0.5671, f(a)=0.0, f(b)=-0.0, f(xm)=-0.0, e=0.0
La raíz aproximada es: 0.567144775390625, y se obtuvo con 15 iteraciones.
```

Segundo ejemplo: $f(x) = e^{x} - 3$ en el intervalo $[-1, 3]$, con $\epsilon = 10^{-10}$.

```python
def f(x):
    return np.exp(x) - 3

a = -1
b = 3
max_iter = 100
epsilon = 1e-10
x0 = a

for i in range(max_iter):
    a0 = a
    b0 = b
    xm = (a+b)/2
    if f(a)*f(xm)<0:
        b = xm
    elif f(xm)*f(b)<0:
        a = xm
    else:
        print(f"La raíz es: {xm}")
        break

    e = abs(xm - x0)
    x0 = xm

    print(f"{i+1}.- a={round(a0,4)}, b={round(b0,4)}, xm={round(xm,4)}, f(a)={round(f(a0),4)}, f(b)={round(f(b0),4)}, f(xm)={round(f(xm),4)}, e={round(e,4)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xm}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- a=-1, b=3, xm=1.0, f(a)=-2.6321, f(b)=17.0855, f(xm)=-0.2817, e=2.0
2.- a=1.0, b=3, xm=2.0, f(a)=-0.2817, f(b)=17.0855, f(xm)=4.3891, e=1.0
3.- a=1.0, b=2.0, xm=1.5, f(a)=-0.2817, f(b)=4.3891, f(xm)=1.4817, e=0.5
4.- a=1.0, b=1.5, xm=1.25, f(a)=-0.2817, f(b)=1.4817, f(xm)=0.4903, e=0.25
5.- a=1.0, b=1.25, xm=1.125, f(a)=-0.2817, f(b)=0.4903, f(xm)=0.0802, e=0.125
6.- a=1.0, b=1.125, xm=1.0625, f(a)=-0.2817, f(b)=0.0802, f(xm)=-0.1064, e=0.0625
7.- a=1.0625, b=1.125, xm=1.0938, f(a)=-0.1064, f(b)=0.0802, f(xm)=-0.0146, e=0.0312
8.- a=1.0938, b=1.125, xm=1.1094, f(a)=-0.0146, f(b)=0.0802, f(xm)=0.0325, e=0.0156
9.- a=1.0938, b=1.1094, xm=1.1016, f(a)=-0.0146, f(b)=0.0325, f(xm)=0.0089, e=0.0078
10.- a=1.0938, b=1.1016, xm=1.0977, f(a)=-0.0146, f(b)=0.0089, f(xm)=-0.0029, e=0.0039
11.- a=1.0977, b=1.1016, xm=1.0996, f(a)=-0.0029, f(b)=0.0089, f(xm)=0.003, e=0.002
12.- a=1.0977, b=1.0996, xm=1.0986, f(a)=-0.0029, f(b)=0.003, f(xm)=0.0001, e=0.001
13.- a=1.0977, b=1.0986, xm=1.0981, f(a)=-0.0029, f(b)=0.0001, f(xm)=-0.0014, e=0.0005
14.- a=1.0981, b=1.0986, xm=1.0984, f(a)=-0.0014, f(b)=0.0001, f(xm)=-0.0007, e=0.0002
15.- a=1.0984, b=1.0986, xm=1.0985, f(a)=-0.0007, f(b)=0.0001, f(xm)=-0.0003, e=0.0001
16.- a=1.0985, b=1.0986, xm=1.0986, f(a)=-0.0003, f(b)=0.0001, f(xm)=-0.0001, e=0.0001
17.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0001, f(b)=0.0001, f(xm)=-0.0, e=0.0
18.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0001, f(xm)=0.0, e=0.0
19.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
20.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
21.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
22.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
23.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
24.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
25.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
26.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
27.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
28.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
29.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
30.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
31.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
32.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
33.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
34.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=0.0, e=0.0
35.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
36.- a=1.0986, b=1.0986, xm=1.0986, f(a)=-0.0, f(b)=0.0, f(xm)=-0.0, e=0.0
La raíz aproximada es: 1.098612288653385, y se obtuvo con 36 iteraciones.
```

---
number: 4
title: "Método de la regla falsa (interpolación lineal)"
description: "Programación del método de la regla falsa con los mismos ejemplos que la bisección."
---
Es similar a la bisección, pero en lugar de dividir el intervalo ciegamente a la mitad, traza una línea recta (secante) entre los puntos $(a, f(a))$ y $(b, f(b))$ para estimar dónde cruza el eje $x$. Con frecuencia esto acelera la convergencia, como en el primer ejemplo (4 iteraciones contra 15 de la bisección), pero no siempre: en el segundo, un extremo del intervalo queda fijo y se necesitan 58 iteraciones, contra 36 de la bisección.

**Ecuación:**
$$ x_r = b - \frac{f(b)(a - b)}{f(a) - f(b)} $$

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
    xr = b - (f(b)*(a-b))/(f(a) - f(b))
    if f(a)*f(xr)<0:
        b = xr
    elif f(xr)*f(b)<0:
        a = xr
    else:
        print(f"La raíz es: {xr}")
        break

    e = abs(xr - x0)
    x0 = xr

    print(f"{i+1}.- a={round(a0,4)}, b={round(b0,4)}, xr={round(xr,4)}, f(a)={round(f(a0),4)}, f(b)={round(f(b0),4)}, f(xr)={round(f(xr),4)}, e={round(e,4)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xr}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- a=0.5, b=0.7, xr=0.5687, f(a)=0.1065, f(b)=-0.2034, f(xr)=-0.0025, e=0.0687
2.- a=0.5, b=0.5687, xr=0.5672, f(a)=0.1065, f(b)=-0.0025, f(xr)=-0.0, e=0.0016
3.- a=0.5, b=0.5672, xr=0.5671, f(a)=0.1065, f(b)=-0.0, f(xr)=-0.0, e=0.0
4.- a=0.5, b=0.5671, xr=0.5671, f(a)=0.1065, f(b)=-0.0, f(xr)=-0.0, e=0.0
La raíz aproximada es: 0.5671432933640765, y se obtuvo con 4 iteraciones.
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
    xr = b - (f(b)*(a-b))/(f(a) - f(b))
    if f(a)*f(xr)<0:
        b = xr
    elif f(xr)*f(b)<0:
        a = xr
    else:
        print(f"La raíz es: {xr}")
        break

    e = abs(xr - x0)
    x0 = xr

    print(f"{i+1}.- a={round(a0,4)}, b={round(b0,4)}, xr={round(xr,4)}, f(a)={round(f(a0),4)}, f(b)={round(f(b0),4)}, f(xr)={round(f(xr),4)}, e={round(e,4)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xr}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- a=-1, b=3, xr=-0.466, f(a)=-2.6321, f(b)=17.0855, f(xr)=-2.3725, e=0.534
2.- a=-0.466, b=3, xr=-0.0434, f(a)=-2.3725, f(b)=17.0855, f(xr)=-2.0425, e=0.4226
3.- a=-0.0434, b=3, xr=0.2816, f(a)=-2.0425, f(b)=17.0855, f(xr)=-1.6748, e=0.325
4.- a=0.2816, b=3, xr=0.5242, f(a)=-1.6748, f(b)=17.0855, f(xr)=-1.3108, e=0.2427
5.- a=0.5242, b=3, xr=0.7006, f(a)=-1.3108, f(b)=17.0855, f(xr)=-0.9849, e=0.1764
6.- a=0.7006, b=3, xr=0.826, f(a)=-0.9849, f(b)=17.0855, f(xr)=-0.7159, e=0.1253
7.- a=0.826, b=3, xr=0.9134, f(a)=-0.7159, f(b)=17.0855, f(xr)=-0.5072, e=0.0874
8.- a=0.9134, b=3, xr=0.9736, f(a)=-0.5072, f(b)=17.0855, f(xr)=-0.3526, e=0.0602
9.- a=0.9736, b=3, xr=1.0145, f(a)=-0.3526, f(b)=17.0855, f(xr)=-0.2419, e=0.041
10.- a=1.0145, b=3, xr=1.0423, f(a)=-0.2419, f(b)=17.0855, f(xr)=-0.1644, e=0.0277
11.- a=1.0423, b=3, xr=1.0609, f(a)=-0.1644, f(b)=17.0855, f(xr)=-0.111, e=0.0187
12.- a=1.0609, b=3, xr=1.0734, f(a)=-0.111, f(b)=17.0855, f(xr)=-0.0746, e=0.0125
13.- a=1.0734, b=3, xr=1.0818, f(a)=-0.0746, f(b)=17.0855, f(xr)=-0.05, e=0.0084
14.- a=1.0818, b=3, xr=1.0874, f(a)=-0.05, f(b)=17.0855, f(xr)=-0.0334, e=0.0056
15.- a=1.0874, b=3, xr=1.0911, f(a)=-0.0334, f(b)=17.0855, f(xr)=-0.0223, e=0.0037
16.- a=1.0911, b=3, xr=1.0936, f(a)=-0.0223, f(b)=17.0855, f(xr)=-0.0149, e=0.0025
17.- a=1.0936, b=3, xr=1.0953, f(a)=-0.0149, f(b)=17.0855, f(xr)=-0.0099, e=0.0017
18.- a=1.0953, b=3, xr=1.0964, f(a)=-0.0099, f(b)=17.0855, f(xr)=-0.0066, e=0.0011
19.- a=1.0964, b=3, xr=1.0971, f(a)=-0.0066, f(b)=17.0855, f(xr)=-0.0044, e=0.0007
20.- a=1.0971, b=3, xr=1.0976, f(a)=-0.0044, f(b)=17.0855, f(xr)=-0.0029, e=0.0005
21.- a=1.0976, b=3, xr=1.098, f(a)=-0.0029, f(b)=17.0855, f(xr)=-0.002, e=0.0003
22.- a=1.098, b=3, xr=1.0982, f(a)=-0.002, f(b)=17.0855, f(xr)=-0.0013, e=0.0002
23.- a=1.0982, b=3, xr=1.0983, f(a)=-0.0013, f(b)=17.0855, f(xr)=-0.0009, e=0.0001
24.- a=1.0983, b=3, xr=1.0984, f(a)=-0.0009, f(b)=17.0855, f(xr)=-0.0006, e=0.0001
25.- a=1.0984, b=3, xr=1.0985, f(a)=-0.0006, f(b)=17.0855, f(xr)=-0.0004, e=0.0001
26.- a=1.0985, b=3, xr=1.0985, f(a)=-0.0004, f(b)=17.0855, f(xr)=-0.0003, e=0.0
27.- a=1.0985, b=3, xr=1.0986, f(a)=-0.0003, f(b)=17.0855, f(xr)=-0.0002, e=0.0
28.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0002, f(b)=17.0855, f(xr)=-0.0001, e=0.0
29.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0001, f(b)=17.0855, f(xr)=-0.0001, e=0.0
30.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0001, f(b)=17.0855, f(xr)=-0.0001, e=0.0
31.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0001, f(b)=17.0855, f(xr)=-0.0, e=0.0
32.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
33.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
34.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
35.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
36.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
37.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
38.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
39.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
40.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
41.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
42.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
43.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
44.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
45.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
46.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
47.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
48.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
49.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
50.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
51.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
52.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
53.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
54.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
55.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
56.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
57.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
58.- a=1.0986, b=3, xr=1.0986, f(a)=-0.0, f(b)=17.0855, f(xr)=-0.0, e=0.0
La raíz aproximada es: 1.0986122884742089, y se obtuvo con 58 iteraciones.
```

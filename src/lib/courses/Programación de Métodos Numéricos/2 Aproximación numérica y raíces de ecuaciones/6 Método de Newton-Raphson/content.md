---
number: 6
title: "Método de Newton-Raphson"
description: "Programación del método de Newton-Raphson con derivadas obtenidas en SymPy, incluida una raíz compleja."
---
Es uno de los métodos abiertos más robustos y eficientes. Utiliza la derivada de la función $f'(x)$ para trazar rectas tangentes que apuntan rápidamente hacia la raíz real.

**Ecuación:**
$$ x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)} $$

Para evitar calcular derivadas a mano, combinaremos este método con la librería `sympy` vista en la Clase 1.

```python
import numpy as np
import sympy as sp
import matplotlib.pyplot as plt

x = sp.symbols('x') #Variable simbólica

f_sym = sp.exp(-x) - x
f_sym_d = f_sym.diff(x)

max_iter = 100
epsilon = 1e-10
x0 = 0.5

for i in range(max_iter):
    xi = sp.N(x0 - f_sym.subs(x, x0)/f_sym_d.subs(x, x0))

    e = abs(xi - x0)
    x0 = xi

    print(f"{i+1}.- x{i+1} = {round(xi,5)}, e={round(e,5)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xi}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- x1 = 0.56631, e=0.06631
2.- x2 = 0.56714, e=0.00083
3.- x3 = 0.56714, e=0.0
4.- x4 = 0.56714, e=0.0
La raíz aproximada es: 0.567143290409784, y se obtuvo con 4 iteraciones.
```

Segundo ejemplo: la misma función del método del punto fijo, $f(x) = x^2 - 2x - 3$, con $x_0 = 2.236$ y $\epsilon = 0.3$, para comparar ambos métodos.

```python
f_sym = x**2 - 2*x - 3
f_sym_d = f_sym.diff(x)

max_iter = 100
epsilon = 0.3
x0 = 2.236

for i in range(max_iter):
    xi = sp.N(x0 - f_sym.subs(x, x0)/f_sym_d.subs(x, x0))

    e = abs(xi - x0)
    x0 = xi

    print(f"{i+1}.- x{i+1} = {round(xi,5)}, e={round(e,5)}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {xi}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- x1 = 3.23612, e=1.00012
2.- x2 = 3.01247, e=0.22366
La raíz aproximada es: 3.01246668027557, y se obtuvo con 2 iteraciones.
```

Tercer ejemplo: $f(x) = x^2 + 1$ no tiene raíces reales, como se observa en su gráfica. Si se parte de un valor inicial complejo, el método converge a una de sus raíces complejas.

```python
def f(x):
    return x**2 + 1

# Graficamos la función para ubicar la raíz visualmente (donde cruza el eje x)
x_vals = np.linspace(-2, 2, 100)
y_vals = f(x_vals)

plt.figure(figsize=(6,4))
plt.plot(x_vals, y_vals, label='$f(x) = x^2 + 1$', color='blue')
plt.axhline(0, color='black', lw=1) # Eje x
plt.grid(True)
plt.legend()
plt.title("Visualización de la función y su raíz")
plt.xlabel("x")
plt.ylabel("f(x)")
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Método de Newton-Raphson](/course-images/programacion-de-metodos-numericos/clase-2/6/figura_1.png)

</div>

```python
f_sym = x**2 + 1
f_sym_d = f_sym.diff(x)

max_iter = 100
epsilon = 1e-10
x0 = 1+2j

for i in range(max_iter):
    xi = sp.N(x0 - f_sym.subs(x, x0)/f_sym_d.subs(x, x0))

    e = abs(xi - x0)
    x0 = xi

    print(f"{i+1}.- x{i+1} = {xi}, e={e}")
    if e < epsilon:
        break

print(f"La raíz aproximada es: {round(xi,4)}, y se obtuvo con {i+1} iteraciones.")
```

```output
1.- x1 = 0.4 + 1.2*I, e=1.00000000000000
2.- x2 = 0.075 + 0.975*I, e=0.395284707521047
3.- x3 = -0.00171568627450981 + 0.997303921568627*I, e=0.0798921863382678
4.- x4 = 4.64184626547418e-6 + 1.00000216049066*I, e=0.00320000345679369
5.- x5 = 1.002868300129e-11 + 0.999999999991561*I, e=0.00000512000000000271
6.- x6 = -8.4636783e-23 + 1.0*I, e=1.31072178324781E-11
La raíz aproximada es: 1.0*I, y se obtuvo con 6 iteraciones.
```

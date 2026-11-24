---
number: 2
title: "Interpolación polinomial de Lagrange"
description: "Construcción del polinomio interpolante de Lagrange con SymPy."
---
El polinomio interpolante de Lagrange se define como una combinación lineal:
$$ 
f_n(x) = \sum_{i=0}^{n} L_i(x) f(x_i) 
$$ 
Donde las funciones base $L_i(x)$ se definen como el producto:
$$ L_i(x) = \prod_{j=0, j \neq i}^{n} \frac{x - x_j}{x_i - x_j} $$

Primer ejemplo, con datos de la función $f(x) = x^2$:

```python
import numpy as np
import sympy as sp

x_sym = sp.Symbol('x') #Variable simbólica

#Sólo con datos numéricos
x_datos = np.array([1,2,3,4,5])
y_datos = np.array([1,4,9,16,25])

n = len(x_datos) - 1
p_L = 0

for i in range(n+1):
    L_i = 1
    for j in range(n+1):
        if j!=i:
            L_i = L_i*(x_sym - x_datos[j])/(x_datos[i] - x_datos[j])
    p_L = p_L + L_i*y_datos[i]

p_x = p_L.simplify()
p_num = sp.lambdify(x_sym, p_x, 'numpy')
p_x
```

<div class="nb-salida nb-salida-mate">

$$
x^{2}
$$

</div>

Segundo ejemplo, con los datos tabulados de la función de prueba $f(x) = \cos(x) + e^{-x}$:

```python
#Definición de una función simbólica de prueba
f_sym = sp.cos(x_sym) + sp.exp(-x_sym)

#Convertir la función simbólica en una función numérica
f_num = sp.lambdify(x_sym, f_sym, 'numpy')

# Generar una tabulación de n+1 puntos
x_datos = np.array([1, 1.5, 2, 2.5, 3])
y_datos = f_num(x_datos)

print("Datos tabulados:")
for x_val, y_val in zip(x_datos, y_datos):
    print(f"x = {round(x_val, 4)} | f(x) = {round(y_val, 4)}")
    
n = len(x_datos) - 1
p_L = 0

for i in range(n+1):
    L_i = 1
    for j in range(n+1):
        if j!=i:
            L_i = L_i*(x_sym - x_datos[j])/(x_datos[i] - x_datos[j])
    p_L = p_L + L_i*y_datos[i]

p_x = p_L.simplify()
p_num = sp.lambdify(x_sym, p_x, 'numpy')
p_x
```

```output
Datos tabulados:
x = 1.0 | f(x) = 0.9082
x = 1.5 | f(x) = 0.2939
x = 2.0 | f(x) = -0.2808
x = 2.5 | f(x) = -0.7191
x = 3.0 | f(x) = -0.9402
```

<div class="nb-salida nb-salida-mate">

$$
- 0.0107519870857127 x^{4} + 0.204325751489817 x^{3} - 0.692355119082048 x^{2} - 0.380928397246986 x + 1.78789149896452
$$

</div>

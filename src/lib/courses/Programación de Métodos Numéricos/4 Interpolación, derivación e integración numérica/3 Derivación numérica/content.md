---
number: 3
title: "Derivación numérica vía polinomio interpolante"
description: "Derivada del polinomio interpolante y comparación con el valor real."
---
Aprovechando que poseemos el polinomio interpolante continuo obtenido analíticamente con SymPy, podemos obtener la derivada numérica en cualquier punto evaluando la derivada exacta del polinomio $P'(x)$.

Primero se construye el polinomio interpolante de los datos tabulados, como en la sección de interpolación:

```python
import numpy as np
import sympy as sp

x_sym = sp.Symbol('x') #Variable simbólica

#Función de prueba y datos tabulados (los mismos de la sección de interpolación)
f_sym = sp.cos(x_sym) + sp.exp(-x_sym)
f_num = sp.lambdify(x_sym, f_sym, 'numpy')
x_datos = np.array([1, 1.5, 2, 2.5, 3])
y_datos = f_num(x_datos)

#Polinomio interpolante de Lagrange
n = len(x_datos) - 1
p_L = 0

for i in range(n+1):
    L_i = 1
    for j in range(n+1):
        if j!=i:
            L_i = L_i*(x_sym - x_datos[j])/(x_datos[i] - x_datos[j])
    p_L = p_L + L_i*y_datos[i]

p_x = p_L.simplify()
p_x
```

<div class="nb-salida nb-salida-mate">

$$
- 0.0107519870857127 x^{4} + 0.204325751489817 x^{3} - 0.692355119082048 x^{2} - 0.380928397246986 x + 1.78789149896452
$$

</div>

```python
d_p_x = sp.diff(p_x)
d_p_x_num = sp.lambdify(x_sym, d_p_x, 'numpy')
x_d = 2.15

#Comparación del valor real y el aproximado
v_r_d = sp.lambdify(x_sym,sp.diff(f_sym, x_sym),'numpy')(x_d)
print(f"Valor real de f'(x) = {v_r_d}")
v_a_d = d_p_x_num(x_d)
print(f"Valor aproximado p'(x) = {v_a_d}")
print(f"El error es: {abs(v_r_d - v_a_d)}")
```

```output
Valor real de f'(x) = -0.9533829485719947
Valor aproximado p'(x) = -0.9519971691266434
El error es: 0.0013857794453512318
```

---
number: 1
title: "Función analítica y tabulación"
description: "Tabulación de una función simbólica para emular un conjunto de mediciones."
---
## Objetivo de la clase
Estudiar y programar la **Interpolación Polinomial de Lagrange** empleando cálculo simbólico (`sympy`), realizar **Derivación Numérica** obteniendo la derivada analítica del polinomio interpolante evaluada en el punto deseado, y aplicar los métodos clásicos de **Integración Numérica** (Trapecial, Simpson 1/3 y Simpson 3/8).

> Cada sección de esta clase es independiente: para reproducirla, copia sus celdas en un cuaderno nuevo (Jupyter o Colab) y ejecútalas en orden.

Para desarrollar los métodos, partiremos de una función analítica conocida, la cual tabularemos para emular un conjunto de mediciones discretas.

```python
import numpy as np
import sympy as sp

#Definición de la variable simbólica
x_sym = sp.Symbol('x')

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
```

```output
Datos tabulados:
x = 1.0 | f(x) = 0.9082
x = 1.5 | f(x) = 0.2939
x = 2.0 | f(x) = -0.2808
x = 2.5 | f(x) = -0.7191
x = 3.0 | f(x) = -0.9402
```

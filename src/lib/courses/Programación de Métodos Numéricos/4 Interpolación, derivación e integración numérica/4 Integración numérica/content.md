---
number: 4
title: "Integración numérica"
description: "Reglas trapecial, Simpson 1/3 y Simpson 3/8 compuestas, comparadas con el valor exacto."
---
A continuación, implementaremos las tres reglas cerradas clásicas basadas en los polinomios de aproximación estudiados:

1. **Regla Trapecial Compuesta** (Polinomio de grado 1):
   $$ 
   \int_{x_0}^{x_n} f(x)dx \approx \frac{h}{2} \left[ y_0 + y_n + 2\sum_{i=1}^{n-1} y_i \right] 
   $$ 
2. **Regla de Simpson 1/3 Compuesta** (Polinomio de grado 2, requiere $n$ par):
   $$ 
   \int_{x_0}^{x_n} f(x)dx \approx \frac{h}{3} \left[ y_0 + y_n + 4\sum y_{impares} + 2\sum y_{pares} \right] 
   $$ 
3. **Regla de Simpson 3/8 Compuesta** (Polinomio de grado 3, requiere $n$ múltiplo de 3):
   $$ 
   \int_{x_0}^{x_n} f(x)dx \approx \frac{3h}{8} \left[ y_0 + y_n + 2\sum y_{mult.tres} + 3\sum y_{restantes} \right] 
   $$

```python
import numpy as np
import sympy as sp

x_sym = sp.Symbol('x') #Variable simbólica

#Generación de datos
n = 6000
a = 1
b = 7

h = (b-a)/n

#Definición de una función simbólica de prueba
f_sym = x_sym + sp.cos(x_sym)

#Convertir la función simbólica en una función numérica
f_num = sp.lambdify(x_sym, f_sym, 'numpy')

# Generar una tabulación de n+1 puntos
x_datos = np.linspace(a, b, n+1)
y_datos = f_num(x_datos)

#Integración trapecial
def trapecial(x_v, y_v):
    n_v = len(x_v) - 1 #Número de subintervalos de la tabulación
    h_v = x_v[1] - x_v[0]
    s = 0
    for i in range(1,n_v):
        s = s + y_v[i]
    T = (h_v/2)*(y_v[0] + y_v[n_v] + 2*s)
    return T

print(f"Trapecial = {trapecial(x_datos, y_datos)}")

#Integración Simpson 1/3 (n par)
def simpson13(x_v, y_v):
    n_v = len(x_v) - 1
    h_v = x_v[1] - x_v[0]
    s1 = 0 #Para las ys impares
    s2 = 0 #Para las ys pares
    for i in range(1,n_v):
        if i%2==0:
            s2 = s2 + y_v[i]
        else:
            s1 = s1 + y_v[i]
    S13 = (h_v/3)*(y_v[0] + y_v[n_v] + 4*s1 + 2*s2)
    return S13

print(f"Simpson 1/3 = {simpson13(x_datos, y_datos)}")

#Integración Simpson 3/8 (n múltiplo de 3)
def simpson38(x_v, y_v):
    n_v = len(x_v) - 1
    h_v = x_v[1] - x_v[0]
    s1 = 0
    s3 = 0
    for i in range(1,n_v):
        if i%3==0:
            s3 = s3 + y_v[i]
        else:
            s1 = s1 + y_v[i]
    S38 = (3*h_v/8)*(y_v[0] + y_v[n_v] + 2*s3 + 3*s1)
    return S38

print(f"Simpson 3/8 = {simpson38(x_datos, y_datos)}")

#Valor exacto, para comparar
print(f"Valor exacto = {float(sp.integrate(f_sym, (x_sym, a, b)))}")
```

```output
Trapecial = 23.81551562928203
Simpson 1/3 = 23.815515613908236
Simpson 3/8 = 23.815515613908257
Valor exacto = 23.815515613910893
```

## Aplicación y Comparación de las Reglas
Evaluaremos la integral $\int_{0}^{1.2} (\cos(x) + e^{-x}) dx$ utilizando diferentes densidades de tabulación.

```python
#Límites de integración y función de prueba
a = 0
b = 1.2
f_sym = sp.cos(x_sym) + sp.exp(-x_sym)
f_num = sp.lambdify(x_sym, f_sym, 'numpy')

#Valor exacto de la integral, para comparar
exacto = float(sp.integrate(f_sym, (x_sym, a, b)))
print(f"Valor exacto = {exacto}")

#Diferentes densidades de tabulación (n múltiplo de 6, para poder aplicar las tres reglas)
for n in [6, 12, 120, 1200]:
    x_datos = np.linspace(a, b, n+1)
    y_datos = f_num(x_datos)
    T = trapecial(x_datos, y_datos)
    S13 = simpson13(x_datos, y_datos)
    S38 = simpson38(x_datos, y_datos)
    print(f"\nn = {n}")
    print(f"  Trapecial   = {T:.12f}, error = {abs(exacto - T):.2e}")
    print(f"  Simpson 1/3 = {S13:.12f}, error = {abs(exacto - S13):.2e}")
    print(f"  Simpson 3/8 = {S38:.12f}, error = {abs(exacto - S38):.2e}")
```

```output
Valor exacto = 1.630844874055024

n = 6
  Trapecial   = 1.630063805132, error = 7.81e-04
  Simpson 1/3 = 1.630859380616, error = 1.45e-05
  Simpson 3/8 = 1.630877538209, error = 3.27e-05

n = 12
  Trapecial   = 1.630650286459, error = 1.95e-04
  Simpson 1/3 = 1.630845780235, error = 9.06e-07
  Simpson 3/8 = 1.630846913316, error = 2.04e-06

n = 120
  Trapecial   = 1.630842930422, error = 1.94e-06
  Simpson 1/3 = 1.630844874146, error = 9.06e-11
  Simpson 3/8 = 1.630844874259, error = 2.04e-10

n = 1200
  Trapecial   = 1.630844854619, error = 1.94e-08
  Simpson 1/3 = 1.630844874055, error = 9.10e-15
  Simpson 3/8 = 1.630844874055, error = 2.00e-14
```

Con pocos puntos en la tabulación las diferencias entre las reglas son más notorias. Por ejemplo, para $\displaystyle\int_{2}^{14} \left(4.2\ln x - \cos x\right) dx$ con $n = 6$:

```python
#Generación de datos
n = 6
a = 2
b = 14

h = (b-a)/n

#Definición de una función simbólica de prueba
f_sym =  4.2*sp.log(x_sym) - sp.cos(x_sym)

#Convertir la función simbólica en una función numérica
f_num = sp.lambdify(x_sym, f_sym, 'numpy')

# Generar una tabulación de n+1 puntos
x_datos = np.linspace(a, b, n+1)
y_datos = f_num(x_datos)

print(f"Trapecial = {trapecial(x_datos, y_datos)}")
print(f"Simpson 1/3 = {simpson13(x_datos, y_datos)}")
print(f"Simpson 3/8 = {simpson38(x_datos, y_datos)}")
print(f"Valor exacto = {float(sp.integrate(f_sym, (x_sym, a, b)))}")
```

```output
Trapecial = 98.32094220220935
Simpson 1/3 = 98.81127935721715
Simpson 3/8 = 98.5986933854344
Valor exacto = 98.87282473580449
```

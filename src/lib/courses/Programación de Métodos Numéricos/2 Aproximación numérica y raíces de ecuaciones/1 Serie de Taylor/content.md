---
number: 1
title: "Serie de Taylor"
description: "Polinomio de Taylor de una función calculado con SymPy y su evaluación en un punto."
---
## Objetivo de la clase
Aplicar los conceptos básicos de programación en Python y las librerías matemáticas (`numpy` y `sympy`) introducidas en la clase anterior, para programar los métodos numéricos fundamentales en la aproximación de funciones y la búsqueda de raíces de ecuaciones no lineales.

> Cada sección de esta clase es independiente: para reproducirla, copia sus celdas en un cuaderno nuevo (Jupyter o Colab) y ejecútalas en orden.

La serie de Taylor permite aproximar una función continua y derivable alrededor de un punto $a$ mediante un polinomio. Es fundamental en ingeniería para linealizar y simplificar modelos matemáticos complejos.

**Ecuación:**

$$ p(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k.$$
$$ f(x) \approx f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x-a)^n $$

A continuación, utilizaremos el cálculo simbólico (`sympy`) para generar esta serie automáticamente.

```python
import sympy as sp
import numpy as np
import matplotlib.pyplot as plt

# Definición de la variable simbólica x, y datos del problema
x = sp.symbols('x')
f_sym = sp.cos(x) #Función
a = np.pi/2
n = 3 #Grado del polinomio
x_val = 1

p = 0
for k in range(n+1):
    p = p + (f_sym.diff(x,k).subs(x, a)/sp.factorial(k))*(x-a)**k

print("Para la función f(x):")
display(f_sym)

print(f"El polinomio p(x) en el entorno del punto a = {a} es:")
display(sp.expand(p))

print(f"p({x_val}) = {p.subs(x, x_val)}")
```

```output
Para la función f(x):
```

<div class="nb-salida nb-salida-mate">

$$
\cos{\left(x \right)}
$$

</div>

```output
El polinomio p(x) en el entorno del punto a = 1.5707963267948966 es:
```

<div class="nb-salida nb-salida-mate">

$$
0.166666666666667 x^{3} - 0.785398163397448 x^{2} + 0.23370055013617 x + 0.92483222928865
$$

</div>

```output
p(1) = 0.539801282694039
```

Segundo ejemplo, con $f(x) = 5e^{x} - 4\ln x$ alrededor del mismo punto:

```python
# Definición de la variable simbólica x, y datos del problema
x = sp.symbols('x')
f_sym = 5*sp.exp(x) - 4*sp.log(x) #Función
a = np.pi/2
n = 3 #Grado del polinomio

p = 0
for k in range(n+1):
    p = p + (f_sym.diff(x,k).subs(x, a)/sp.factorial(k))*(x-a)**k

print("Para la función f(x):")
display(f_sym)

print(f"El polinomio p(x) en el entorno del punto a = {a} es:")
display(sp.expand(p))

print(f"p({x_val}) = {p.subs(x, x_val)}")
```

```output
Para la función f(x):
```

<div class="nb-salida nb-salida-mate">

$$
5 e^{x} - 4 \log{\left(x \right)}
$$

</div>

```output
El polinomio p(x) en el entorno del punto a = 1.5707963267948966 es:
```

<div class="nb-salida nb-salida-mate">

$$
3.664714783517 x^{3} - 4.43279864054629 x^{2} + 8.30499159223702 x + 5.93445297297603
$$

</div>

```output
p(1) = 13.4713607081838
```

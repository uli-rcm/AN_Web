---
number: 4
title: "Gráficas y cálculo simbólico"
description: "Gráficas con Matplotlib y cálculo simbólico con SymPy: álgebra, derivadas, límites y matrices."
---
## Gráficas de funciones

Se puede utilizar la librería matplotlib, que permite graficar fácilmente. A continuación se muestran dos ejemplos de cómo se emplea dicha librería, e inclusive para almacenar la figura en formato .pdf.

```python
import matplotlib.pyplot as plt
import numpy as np

plt.rcParams.update({'font.size': 12})
```

```python
fig3 = plt.figure()

# Configurar parámetros generales de las gráficas
plt.rcParams.update({'font.size': 10})
plt.rcParams["figure.figsize"] = (6,4) #Tamaño de las figuras; si se necesita, puede declararse antes de cada figura

a = 0
b = 5
n = 10
x = np.linspace(a,b,n+1)
f1 = x**2
f2 = 2*x
f3 = np.exp(x) + np.arctan(x)
f4 = np.sin(x)

#Agregar nombres a las series y color
plt.plot(x,f1, label="$x^2$", lw=2, marker="*", color="#3274FA")
plt.plot(x,f2, label="$2x$", lw=1, marker=".", color="magenta")
plt.plot(x,f3, label="$e^x + atan(x)$", lw=0.25, linestyle="--", marker="*", color="blue")
plt.plot(x,f4, label="$sin(x)$", lw=0.25, marker="*", color="green")

#Título de la gráfica
plt.title("Ejemplo de diferentes tipos de gráfica")

#Etiquetas de los ejes
plt.xlabel("x")
plt.ylabel("f(x)")

#Mostrar etiquetas de los datos
plt.legend(loc="upper center", bbox_to_anchor=(0.5, -0.15), fancybox=True, shadow=True, ncol=3)
plt.grid()

#Guardar la figura en un archivo PDF (antes de mostrarla)
fig3.savefig("figura3.pdf", dpi=200, bbox_inches='tight')

plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Gráficas y cálculo simbólico](/course-images/programacion-de-metodos-numericos/clase-1/4/figura_1.png)

</div>

## Cálculo simbólico con SymPy
Para realizar cálculos matemáticos de manera analítica, podemos utilizar la librería **SymPy**. Esta herramienta es un estándar muy potente para resolver problemas numéricos y facilitar la configuración de simulaciones complejas en ingeniería y matemáticas mediante el álgebra simbólica.

```python
import sympy as sp

# Definición de variables simbólicas
x, y = sp.symbols('x y')

# Operaciones algebraicas
expr = (x + 2)**2
print("Expresión original:", expr)
print("Expresión expandida:", sp.expand(expr))

# Resolución de ecuaciones: ecuación original
soluciones = sp.solve(expr, x)
print(f"Soluciones de {expr} = 0:", soluciones)

# Derivación analítica
derivada = sp.diff(sp.sin(x) * sp.exp(x), x)
print("Derivada de sin(x)*e^x:", derivada)

# Integración analítica
integral = sp.integrate(3*x**2, x)
print("Integral de 3x^2:", integral)

display(expr)
display(derivada)

# Integral definida: resultado exacto y su valor numérico
integral_def = sp.integrate(x + 5*sp.cos(x), (x, -5, 10))
display(integral_def)
sp.N(integral_def)
```

```output
Expresión original: (x + 2)**2
Expresión expandida: x**2 + 4*x + 4
Soluciones de (x + 2)**2 = 0: [-2]
Derivada de sin(x)*e^x: exp(x)*sin(x) + exp(x)*cos(x)
Integral de 3x^2: x**3
```

<div class="nb-salida nb-salida-mate">

$$
\left(x + 2\right)^{2}
$$

</div>

<div class="nb-salida nb-salida-mate">

$$
e^{x} \sin{\left(x \right)} + e^{x} \cos{\left(x \right)}
$$

</div>

<div class="nb-salida nb-salida-mate">

$$
5 \sin{\left(5 \right)} + 5 \sin{\left(10 \right)} + \frac{75}{2}
$$

</div>

<div class="nb-salida nb-salida-mate">

$$
29.9852730722375
$$

</div>

### SymPy Avanzado (Límites y Matrices)
Además del álgebra básica y cálculo, SymPy es muy útil para operar con límites y álgebra lineal (matrices), lo cual es fundamental para plantear modelos de dinámica multicuerpo o cinemática.

```python
import sympy as sp
x, theta = sp.symbols('x theta')

# Límites
limite_expr = sp.limit(sp.sin(x)/x, x, 0)
print("Límite de sin(x)/x cuando x->0:", limite_expr)

# Matrices y Álgebra Lineal
matriz_rotacion = sp.Matrix([
    [sp.cos(theta), -sp.sin(theta)],
    [sp.sin(theta), sp.cos(theta)]
])
print("\nMatriz de rotación bidimensional:")
display(matriz_rotacion)
print("\nDeterminante de la matriz:")
display(matriz_rotacion.det())
print("\nDeterminante simplificado:", sp.simplify(matriz_rotacion.det()))
```

```output
Límite de sin(x)/x cuando x->0: 1

Matriz de rotación bidimensional:
```

<div class="nb-salida nb-salida-mate">

$$
\left[\begin{matrix}\cos{\left(\theta \right)} & - \sin{\left(\theta \right)}\\\sin{\left(\theta \right)} & \cos{\left(\theta \right)}\end{matrix}\right]
$$

</div>

```output

Determinante de la matriz:
```

<div class="nb-salida nb-salida-mate">

$$
\sin^{2}{\left(\theta \right)} + \cos^{2}{\left(\theta \right)}
$$

</div>

```output

Determinante simplificado: 1
```

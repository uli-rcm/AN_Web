---
number: 2
title: "Búsqueda de raíces: definición del problema"
description: "Función de prueba f(x) = e^(−x) − x y su gráfica para ubicar la raíz."
---
Para los siguientes métodos, buscaremos la raíz de la ecuación $f(x) = 0$. 
Definiremos una función genérica muy común, cuya raíz no puede expresarse con funciones elementales: $f(x) = e^{-x} - x$.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return np.exp(-x) - x

# Graficamos la función para ubicar la raíz visualmente (donde cruza el eje x)
x_vals = np.linspace(0, 1.5, 100)
y_vals = f(x_vals)

plt.figure(figsize=(6,4))
plt.plot(x_vals, y_vals, label='$f(x) = e^{-x} - x$', color='blue')
plt.axhline(0, color='black', lw=1) # Eje x
plt.grid(True)
plt.legend()
plt.title("Visualización de la función y su raíz")
plt.xlabel("x")
plt.ylabel("f(x)")
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Búsqueda de raíces: definición del problema](/course-images/programacion-de-metodos-numericos/clase-2/2/figura_1.png)

</div>

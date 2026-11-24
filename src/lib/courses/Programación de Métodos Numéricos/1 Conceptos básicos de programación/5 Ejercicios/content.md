---
number: 5
title: "Ejercicios de la clase 1"
description: "Ejercicios de programación básica, SymPy y gráficas, incluida una figura de Hamid Naderi Yeganeh."
---
## Ejercicios A

1. Imprima los primeros 100 números pares positivos.
2. Genere los primeros 100 términos de la sucesión 1, 4, 9, 16, ...
3. Imprima los primeros 100 números naturales, indicando si se trata de un número par o de uno impar.
4. Imprima los primeros 100 términos de la sucesión de Fibonacci.
5. Imprima los primeros 100 números primos.
6. Utilice `sympy` para expandir la expresión algebraica $(x + y)^3$.
7. Utilice `sympy` para calcular la derivada de $f(x) = \ln(x) + x^2$ y la integral de $f(x) = \cos(x)$.
8. **Funciones:** Crea una función que reciba el tiempo $t$, y devuelva la posición de un vehículo asumiendo aceleración constante $a$, velocidad inicial $v_0$ y posición inicial $x_0$ (la función requiere de tres parámetros $t$, $v_0$ y $x_0$).
9. **Gráficas:** Grafica la respuesta oscilatoria de una suspensión amortiguada: $z(t) = e^{-0.5t} \cos(2\pi t)$ en el intervalo $t \in [0, 5]$.
10. **SymPy:** Utiliza SymPy para calcular la matriz inversa de la matriz de rotación definida anteriormente.

## Ejercicios B

A continuación, se muestra un ejemplo de una figura generada por Hamid Naderi Yeganeh. Escoja una de las figuras que se encuentran en la carpeta "Yeganeh", a excepción de *yeganeh_1*, y tomando como base este ejemplo, genere el código para graficar dicha figura.

```python
import numpy as np
import matplotlib.pyplot as plt

def dibujar_circulo(r, xc, yc):
    theta = np.linspace(0, 2*np.pi, 400)
    x = r * np.cos(theta) + xc
    y = r * np.sin(theta) + yc
    plt.plot(x, y)

plt.figure(figsize=(20,20))

num_circulos = 9830
for k in range(num_circulos):
    xc = (np.sin(np.pi*k/20000))**12*((1/2)*(np.cos(31*np.pi*k/10000))**16*np.sin(6*np.pi*k/10000)+(1/6)*(np.sin(31*np.pi*k/10000))**20) + 3*k/20000 + (np.cos(31*np.pi*k/10000))**6*np.sin((np.pi/2)*((k-10000)/10000)**7-np.pi/5)
    yc = (-9/4)*(np.cos(31*np.pi*k/10000))**6*np.cos(np.pi/2*((k-10000)/10000)**7-np.pi/5)*(2/3+(np.sin(np.pi*k/20000)*np.sin(3*np.pi*k/20000))**6) + (3/4)*(np.cos(3*np.pi*(k-10000)/100000))**10*(np.cos(9*np.pi*(k-10000)/100000))**10*(np.cos(36*np.pi*(k-10000)/100000))**14 + (7/10)*((k-10000)/10000)**2
    radio = (np.sin(np.pi*k/20000))**10*((1/4)*(np.cos(31*np.pi*k/10000+25*np.pi/32))**20+(1/20)*np.cos(31*np.pi*k/10000)**2) + (1/30)*(3/2-np.cos(62*np.pi*k/10000)**2)
    dibujar_circulo(radio, xc, yc)

plt.gca().set_aspect("equal", "box")
#Guardar la figura antes de mostrarla (después de plt.show() se guardaría en blanco)
plt.savefig("Pajaro.png", dpi=300)
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejercicios de la clase 1](/course-images/programacion-de-metodos-numericos/clase-1/5/figura_1.png)

</div>

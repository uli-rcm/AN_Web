---
number: 7
title: "Ejemplo: atractor de Lorenz"
description: "Simulación del atractor de Lorenz con RK4 vectorial y sensibilidad a las condiciones iniciales."
---
## Ejemplos con gráfica (RK4 vectorial)
Para graficar la solución es necesario **almacenar todos los puntos** $(t_i, \vec{x}_i)$ y no sólo el último. Para no repetir el código en cada ejemplo, encapsulamos RK4 vectorial en una función que regresa:

* `t`: vector con los instantes $t_0, t_1, \dots, t_n$.
* `x`: matriz de $(n+1) \times$ (número de estados), donde el renglón $i$ es $\vec{x}_i^{\,T}$. Así, la columna `x[:,0]` es $x_1(t)$, la columna `x[:,1]` es $x_2(t)$, etc.

```python
import numpy as np
import matplotlib.pyplot as plt

def rk4_vectorial(f, t0, x0, tn, h):
    n = int(np.round((tn-t0)/h,0))
    t = np.linspace(t0, tn, n+1)
    x = np.zeros((n+1, len(x0)))
    x[0,:] = x0
    
    for i in range(n):
        k1 = h*f(t[i], x[i,:])
        k2 = h*f(t[i] + (1/2)*h, x[i,:] + (1/2)*k1)
        k3 = h*f(t[i] + (1/2)*h, x[i,:] + (1/2)*k2)
        k4 = h*f(t[i] + h, x[i,:] + k3)
        x[i+1,:] = x[i,:] + (1/6)*(k1 + 2*k2 + 2*k3 + k4)
    
    return t, x
```

### Ejemplo 1: Atractor de Lorenz

En 1963, el meteorólogo **Edward N. Lorenz** (MIT) publicó un modelo muy simplificado de la **convección atmosférica**: una capa de fluido calentada por abajo y enfriada por arriba (convección de Rayleigh-Bénard). Al reducir las ecuaciones de la dinámica de fluidos a sólo tres variables, encontró que, a pesar de ser un sistema **determinista** (sin ningún elemento aleatorio), sus soluciones son **no periódicas** y extremadamente **sensibles a las condiciones iniciales**: dos trayectorias que inician muy cerca una de la otra terminan separándose por completo. Este fenómeno se conoce popularmente como **efecto mariposa** y el trabajo de Lorenz es considerado uno de los puntos de partida de la teoría del caos.

Las ecuaciones de Lorenz, escritas con la notación de variables de estado, son:

$$
\begin{aligned}
\dot{x}_1 &= \sigma\,(x_2 - x_1) \\
\dot{x}_2 &= x_1\,(\rho - x_3) - x_2 \\
\dot{x}_3 &= x_1\,x_2 - \beta\,x_3
\end{aligned}
$$

donde, de forma aproximada, $x_1$ es proporcional a la intensidad del movimiento convectivo, $x_2$ a la diferencia de temperatura entre las corrientes ascendente y descendente, y $x_3$ a la distorsión del perfil vertical de temperatura. Los parámetros son $\sigma$ (número de Prandtl), $\rho$ (número de Rayleigh normalizado) y $\beta$ (relacionado con la geometría de la celda de convección). Con los valores clásicos

$$ \sigma = 10, \qquad \rho = 28, \qquad \beta = \frac{8}{3} $$

el sistema es caótico: la trayectoria permanece acotada, nunca se repite y gira alrededor de los dos puntos de equilibrio no triviales

$$ C_{\pm} = \left(\pm\sqrt{\beta(\rho - 1)},\ \pm\sqrt{\beta(\rho - 1)},\ \rho - 1\right) $$

dibujando la figura con forma de "alas de mariposa" conocida como **atractor de Lorenz**. Resolveremos el sistema con $\vec{x}_0 = [1,\ 2,\ 3]^T$, $t \in [0, 40]$ y $h = 0.01$.

**Para consultar más:**
* [Atractor de Lorenz (Wikipedia en español)](https://es.wikipedia.org/wiki/Atractor_de_Lorenz) y [Lorenz system (Wikipedia en inglés, más completa)](https://en.wikipedia.org/wiki/Lorenz_system).
* Artículo original: E. N. Lorenz (1963). *Deterministic Nonperiodic Flow*. Journal of the Atmospheric Sciences, 20(2), 130–141. [doi:10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2](https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2)
* S. H. Strogatz, *Nonlinear Dynamics and Chaos*, Cap. 9 "Lorenz Equations".

```python
#Atractor de Lorenz
sigma = 10
rho = 28
beta = 8/3

def f_lorenz(t,x):
    x1 = x[0]
    x2 = x[1]
    x3 = x[2]
    return np.array([sigma*(x2 - x1), x1*(rho - x3) - x2, x1*x2 - beta*x3])

#Datos del problema
h = 0.01
t0 = 0
x0 = np.array([1.0, 2.0, 3.0])
tn = 40

t, x = rk4_vectorial(f_lorenz, t0, x0, tn, h)
print(f"Se calcularon {len(t)-1} pasos. Estado final: x({tn}) = {x[-1,:]}^T")

#Puntos de equilibrio no triviales
c = np.sqrt(beta*(rho - 1))

#Gráfica tridimensional (espacio de estados)
fig1 = plt.figure(figsize=(7,6))
ax = fig1.add_subplot(projection='3d')
ax.plot(x[:,0], x[:,1], x[:,2], lw=0.5, color="#1f6fb4")
ax.scatter([c, -c], [c, -c], [rho-1, rho-1], color="#c4560f", s=30, label="Equilibrios $C_\\pm$")
ax.set_xlabel("$x_1$")
ax.set_ylabel("$x_2$")
ax.set_zlabel("$x_3$")
ax.set_title("Atractor de Lorenz")
ax.legend()

#Gráficas de los estados
fig2, axs = plt.subplots(3, 1, figsize=(8,6), sharex=True)
for j in range(3):
    axs[j].plot(t, x[:,j], lw=0.8, color="#1f6fb4")
    axs[j].set_ylabel(f"$x_{j+1}$")
    axs[j].grid()
axs[0].set_title("Estados del sistema de Lorenz")
axs[2].set_xlabel("t")
plt.show()
```

```output
Se calcularon 4000 pasos. Estado final: x(40) = [11.84933963 10.87078331 32.38904302]^T
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejemplo: atractor de Lorenz](/course-images/programacion-de-metodos-numericos/clase-5/7/figura_1.png)

</div>

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejemplo: atractor de Lorenz](/course-images/programacion-de-metodos-numericos/clase-5/7/figura_2.png)

</div>

**Sensibilidad a las condiciones iniciales.** Repetimos la simulación modificando sólo la primera condición inicial en $10^{-6}$. Al principio ambas soluciones son indistinguibles, pero la diferencia crece exponencialmente hasta que las trayectorias ya no tienen relación entre sí.

```python
#Segunda simulación con una perturbación muy pequeña en la condición inicial
x0_p = x0 + np.array([1e-6, 0, 0])
t, x_p = rk4_vectorial(f_lorenz, t0, x0_p, tn, h)

dif = np.linalg.norm(x - x_p, axis=1) #Distancia entre ambas trayectorias en cada instante

fig3, axs = plt.subplots(2, 1, figsize=(8,5), sharex=True)
axs[0].plot(t, x[:,0], lw=0.8, color="#1f6fb4", label="$\\vec{x}_0 = [1,\\ 2,\\ 3]^T$")
axs[0].plot(t, x_p[:,0], lw=0.8, color="#c4560f", linestyle="--", label="$\\vec{x}_0 = [1+10^{-6},\\ 2,\\ 3]^T$")
axs[0].set_ylabel("$x_1$")
axs[0].legend(loc="upper left", fontsize=8)
axs[0].grid()
axs[1].semilogy(t, dif, lw=0.8, color="#1f6fb4")
axs[1].set_ylabel("$\\|\\vec{x} - \\vec{x}_p\\|$")
axs[1].set_xlabel("t")
axs[1].grid()
axs[0].set_title("Efecto mariposa")
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejemplo: atractor de Lorenz](/course-images/programacion-de-metodos-numericos/clase-5/7/figura_3.png)

</div>

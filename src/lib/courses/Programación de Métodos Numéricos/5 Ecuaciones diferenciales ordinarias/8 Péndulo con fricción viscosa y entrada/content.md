---
number: 8
title: "Ejemplo: péndulo con fricción viscosa y entrada"
description: "Simulación de un péndulo no lineal con fricción viscosa y un par de entrada tipo escalón."
---
## Ejemplo 2: Péndulo con fricción viscosa y entrada

Considere un péndulo formado por una masa puntual $m$ en el extremo de una barra rígida de longitud $l$ y masa despreciable, que gira alrededor de un pivote. En el pivote existe **fricción viscosa**, es decir, un par que se opone al movimiento y es proporcional a la velocidad angular ($b\,\dot{\theta}$), y además se aplica un **par de entrada** $\tau(t)$ (por ejemplo, el de un motor). Aplicando la segunda ley de Newton para rotación ($\sum \tau = I\ddot{\theta}$, con $I = m l^2$) se obtiene:

$$ m l^2\,\ddot{\theta} + b\,\dot{\theta} + m g l \sin\theta = \tau(t) $$

donde $\theta$ es el ángulo medido desde la vertical hacia abajo. Debido al término $\sin\theta$, la ecuación es **no lineal** y, con fricción y entrada, en general no tiene solución analítica; de ahí la utilidad de los métodos numéricos. Con el cambio de variables $x_1 = \theta$, $x_2 = \dot{\theta}$:

$$
\dot{\vec{x}} =
\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} =
\begin{bmatrix} x_2 \\ \dfrac{1}{m l^2}\left(\tau(t) - b\,x_2 - m g l \sin x_1\right) \end{bmatrix}
$$

Si el par de entrada es constante, $\tau(t) = \tau_0$, los puntos de equilibrio cumplen $x_2 = 0$ y $\sin x_1 = \dfrac{\tau_0}{mgl}$, es decir, el péndulo se queda en reposo en

$$ \theta_{eq} = \arcsin\left(\frac{\tau_0}{m g l}\right), \qquad \text{siempre que } |\tau_0| \le m g l $$

**Datos de la simulación:**

| Parámetro | Valor |
|:---|:---|
| Masa | $m = 5$ kg |
| Longitud | $l = 3$ m |
| Gravedad | $g = 9.78$ m/s² |
| Coeficiente de fricción viscosa | $b = 15$ N·m·s/rad |
| Condición inicial | $\theta(0) = \pi/4$ rad, $\dot{\theta}(0) = 0$ rad/s |
| Entrada (escalón) | $\tau(t) = 0$ para $t < 20$ s; $\tau(t) = 60$ N·m para $t \ge 20$ s |
| Simulación | $t \in [0, 80]$ s, $h = 0.01$ s |

Así, durante los primeros 20 s el péndulo oscila libremente y la fricción lo lleva al reposo en $\theta = 0$; después, el par de entrada lo desplaza y lo lleva a un nuevo equilibrio en $\theta_{eq}$.

**Para consultar más:**
* R. Tedrake, *Underactuated Robotics* (MIT), [Cap. 2: The Simple Pendulum](https://underactuated.mit.edu/pend.html): usa exactamente este modelo, con fricción viscosa $b$ y par de entrada $u$.
* [Péndulo simple (Wikipedia en español)](https://es.wikipedia.org/wiki/P%C3%A9ndulo_simple) (caso sin fricción ni entrada) y [Pendulum (mechanics) (Wikipedia en inglés)](https://en.wikipedia.org/wiki/Pendulum_(mechanics)).
* H. K. Khalil, *Nonlinear Systems*, 3a. ed., Sec. 1.2.1 "Pendulum Equation".

Se utiliza la función `rk4_vectorial` del ejemplo del atractor de Lorenz:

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

```python
#Péndulo con fricción viscosa y entrada
m = 5      #kg
l = 3      #m
g = 9.78   #m/s^2
b = 15     #N·m·s/rad

#Entrada: escalón de par
tau0 = 60       #N·m
t_escalon = 20  #s
def tau(t):
    return tau0*(t >= t_escalon)

def f_pendulo(t,x):
    x1 = x[0]
    x2 = x[1]
    return np.array([x2, (1/(m*l**2))*(tau(t) - b*x2 - m*g*l*np.sin(x1))])

#Datos del problema
h = 0.01
t0 = 0
x0 = np.array([np.pi/4, 0.0])
tn = 80

t, x = rk4_vectorial(f_pendulo, t0, x0, tn, h)

theta_eq = np.arcsin(tau0/(m*g*l))
print(f"Ángulo de equilibrio teórico: {theta_eq:.6f} rad ({np.degrees(theta_eq):.2f}°)")
print(f"Ángulo final simulado:        {x[-1,0]:.6f} rad ({np.degrees(x[-1,0]):.2f}°)")

#Gráficas de los estados y de la entrada
fig4, axs = plt.subplots(3, 1, figsize=(8,7), sharex=True)
axs[0].plot(t, x[:,0], lw=1, color="#1f6fb4", label="$\\theta(t)$")
axs[0].axhline(theta_eq, color="#c4560f", lw=1, linestyle="--", label="$\\theta_{eq}$")
axs[0].set_ylabel("$x_1 = \\theta$ [rad]")
axs[0].legend(loc="upper right")
axs[1].plot(t, x[:,1], lw=1, color="#1f6fb4")
axs[1].set_ylabel("$x_2 = \\dot{\\theta}$ [rad/s]")
axs[2].plot(t, tau(t), lw=1, color="#1f6fb4")
axs[2].set_ylabel("$\\tau(t)$ [N·m]")
axs[2].set_xlabel("t [s]")
for a in axs:
    a.grid()
axs[0].set_title("Péndulo con fricción viscosa y entrada")

#Plano de fase
fig5 = plt.figure(figsize=(6,5))
plt.plot(x[:,0], x[:,1], lw=0.8, color="#1f6fb4")
plt.plot(x[0,0], x[0,1], "o", color="#1f6fb4", label="Condición inicial")
plt.plot(theta_eq, 0, "s", color="#c4560f", label="$(\\theta_{eq},\\ 0)$")
plt.xlabel("$x_1 = \\theta$ [rad]")
plt.ylabel("$x_2 = \\dot{\\theta}$ [rad/s]")
plt.title("Plano de fase del péndulo")
plt.legend()
plt.grid()
plt.show()
```

```output
Ángulo de equilibrio teórico: 0.421356 rad (24.14°)
Ángulo final simulado:        0.421370 rad (24.14°)
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejemplo: péndulo con fricción viscosa y entrada](/course-images/programacion-de-metodos-numericos/clase-5/8/figura_1.png)

</div>

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Ejemplo: péndulo con fricción viscosa y entrada](/course-images/programacion-de-metodos-numericos/clase-5/8/figura_2.png)

</div>

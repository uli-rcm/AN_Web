---
number: 7
title: "Método de Newton-Raphson multivariable"
description: "Solución de sistemas de ecuaciones no lineales: cinemática inversa de un robot e intersección de curvas."
---
El método de Newton-Raphson multivariable resuelve sistemas de ecuaciones no lineales $\vec{f}(\vec{x}) = \vec{0}$ con la expresión de recurrencia

$$
\vec{x}_{i+1} = \vec{x}_i - J^{-1}(\vec{x}_i)\,\vec{f}(\vec{x}_i),
$$

donde $J$ es la matriz jacobiana de $\vec{f}$. Las iteraciones se detienen cuando $\varepsilon_a = \lVert \vec{x}_{i+1} - \vec{x}_i \rVert_\infty < \varepsilon_s$.

## Ejemplo 1: cinemática inversa de un robot

Se buscan los ángulos $\theta_1$ y $\theta_2$ de un robot planar de dos grados de libertad, con eslabones de longitud $a_1 = a_2 = 1$, que llevan al efector final a la posición $(x, y) = (1.6,\ 1.1)$:

$$
\vec{f}(\theta_1, \theta_2) =
\begin{bmatrix}
a_1\cos(\theta_1) + a_2\cos(\theta_1 + \theta_2) - x \\
a_1\operatorname{sen}(\theta_1) + a_2\operatorname{sen}(\theta_1 + \theta_2) - y
\end{bmatrix}
= \vec{0}.
$$

Primero se define el sistema de forma simbólica con SymPy para obtener la matriz jacobiana y su inversa:

```python
import numpy as np
import sympy as sp

# Datos del problema
x_d = 1.6   # Posición deseada del efector final en x
y_d = 1.1   # Posición deseada del efector final en y
a1 = 1      # Longitud del primer eslabón
a2 = 1      # Longitud del segundo eslabón

# Función vectorial f(theta) = 0
theta1, theta2 = sp.symbols('theta1 theta2')
f = sp.Matrix([a1*sp.cos(theta1) + a2*sp.cos(theta1 + theta2) - x_d,
               a1*sp.sin(theta1) + a2*sp.sin(theta1 + theta2) - y_d])

# Matriz jacobiana, su determinante y su inversa (adjunta entre determinante)
J = f.jacobian([theta1, theta2])
det_J = sp.simplify(J.det())
J_inv = J.adjugate() / det_J

print("Función:")
display(f)
print("Jacobiano:")
display(J)
print("Determinante del jacobiano:")
display(det_J)
print("Jacobiano inverso:")
display(J_inv)
```

```output
Función:
```

<div class="nb-salida nb-salida-mate">

$$
\left[\begin{matrix}\cos{\left(\theta_{1} \right)} + \cos{\left(\theta_{1} + \theta_{2} \right)} - 1.6\\\sin{\left(\theta_{1} \right)} + \sin{\left(\theta_{1} + \theta_{2} \right)} - 1.1\end{matrix}\right]
$$

</div>

```output
Jacobiano:
```

<div class="nb-salida nb-salida-mate">

$$
\left[\begin{matrix}- \sin{\left(\theta_{1} \right)} - \sin{\left(\theta_{1} + \theta_{2} \right)} & - \sin{\left(\theta_{1} + \theta_{2} \right)}\\\cos{\left(\theta_{1} \right)} + \cos{\left(\theta_{1} + \theta_{2} \right)} & \cos{\left(\theta_{1} + \theta_{2} \right)}\end{matrix}\right]
$$

</div>

```output
Determinante del jacobiano:
```

<div class="nb-salida nb-salida-mate">

$$
\sin{\left(\theta_{2} \right)}
$$

</div>

```output
Jacobiano inverso:
```

<div class="nb-salida nb-salida-mate">

$$
\left[\begin{matrix}\frac{\cos{\left(\theta_{1} + \theta_{2} \right)}}{\sin{\left(\theta_{2} \right)}} & \frac{\sin{\left(\theta_{1} + \theta_{2} \right)}}{\sin{\left(\theta_{2} \right)}}\\\frac{- \cos{\left(\theta_{1} \right)} - \cos{\left(\theta_{1} + \theta_{2} \right)}}{\sin{\left(\theta_{2} \right)}} & \frac{- \sin{\left(\theta_{1} \right)} - \sin{\left(\theta_{1} + \theta_{2} \right)}}{\sin{\left(\theta_{2} \right)}}\end{matrix}\right]
$$

</div>

El determinante del jacobiano es $\operatorname{sen}(\theta_2)$: el método no se puede aplicar cuando $\theta_2 = 0$ o $\theta_2 = \pi$ (brazo extendido o plegado), porque $J$ es singular.

Con `lambdify` se convierten las expresiones simbólicas en funciones numéricas y se programan las iteraciones, partiendo de $\vec{\theta}_0 = [0.2 \ \ 0.6]^T$ y con $\varepsilon_s = 10^{-5}$:

```python
# Funciones numéricas a partir de las expresiones simbólicas
f_num = sp.lambdify((theta1, theta2), f, 'numpy')
J_inv_num = sp.lambdify((theta1, theta2), J_inv, 'numpy')

def newton_raphson_robot(theta0, tol=1e-5, max_iter=10):
    """Iteraciones theta_{i+1} = theta_i - J^{-1}(theta_i) f(theta_i), con la norma infinito."""
    theta = np.array(theta0, dtype=float).reshape(2, 1)   # Vector columna
    f1, f2 = f_num(*theta.ravel()).ravel()
    print(f"{'i':>2} {'theta1':>10} {'theta2':>10} {'f1':>10} {'f2':>10} {'error':>9}")
    print(f"{0:>2} {theta[0, 0]:10.6f} {theta[1, 0]:10.6f} {f1:10.2e} {f2:10.2e} {'-':>9}")
    for i in range(1, max_iter + 1):
        theta_nuevo = theta - J_inv_num(*theta.ravel()) @ f_num(*theta.ravel())
        error = np.max(np.abs(theta_nuevo - theta))   # Norma infinito
        theta = theta_nuevo
        f1, f2 = f_num(*theta.ravel()).ravel()
        print(f"{i:>2} {theta[0, 0]:10.6f} {theta[1, 0]:10.6f} {f1:10.2e} {f2:10.2e} {error:9.2e}")
        if error < tol:
            break
    return theta.ravel()

theta_abajo = newton_raphson_robot([0.2, 0.6])
print(f"\nSolución (codo abajo): theta1 = {theta_abajo[0]:.6f} rad ({np.degrees(theta_abajo[0]):.2f}°),"
      f" theta2 = {theta_abajo[1]:.6f} rad ({np.degrees(theta_abajo[1]):.2f}°)")
```

```output
 i     theta1     theta2         f1         f2     error
 0   0.200000   0.600000   7.68e-02  -1.84e-01         -
 1   0.339003   0.529524  -1.10e-02  -4.08e-03  1.39e-01
 2   0.359179   0.486200  -3.66e-04  -2.72e-04  4.33e-02
 3   0.360134   0.484306  -7.20e-07  -4.90e-07  1.89e-03
 4   0.360136   0.484302  -2.63e-12  -1.81e-12  3.63e-06

Solución (codo abajo): theta1 = 0.360136 rad (20.63°), theta2 = 0.484302 rad (27.75°)
```

El sistema tiene una segunda solución (codo arriba). El método llega a ella si se parte de otro valor inicial, por ejemplo $\vec{\theta}_0 = [0.8 \ \ {-0.6}]^T$:

```python
theta_arriba = newton_raphson_robot([0.8, -0.6])
print(f"\nSolución (codo arriba): theta1 = {theta_arriba[0]:.6f} rad ({np.degrees(theta_arriba[0]):.2f}°),"
      f" theta2 = {theta_arriba[1]:.6f} rad ({np.degrees(theta_arriba[1]):.2f}°)")
```

```output
 i     theta1     theta2         f1         f2     error
 0   0.800000  -0.600000   7.68e-02  -1.84e-01         -
 1   0.868526  -0.529524  -1.10e-02  -4.08e-03  7.05e-02
 2   0.845379  -0.486200  -3.66e-04  -2.72e-04  4.33e-02
 3   0.844440  -0.484306  -7.20e-07  -4.90e-07  1.89e-03
 4   0.844439  -0.484302  -2.63e-12  -1.81e-12  3.63e-06

Solución (codo arriba): theta1 = 0.844439 rad (48.38°), theta2 = -0.484302 rad (-27.75°)
```

Gráfica de las dos configuraciones del robot que alcanzan la posición deseada:

```python
import matplotlib.pyplot as plt

def posiciones(theta):
    """Coordenadas de la base, el codo y el efector final del robot."""
    t1, t2 = theta
    codo = [a1*np.cos(t1), a1*np.sin(t1)]
    efector = [codo[0] + a2*np.cos(t1 + t2), codo[1] + a2*np.sin(t1 + t2)]
    return np.array([[0, 0], codo, efector])

fig, ax = plt.subplots(figsize=(6, 5))
for theta, color, estilo, nombre in [(theta_abajo, 'tab:blue', '-', 'Codo abajo'),
                                     (theta_arriba, 'tab:red', '--', 'Codo arriba')]:
    p = posiciones(theta)
    ax.plot(p[:, 0], p[:, 1], estilo, color=color, linewidth=3, marker='o', label=nombre)
ax.plot(x_d, y_d, 'k*', markersize=14, label='Posición deseada')
ax.set_xlabel('x')
ax.set_ylabel('y')
ax.set_title('Cinemática inversa del robot de dos grados de libertad')
ax.set_aspect('equal')
ax.grid(True)
ax.legend()
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Método de Newton-Raphson multivariable](/course-images/programacion-de-metodos-numericos/clase-2/7/figura_1.png)

</div>

Como comprobación, se resuelve el mismo sistema con la función `fsolve` de SciPy, que es el equivalente en Python de `FindRoot` de Mathematica:

```python
from scipy.optimize import fsolve

def f_robot(theta):
    t1, t2 = theta
    return [a1*np.cos(t1) + a2*np.cos(t1 + t2) - x_d,
            a1*np.sin(t1) + a2*np.sin(t1 + t2) - y_d]

sol = fsolve(f_robot, [0.2, 0.6])
residuo = f_robot(sol)
print(f"fsolve: theta1 = {sol[0]:.6f} rad, theta2 = {sol[1]:.6f} rad")
print(f"Residuo: f1 = {residuo[0]:.2e}, f2 = {residuo[1]:.2e}")
```

```output
fsolve: theta1 = 0.360136 rad, theta2 = 0.484302 rad
Residuo: f1 = -4.00e-15, f2 = -2.44e-15
```

## Ejemplo 2: intersección de curvas

Se busca la intersección de las curvas $y = e^{-x}$ y $y = x^2$, es decir, la solución del sistema

$$
\vec{f}(x, y) =
\begin{bmatrix}
e^{-x} - y \\
x^2 - y
\end{bmatrix}
= \vec{0},
\qquad
J(x, y) =
\begin{bmatrix}
-e^{-x} & -1 \\
2x & -1
\end{bmatrix}.
$$

En la práctica no se calcula $J^{-1}$: en cada iteración se resuelve el sistema lineal $J(\vec{x}_i)\,\Delta\vec{x}_i = -\vec{f}(\vec{x}_i)$ con `np.linalg.solve` y se actualiza $\vec{x}_{i+1} = \vec{x}_i + \Delta\vec{x}_i$. La siguiente función sirve para cualquier sistema, si se le dan $\vec{f}$ y $J$ como funciones de Python:

```python
import numpy as np

def newton_raphson(f, J, x0, tol=1e-5, max_iter=20):
    """Newton-Raphson multivariable: resuelve J(x_i) dx = -f(x_i) y actualiza x_{i+1} = x_i + dx."""
    x = np.array(x0, dtype=float)
    print(f"{'i':>2} {'x':>10} {'y':>10} {'error':>9}")
    print(f"{0:>2} {x[0]:10.6f} {x[1]:10.6f} {'-':>9}")
    for i in range(1, max_iter + 1):
        dx = np.linalg.solve(J(x), -f(x))
        x = x + dx
        error = np.max(np.abs(dx))   # Norma infinito
        print(f"{i:>2} {x[0]:10.6f} {x[1]:10.6f} {error:9.2e}")
        if error < tol:
            return x
    print("No se alcanzó la tolerancia en el número máximo de iteraciones")
    return x

# Sistema f(x, y) = 0 y su matriz jacobiana
def f_curvas(v):
    x, y = v
    return np.array([np.exp(-x) - y, x**2 - y])

def J_curvas(v):
    x, y = v
    return np.array([[-np.exp(-x), -1.0],
                     [2*x, -1.0]])

punto = newton_raphson(f_curvas, J_curvas, [0.5, 0.5])
print(f"\nIntersección: ({punto[0]:.6f}, {punto[1]:.6f})")
print(f"Comprobación: e^(-x) = {np.exp(-punto[0]):.6f}, x^2 = {punto[0]**2:.6f}")
```

```output
 i          x          y     error
 0   0.500000   0.500000         -
 1   0.721926   0.471926  2.22e-01
 2   0.703601   0.494718  2.28e-02
 3   0.703467   0.494866  1.48e-04
 4   0.703467   0.494866  7.89e-09

Intersección: (0.703467, 0.494866)
Comprobación: e^(-x) = 0.494866, x^2 = 0.494866
```

```python
import matplotlib.pyplot as plt

x = np.linspace(-1.2, 1.8, 300)
plt.plot(x, np.exp(-x), label='$y = e^{-x}$')
plt.plot(x, x**2, label='$y = x^2$')
plt.plot(punto[0], punto[1], 'ko', label=f'Intersección ({punto[0]:.4f}, {punto[1]:.4f})')
plt.xlabel('x')
plt.ylabel('y')
plt.title('Intersección de curvas con Newton-Raphson multivariable')
plt.grid(True)
plt.legend()
plt.show()
```

<div class="nb-salida nb-salida-figura">

![Gráfica generada por el código: Método de Newton-Raphson multivariable](/course-images/programacion-de-metodos-numericos/clase-2/7/figura_2.png)

</div>

---
number: 8
title: "Método de Newton-Raphson multivariable"
description: "Método de Newton-Raphson para sistemas de ecuaciones no lineales: cinemática inversa de un robot e intersección de curvas."
---
## Motivación

### Sistemas de ecuaciones no lineales en ingeniería

La mayor parte de los sistemas de ecuaciones que surgen en la ingeniería son no lineales. Por ejemplo, al calcular la cinemática inversa de un robot manipulador de dos grados de libertad, es decir, los ángulos de las articulaciones que llevan al efector final a una posición deseada.

![Robot manipulador planar de dos grados de libertad](/course-images/analisis-numerico/tema-2/8/robot.png)

La posición del efector final está dada por la cinemática directa del robot [4]:

$$
\begin{aligned}
x &= a_1\cos(\theta_1) + a_2\cos(\theta_1 + \theta_2), \\
y &= a_1\operatorname{sen}(\theta_1) + a_2\operatorname{sen}(\theta_1 + \theta_2).
\end{aligned}
$$

Si se fija una posición $(x,y)$, se obtiene un sistema de ecuaciones no lineales para $\theta_1$ y $\theta_2$ (problema de cinemática inversa).

## Newton-Raphson multivariable

### Método de Newton-Raphson multivariable

Se parte de un sistema de ecuaciones de la forma $\vec{f}(\vec{x})=\vec{0}$ y de una aproximación inicial $\vec{x}_0$.

La expresión de recurrencia del método es [2, cap. 10], [3, cap. 6]:

$$
\boxed{\vec{x}_{i+1} = \vec{x}_i - J^{-1}(\vec{x}_i)\,\vec{f}(\vec{x}_i),}
$$

donde $J(\vec{x})$ es la matriz jacobiana de $\vec{f}(\vec{x})$ y $J^{-1}(\vec{x})$ es su inversa:

$$
J(\vec{x})
=
\begin{bmatrix}
\frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \dots & \frac{\partial f_1}{\partial x_n} \\
\frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \dots & \frac{\partial f_2}{\partial x_n} \\
\vdots & \vdots & \ddots & \vdots \\
\frac{\partial f_n}{\partial x_1} & \frac{\partial f_n}{\partial x_2} & \dots & \frac{\partial f_n}{\partial x_n}
\end{bmatrix}.
$$

Es la generalización del método de Newton-Raphson de una variable, $x_{i+1} = x_i - \dfrac{f(x_i)}{f'(x_i)}$: la derivada $f'(x_i)$ se sustituye por la matriz jacobiana y la división, por la multiplicación por su inversa.

### Implementación y criterio de paro

- El método requiere que $J(\vec{x}_i)$ sea no singular, es decir, $\det(J(\vec{x}_i)) \neq 0$.
- En la práctica no se calcula $J^{-1}$: se resuelve el sistema lineal $J(\vec{x}_i)\,\Delta\vec{x}_i = -\vec{f}(\vec{x}_i)$ y se actualiza $\vec{x}_{i+1} = \vec{x}_i + \Delta\vec{x}_i$ [2, cap. 10]. Para sistemas de $2 \times 2$, $J^{-1}$ se obtiene fácilmente, como en los ejemplos.
- Las iteraciones se detienen cuando

  $$
  \varepsilon_a = \lVert \vec{x}_{i+1} - \vec{x}_i \rVert_\infty = \max_{k} \left| x_{k,i+1} - x_{k,i} \right| < \varepsilon_s.
  $$

- Si $\vec{x}_0$ está suficientemente cerca de la solución y $J$ es no singular en ella, la convergencia es cuadrática [2, cap. 10].

## Ejemplo 1: robot de dos grados de libertad

### Planteamiento

Como primer paso es necesario expresar el sistema en la forma $\vec{f}(\vec{x}) = \vec{0}$, lo cual se logra al pasar todos los términos al mismo miembro de cada ecuación:

$$
\begin{aligned}
f_1(\theta_1,\theta_2) &= a_1\cos(\theta_1) + a_2\cos(\theta_1 + \theta_2) - x = 0, \\
f_2(\theta_1,\theta_2) &= a_1\operatorname{sen}(\theta_1) + a_2\operatorname{sen}(\theta_1 + \theta_2) - y = 0.
\end{aligned}
$$

Asimismo, el sistema se puede expresar en forma vectorial como

$$
\vec{f}(\theta_1,\theta_2) =
\begin{bmatrix}
a_1\cos(\theta_1) + a_2\cos(\theta_1 + \theta_2) - x \\
a_1\operatorname{sen}(\theta_1) + a_2\operatorname{sen}(\theta_1 + \theta_2) - y
\end{bmatrix}
=
\begin{bmatrix}
0 \\
0
\end{bmatrix}.
$$

### Valores numéricos

Para resolver el ejemplo se eligen los parámetros $a_1=a_2=1$, la posición del efector final $x=1.6$ y $y=1.1$, y el valor inicial

$$
\vec{\theta}_0
=
\begin{bmatrix}
\theta_{1,0} \\
\theta_{2,0}
\end{bmatrix}
=
\begin{bmatrix}
0.2 \\
0.6
\end{bmatrix} \text{ rad}.
$$

Con lo cual se obtiene

$$
\vec{f}(\theta_1,\theta_2) =
\begin{bmatrix}
\cos(\theta_1) + \cos(\theta_1 + \theta_2) - 1.6 \\
\operatorname{sen}(\theta_1) + \operatorname{sen}(\theta_1 + \theta_2) - 1.1
\end{bmatrix}.
$$

Como $\sqrt{x^2+y^2} \approx 1.94 < a_1 + a_2 = 2$, el punto está al alcance del robot y el sistema tiene solución.

### Matriz jacobiana

Las derivadas parciales de $\vec{f}(\theta_1,\theta_2)$ son

$$
\begin{aligned}
\frac{\partial f_1}{\partial \theta_1} &= -\operatorname{sen}(\theta_1) - \operatorname{sen}(\theta_1 + \theta_2), & \frac{\partial f_1}{\partial \theta_2} &= -\operatorname{sen}(\theta_1 + \theta_2), \\
\frac{\partial f_2}{\partial \theta_1} &= \cos(\theta_1) + \cos(\theta_1 + \theta_2), & \frac{\partial f_2}{\partial \theta_2} &= \cos(\theta_1 + \theta_2).
\end{aligned}
$$

Por lo que la matriz jacobiana es

$$
J(\theta_1,\theta_2) =
\begin{bmatrix}
-\operatorname{sen}(\theta_1) - \operatorname{sen}(\theta_1 + \theta_2) & -\operatorname{sen}(\theta_1 + \theta_2) \\
\cos(\theta_1) + \cos(\theta_1 + \theta_2) & \cos(\theta_1 + \theta_2)
\end{bmatrix},
$$

y su inversa es

$$
J^{-1}(\theta_1,\theta_2)
=
\frac{1}{\det(J(\theta_1,\theta_2))}
\begin{bmatrix}
\frac{\partial f_2}{\partial \theta_2} & - \frac{\partial f_1}{\partial \theta_2} \\
- \frac{\partial f_2}{\partial \theta_1} & \frac{\partial f_1}{\partial \theta_1}
\end{bmatrix}.
$$

### Expresión de recurrencia

El determinante de la matriz jacobiana es

$$
\det(J(\theta_1,\theta_2)) = \frac{\partial f_1}{\partial \theta_1}\frac{\partial f_2}{\partial \theta_2} - \frac{\partial f_1}{\partial \theta_2}\frac{\partial f_2}{\partial \theta_1}.
$$

Al simplificar se obtiene $\det(J) = a_1 a_2 \operatorname{sen}(\theta_2)$, que se anula cuando $\theta_2 = 0$ o $\theta_2 = \pi$ (brazo totalmente extendido o plegado): en esas configuraciones el método no se puede aplicar.

Con lo anterior ya se pueden realizar las iteraciones mediante la expresión de recurrencia

$$
\vec{\theta}_{i+1}
= \vec{\theta}_{i} - J^{-1}(\theta_{1,i},\theta_{2,i})\,\vec{f}(\theta_{1,i},\theta_{2,i}).
$$

Es evidente que la gran cantidad de cálculos involucrados se facilita mediante el uso de equipo de cómputo.

### Primera iteración

Al evaluar en $\vec{\theta}_0 = [0.2 \ \ 0.6]^T$ se obtiene

$$
\vec{f}(\vec{\theta}_0) =
\begin{bmatrix}
0.076773 \\
-0.183975
\end{bmatrix},
\qquad
J(\vec{\theta}_0) =
\begin{bmatrix}
-0.916025 & -0.717356 \\
1.676773 & 0.696707
\end{bmatrix},
\qquad
\det(J(\vec{\theta}_0)) = 0.564642.
$$

$$
J^{-1}(\vec{\theta}_0) = \frac{1}{0.564642}
\begin{bmatrix}
0.696707 & 0.717356 \\
-1.676773 & -0.916025
\end{bmatrix}
=
\begin{bmatrix}
1.233890 & 1.270461 \\
-2.969619 & -1.622311
\end{bmatrix}.
$$

$$
\vec{\theta}_1 =
\begin{bmatrix}
0.2 \\
0.6
\end{bmatrix}
-
\begin{bmatrix}
1.233890 & 1.270461 \\
-2.969619 & -1.622311
\end{bmatrix}
\begin{bmatrix}
0.076773 \\
-0.183975
\end{bmatrix}
=
\begin{bmatrix}
0.2 \\
0.6
\end{bmatrix}
-
\begin{bmatrix}
-0.139003 \\
0.070476
\end{bmatrix}
=
\begin{bmatrix}
0.339003 \\
0.529524
\end{bmatrix}.
$$

### Iteraciones

Con una tolerancia $\varepsilon_s = 1 \times 10^{-5}$ se obtienen los siguientes resultados:

| $i$ | $\theta_{1,i}$ | $\theta_{2,i}$ | $f_1(\vec{\theta}_i)$ | $f_2(\vec{\theta}_i)$ | $\varepsilon_a = \lVert \vec{\theta}_i - \vec{\theta}_{i-1} \rVert_\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.200000$ | $0.600000$ | $7.68 \times 10^{-2}$ | $-1.84 \times 10^{-1}$ | — |
| $1$ | $0.339003$ | $0.529524$ | $-1.10 \times 10^{-2}$ | $-4.08 \times 10^{-3}$ | $1.39 \times 10^{-1}$ |
| $2$ | $0.359179$ | $0.486200$ | $-3.66 \times 10^{-4}$ | $-2.72 \times 10^{-4}$ | $4.33 \times 10^{-2}$ |
| $3$ | $0.360134$ | $0.484306$ | $-7.20 \times 10^{-7}$ | $-4.90 \times 10^{-7}$ | $1.89 \times 10^{-3}$ |
| $4$ | $0.360136$ | $0.484302$ | $-2.63 \times 10^{-12}$ | $-1.81 \times 10^{-12}$ | $3.63 \times 10^{-6}$ |

Como $\varepsilon_a = 3.63 \times 10^{-6} < \varepsilon_s$ en la iteración 4, el proceso se detiene. Observe que, cerca de la solución, $\varepsilon_a$ se reduce aproximadamente al cuadrado en cada iteración (convergencia cuadrática).

### Resultado

La solución es

$$
\begin{aligned}
\theta_1 &\approx 0.360136 \text{ rad} \approx 20.63^\circ, \\
\theta_2 &\approx 0.484302 \text{ rad} \approx 27.75^\circ,
\end{aligned}
$$

con la cual $\cos(\theta_1) + \cos(\theta_1 + \theta_2) \approx 1.6$ y $\operatorname{sen}(\theta_1) + \operatorname{sen}(\theta_1 + \theta_2) \approx 1.1$ (configuración de codo abajo).

El sistema tiene una segunda solución (codo arriba). Si se parte de $\vec{\theta}_0 = [0.8 \ \ {-0.6}]^T$, el método converge a $\theta_1 \approx 0.844439$ rad ($48.38^\circ$) y $\theta_2 \approx -0.484302$ rad ($-27.75^\circ$). La solución obtenida depende del valor inicial.

![Las dos soluciones de la cinemática inversa: codo abajo y codo arriba](/course-images/analisis-numerico/tema-2/8/codos.png)

## Ejemplo 2: intersección de curvas

### Intersección entre curvas en el plano

Calcule la intersección de las curvas $y = e^{-x}$ y $y = x^2$ empleando el método de Newton-Raphson multivariable.

![Curvas y = e^(-x) y y = x^2](/course-images/analisis-numerico/tema-2/8/curvas.png)

Al graficar las curvas se observa que se cortan una sola vez, cerca del punto $(0.7,\,0.5)$, por lo que se elige el valor inicial

$$
\vec{x}_0 =
\begin{bmatrix}
x_0 \\
y_0
\end{bmatrix}
=
\begin{bmatrix}
0.5 \\
0.5
\end{bmatrix}.
$$

### Planteamiento

En el punto de intersección ambas curvas comparten las coordenadas $(x,y)$, por lo que se debe resolver el sistema

$$
\begin{aligned}
f_1(x,y) &= e^{-x} - y = 0, \\
f_2(x,y) &= x^2 - y = 0.
\end{aligned}
$$

La matriz jacobiana y su inversa son

$$
J(x,y) =
\begin{bmatrix}
-e^{-x} & -1 \\
2x & -1
\end{bmatrix},
\qquad
J^{-1}(x,y) = \frac{1}{e^{-x} + 2x}
\begin{bmatrix}
-1 & 1 \\
-2x & -e^{-x}
\end{bmatrix},
$$

ya que $\det(J(x,y)) = e^{-x} + 2x$.

La expresión de recurrencia es

$$
\begin{bmatrix}
x_{i+1} \\
y_{i+1}
\end{bmatrix}
=
\begin{bmatrix}
x_i \\
y_i
\end{bmatrix}
- J^{-1}(x_i,y_i)
\begin{bmatrix}
e^{-x_i} - y_i \\
x_i^2 - y_i
\end{bmatrix}.
$$

### Primera iteración

Al evaluar en $(x_0,y_0) = (0.5,\,0.5)$ se obtiene

$$
\vec{f}(\vec{x}_0) =
\begin{bmatrix}
e^{-0.5} - 0.5 \\
0.5^2 - 0.5
\end{bmatrix}
=
\begin{bmatrix}
0.106531 \\
-0.250000
\end{bmatrix},
\qquad
\det(J(\vec{x}_0)) = e^{-0.5} + 1 = 1.606531.
$$

$$
J^{-1}(\vec{x}_0) = \frac{1}{1.606531}
\begin{bmatrix}
-1 & 1 \\
-1 & -0.606531
\end{bmatrix}
=
\begin{bmatrix}
-0.622459 & 0.622459 \\
-0.622459 & -0.377541
\end{bmatrix}.
$$

$$
\vec{x}_1 =
\begin{bmatrix}
0.5 \\
0.5
\end{bmatrix}
-
\begin{bmatrix}
-0.622459 & 0.622459 \\
-0.622459 & -0.377541
\end{bmatrix}
\begin{bmatrix}
0.106531 \\
-0.250000
\end{bmatrix}
=
\begin{bmatrix}
0.5 \\
0.5
\end{bmatrix}
-
\begin{bmatrix}
-0.221926 \\
0.028074
\end{bmatrix}
=
\begin{bmatrix}
0.721926 \\
0.471926
\end{bmatrix}.
$$

### Iteraciones y resultado

Con una tolerancia $\varepsilon_s = 1 \times 10^{-5}$ se obtienen los siguientes resultados:

| $i$ | $x_i$ | $y_i$ | $f_1(\vec{x}_i)$ | $f_2(\vec{x}_i)$ | $\varepsilon_a = \lVert \vec{x}_i - \vec{x}_{i-1} \rVert_\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.500000$ | $0.500000$ | $1.07 \times 10^{-1}$ | $-2.50 \times 10^{-1}$ | — |
| $1$ | $0.721926$ | $0.471926$ | $1.39 \times 10^{-2}$ | $4.93 \times 10^{-2}$ | $2.22 \times 10^{-1}$ |
| $2$ | $0.703601$ | $0.494718$ | $8.21 \times 10^{-5}$ | $3.36 \times 10^{-4}$ | $2.28 \times 10^{-2}$ |
| $3$ | $0.703467$ | $0.494866$ | $4.40 \times 10^{-9}$ | $1.78 \times 10^{-8}$ | $1.48 \times 10^{-4}$ |
| $4$ | $0.703467$ | $0.494866$ | $\approx 0$ | $\approx 0$ | $7.89 \times 10^{-9}$ |

El punto de intersección es $(x,y) \approx (0.703467,\,0.494866)$. Para verificar: $e^{-0.703467} \approx 0.494867$ y $0.703467^2 \approx 0.494866$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  M. W. Spong, S. Hutchinson y M. Vidyasagar, *Robot Modeling and Control*. John Wiley & Sons, Hoboken, NJ, 2006.

---
number: 5
title: Métodos de Runge-Kutta para ODE de orden superior
description: Lorem ipsum dolor sit amet
---
## Introducción y Mapeo Vectorial

Como se estableció en la fundamentación teórica, cualquier ecuación diferencial ordinaria (EDO) de orden $n$ puede transformarse mediante manipulaciones algebraicas y la definición de variables de estado en un sistema equivalente de $n$ ecuaciones de primer orden. Su formulación matemática compacta se define como:

$$
\dot{\vec{x}} = \vec{f}(t; \vec{x})
$$

Donde $\vec{x} \in \mathbb{R}^n$ es el vector que describe el estado instantáneo del sistema, y $\vec{f}$ representa el campo vectorial dinámico dependiente de la variable independiente $t$.

Para extender los métodos de integración numérica de Runge-Kutta a sistemas acoplados o ecuaciones de orden superior, no es necesario reescribir los algoritmos desde cero. Basta con mapear formalmente las variables del espacio escalar unidimensional hacia el espacio vectorial de estados:

| Componente Escalar (1D) | Componente Vectorial ($n$-D) | Descripción Física / Matemática |
| :---: | :---: | :--- |
| $x$ | $t$ | Variable independiente (ej. tiempo o posición de la malla) |
| $y$ | $\vec{x}$ | Vector de variables de estado acopladas |
| $y'$ | $\dot{\vec{x}}$ | Vector de derivadas de primer orden (velocidades de estado) |
| $x_0$ | $t_0$ | Punto o instante de la condición inicial |
| $y_0$ | $\vec{x}_0$ | Vector de valores iniciales del sistema |

Al aplicar de forma sistemática este mapeo sobre las ecuaciones de incremento, todas las operaciones algebraicas elementales (sumas, multiplicaciones por escalares y evaluaciones de la función de pendiente) se ejecutan de manera simultánea en cada dimensión del espacio de estados.

---

## Formulación Vectorial de Runge-Kutta

### Runge-Kutta de Primer Orden (Vectorial - RK1)
Este esquema extiende el método clásico de Euler. Realiza una sola evaluación del campo vectorial por paso de integración, proyectando el estado linealmente hacia adelante utilizando la pendiente calculada estrictamente en las condiciones del nodo actual.

$$
\begin{cases}
\vec{x}_{i+1} = \vec{x}_i + \vec{k}_1 \\
\vec{k}_1 = h \, \vec{f}(t_i; \vec{x}_i)
\end{cases}
$$

### Runge-Kutta de Segundo Orden (Vectorial - RK2)
Equivalente al esquema predictor-corrector de Euler-Gauss (Método de Heun). Genera una predicción del estado completo mediante $\vec{k}_1$ para evaluar la pendiente al final del intervalo en $\vec{k}_2$, promediando vectorialmente ambos efectos.

$$
\begin{cases}
\vec{x}_{i+1} = \vec{x}_i + \frac{1}{2}(\vec{k}_1 + \vec{k}_2) \\
\vec{k}_1 = h \, \vec{f}(t_i; \vec{x}_i) \\
\vec{k}_2 = h \, \vec{f}(t_i + h; \vec{x}_i + \vec{k}_1)
\end{cases}
$$

### Runge-Kutta de Tercer Orden (Vectorial - RK3)
Muestrea de forma consecutiva tres pendientes vectoriales. Introduce una estimación refinada a la mitad del tamaño de paso $h/2$ y una tercera evaluación en el extremo final, combinándolas con coeficientes basados en la cuadratura de Simpson.

$$
\begin{cases}
\vec{x}_{i+1} = \vec{x}_i + \frac{1}{6}(\vec{k}_1 + 4\vec{k}_2 + \vec{k}_3) \\
\vec{k}_1 = h \, \vec{f}(t_i; \vec{x}_i) \\
\vec{k}_2 = h \, \vec{f}\left(t_i + \frac{1}{2}h; \vec{x}_i + \frac{1}{2}\vec{k}_1\right) \\
\vec{k}_3 = h \, \vec{f}\left(t_i + h; \vec{x}_i - \vec{k}_1 + 2\vec{k}_2\right)
\end{cases}
$$

### Runge-Kutta de Cuarto Orden (Vectorial - RK4)
Es el algoritmo estándar por excelencia en la simulación numérica de sistemas dinámicos multivariables y ecuaciones físicas complejas. Mantiene un error de truncamiento global de orden $\mathcal{O}(h^4)$ mediante cuatro evaluaciones acopladas del campo vectorial por cada iteración del lazo.

$$
\begin{cases}
\vec{x}_{i+1} = \vec{x}_i + \frac{1}{6}(\vec{k}_1 + 2\vec{k}_2 + 2\vec{k}_3 + \vec{k}_4) \\
\vec{k}_1 = h \, \vec{f}(t_i; \vec{x}_i) \\
\vec{k}_2 = h \, \vec{f}\left(t_i + \frac{1}{2}h; \vec{x}_i + \frac{1}{2}\vec{k}_1\right) \\
\vec{k}_3 = h \, \vec{f}\left(t_i + \frac{1}{2}h; \vec{x}_i + \frac{1}{2}\vec{k}_2\right) \\
\vec{k}_4 = h \, \vec{f}\left(t_i + h; \vec{x}_i + \vec{k}_3\right)
\end{cases}
$$

> **Nota Algorítmica de Implementación:** > En código, los coeficientes $\vec{k}_j$ y los estados $\vec{x}$ se estructuran como arreglos numéricos indexados (vectores de memoria). Cada evaluación de la función $\vec{f}$ recibe como argumento el vector de estado intermedio modificado y devuelve un nuevo vector con las pendientes de todas las variables, las cuales actualizan la malla en paralelo.
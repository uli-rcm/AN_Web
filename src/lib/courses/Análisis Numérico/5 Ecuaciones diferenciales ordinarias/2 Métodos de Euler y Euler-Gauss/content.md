---
number: 2
title: Métodos de Euler y Euler-Gauss
description: Lorem ipsum dolor sit amet
---
## Introducción

Los algoritmos de resolución para ecuaciones diferenciales ordinarias (EDO) se centran de forma canónica en ecuaciones de primer orden. Esto se debe a que cualquier EDO de orden $n$ puede reescribirse matemáticamente como un sistema de $n$ ecuaciones diferenciales acopladas de primer orden. 

La aproximación numérica de estos problemas genera una **solución definida en forma tabular** sobre un conjunto discreto de puntos equiespaciados mediante un tamaño de paso constante $h$. La estructura estándar de una EDO de primer orden se define como:

$$
y' = f(x, y) \quad \text{donde } y' = \frac{\mathrm{d}y}{\mathrm{d}x}
$$

Cualquier ecuación de primer orden puede ser llevada a esta formulación explícita mediante manipulaciones algebraicas, aislando por completo la primera derivada en el miembro izquierdo.

---

## Método de Euler

El método de Euler es el esquema numérico más elemental para resolver problemas de valor inicial (PVI) de primer orden. Su deducción formal surge al integrar ambos lados de la EDO en un rango infinitesimal de un solo paso, delimitado entre el nodo actual $x_0$ y el nodo consecutivo $x_1$:

$$
\int_{x_0}^{x_1} y' \mathrm{d}x = \int_{x_0}^{x_1} f(x,y) \mathrm{d}x
$$

En el miembro izquierdo, la integración de la derivada es inmediata por el Teorema Fundamental del Cálculo:

$$
y\Big|_{x_0}^{x_1} = y_1 - y_0
$$

Para resolver la integral del miembro derecho sin conocer la función analítica continua $y(x)$, el método asume la aproximación más simple: considera que la derivada de la función, $f(x,y)$, permanece **constante** a lo largo de todo el intervalo $[x_0, x_1]$, fijando su valor en el extremo inicial del paso, es decir, en el punto conocido $(x_0, y_0)$. 

Al ser tratada como una constante, sale de la integral:

$$
y_1 - y_0 \approx f(x_0,y_0) \int_{x_0}^{x_1} \mathrm{d}x \implies y_1 - y_0 = f(x_0,y_0)(x_1 - x_0)
$$

Definiendo la longitud del intervalo como el tamaño de paso $h = x_1 - x_0$, obtenemos la ecuación de actualización para el primer nodo:

$$
\begin{cases}
y_1 = y_0 + h f(x_0,y_0) \\
x_1 = x_0 + h
\end{cases}
$$



Generalizando este proceso iterativo para cualquier par de nodos consecutivos en la malla $(x_i, y_i)$, se establece la estructura global del **Método de Euler**:

$$
\begin{cases}
y_{i+1} = y_i + h f(x_i,y_i) \\
x_{i+1} = x_i + h
\end{cases}
$$

---

## Método de Euler-Gauss (Euler Modificado / Heun)

El método de Euler simple asume que la pendiente al inicio del intervalo representa fielmente la tendencia de la curva en todo el paso $h$. Esto introduce un error de truncamiento considerable si la función presenta concavidades notables.

Para corregir esta desviación, el método de **Euler-Gauss** propone una estrategia de tipo **predictor-corrector**. En lugar de asumir una pendiente constante, calcula el área de la integral derecha aproximándola mediante la **regla trapecial**, promediando las pendientes en ambos extremos del intervalo $[x_0, x_1]$:

$$
\int_{x_0}^{x_1} f(x,y) \mathrm{d}x \approx \frac{h}{2}\left[f(x_0,y_0) + f(x_1,y_1)\right]
$$

Sustituyendo esta aproximación en la ecuación integrada:

$$
y_1 - y_0 = \frac{h}{2}\left[f(x_0,y_0) + f(x_1,y_1)\right] \implies y_1 = y_0 + \frac{h}{2}\left[f(x_0,y_0) + f(x_1,y_1)\right]
$$

### El bucle predictor-corrector
El inconveniente de esta expresión es que es de carácter *implícito*: para calcular el valor corregido $y_1$ en el miembro izquierdo, se necesita evaluar $f(x_1, y_1)$ en el miembro derecho, cuyo valor de $y_1$ es precisamente la incógnita. 

Para romper esta dependencia, el método realiza dos fases lógicas:

1. **Predicción:** Se estima un valor provisional para el siguiente nodo, denotado como ${y_{i+1}}_E$, utilizando el método clásico de Euler (proyección lineal hacia adelante).
2. **Corrección:** Se utiliza el valor estimado en la predicción para calcular la pendiente en el extremo derecho del intervalo $f(x_{i+1}, {y_{i+1}}_E)$, permitiendo resolver de forma explícita el promedio de la regla trapecial.



Generalizando de manera sistemática para cualquier nodo $i$, la formulación matemática definitiva del **Método de Euler-Gauss** se define como:

$$
\begin{cases}
{y_{i+1}}_E = y_i + h f(x_i,y_i) & \text{(Fase Predictora)} \\
x_{i+1} = x_i + h & \text{(Actualización del nodo)} \\
y_{i+1} = y_i + \frac{h}{2}\left[f(x_i,y_i) + f(x_{i+1},{y_{i+1}}_E)\right] & \text{(Fase Correctora)}
\end{cases}
$$
---
number: 2
title: Clasificación de EDP se segundo orden
description: Lorem ipsum dolor sit amet
---
## EDPs de Segundo Orden

Las ecuaciones diferenciales parciales (EDP) de segundo orden son fundamentales en la modelación matemática de sistemas físicos continuos dentro de la ingeniería y las ciencias exactas. Para un sistema con dos variables independientes (denotadas genéricamente como $x$ e $y$), la estructura matemática lineal o casi-lineal más general se expresa de la siguiente forma:

$$
A\frac{\partial^2 u}{\partial x^2} + B\frac{\partial^2 u}{\partial x \partial y} + C\frac{\partial^2 u}{\partial y^2} + D = 0
$$

Donde:
* $A, B$ y $C$ representan los coeficientes de los términos de las derivadas de segundo orden y determinan el comportamiento dinámico del sistema. Pueden ser constantes o funciones dependientes de $(x, y)$.
* $D$ agrupa de manera compacta los términos de orden inferior, incluyendo las primeras derivadas parciales ($\partial u / \partial x, \partial u / \partial y$), la variable dependiente $u$, y las variables independientes.

---

## Clasificación según el Discriminante

El comportamiento geométrico, las condiciones de contorno requeridas y la estrategia de resolución numérica de una EDP dependen de la naturaleza matemática de sus operadores de segundo orden. Al igual que se clasifican las secciones cónicas en álgebra analítica, las EDPs se dividen en tres categorías principales basadas en el signo de su discriminante: $B^2 - 4AC$.



| Discriminante ($B^2 - 4AC$) |  Clasificación  | Características Dinámicas                                                                                                                                                                       | Fenómeno Físico Prototipo                                                                                                 |
| :-------------------------: | :-------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
|          **$< 0$**          |  **Elíptica**   | Describe sistemas en **estado estacionario** o equilibrio. No hay dependencia temporal. La información se propaga en todas las direcciones de manera simultánea.                                | **Ecuación de Laplace / Poisson:** $\frac{\partial^2 T}{\partial x^2} + \frac{\partial^2 T}{\partial y^2} = 0$            |
|          **$= 0$**          | **Parabólica**  | Describe procesos de **difusión o evolución disipativa**. Presenta asimetría temporal (irreversible), donde el sistema suaviza las variaciones espaciales a medida que transcurre el tiempo.    | **Ecuación de Difusión del Calor:** $\frac{\partial T}{\partial t} = k\frac{\partial^2 T}{\partial x^2}$                  |
|          **$> 0$**          | **Hiperbólica** | Describe fenómenos de **propagación de ondas** y transporte. Conserva la energía del sistema y modela perturbaciones mecánicas, acústicas o electromagnéticas que viajan a velocidades finitas. | **Ecuación de Onda Unidimensional:** $\frac{\partial^2 y}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2 y}{\partial t^2}$ |

> **Nota sobre coeficientes variables:** Si los términos $A$, $B$ o $C$ son funciones de las coordenadas espaciales, la clasificación de la ecuación puede mutar de una región a otra dentro del mismo dominio de análisis geométrico.

---

## Ejemplos de Aplicación Práctica

### Ejemplo 1: Coeficientes Constantes I
Dada la ecuación diferencial parcial:
$$
\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial x \partial y} - 6\frac{\partial^2 u}{\partial y^2} + 4\frac{\partial u}{\partial x} = 0
$$

1. Extraemos los coeficientes de segundo orden: $A = 1$, $B = 1$, $C = -6$.
2. Evaluamos el discriminante analítico:
   $$
   B^2 - 4AC = (1)^2 - 4(1)(-6) = 1 + 24 = 25
   $$
3. Como $25 > 0$, la ecuación se clasifica estrictamente como **hiperbólica** en todo el plano.

### Ejemplo 2: Coeficientes Constantes II
Dada la ecuación diferencial parcial:
$$
\frac{\partial^2 u}{\partial x^2} = -\frac{\partial^2 u}{\partial y^2}
$$

1. Reordenamos los términos de la igualdad para obtener la forma canónica:
   $$
   \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0
   $$
2. Identificamos los valores de los coeficientes: $A = 1$, $B = 0$, $C = 1$.
3. Evaluamos el discriminante analítico:
   $$
   B^2 - 4AC = (0)^2 - 4(1)(1) = -4
   $$
4. Como $-4 < 0$, la ecuación es de naturaleza **elíptica** (coincidiendo con la estructura formal de Laplace).

### Ejemplo 3: Coeficientes Variables (Ecuación de Tricomi modificada)
Dada la ecuación diferencial parcial:
$$
\frac{\partial^2 u}{\partial x^2} + x\frac{\partial^2 u}{\partial y^2} = 0
$$

1. Identificamos las componentes algebraicas: $A = 1$, $B = 0$, $C = x$.
2. Construimos la expresión del discriminante en términos del espacio:
   $$
   B^2 - 4AC = (0)^2 - 4(1)(x) = -4x
   $$
3. Dado que el resultado final depende directamente del signo del parámetro coordenado $x$, el dominio se segmenta dinámicamente en tres regiones de comportamiento físico totalmente distintas:
   * **Región Hiperbólica:** Si $x < 0$, el discriminante se vuelve positivo ($-4x > 0$).
   * **Línea de Transición Parabólica:** Si $x = 0$, el discriminante se anula de forma exacta ($-4x = 0$).
   * **Región Elíptica:** Si $x > 0$, el discriminante toma valores negativos ($-4x < 0$).
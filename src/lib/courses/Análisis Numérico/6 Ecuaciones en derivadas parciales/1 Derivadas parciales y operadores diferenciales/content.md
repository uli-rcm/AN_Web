---
number: 1
title: Derivadas parciales y operadores diferenciales
description: Lorem ipsum dolor sit amet
---
## Derivadas Parciales

Las ecuaciones diferenciales parciales (EDP) describen fenómenos físicos donde la variable dependiente cambia en función de múltiples variables independientes (por ejemplo, el espacio $x, y$ y el tiempo $t$). El primer paso para abordar estos modelos es comprender sus componentes fundamentales: las derivadas parciales.

### Derivadas Parciales de Primer Orden
Sea una función escalar dependiente de dos variables independientes: $u(x, y)$. Las derivadas parciales de primer orden definen la tasa de cambio instantánea de la función a lo largo de los ejes coordenados primarios, calculándose formalmente mediante los siguientes límites:

$$
\frac{\partial u(x,y)}{\partial x} = \lim\limits_{\Delta x \rightarrow 0} \frac{u(x+\Delta x,y) - u(x,y)}{\Delta x}
$$

$$
\frac{\partial u(x,y)}{\partial y} = \lim\limits_{\Delta y \rightarrow 0} \frac{u(x,y+\Delta y) - u(x,y)}{\Delta y}
$$



> **Regla Operativa:** Al derivar parcialmente respecto a una variable de interés (por ejemplo, $x$), todas las demás variables independientes presentes en la función (en este caso, $y$) se tratan estrictamente como si fueran valores constantes.

---

### Derivadas Parciales de Segundo Orden
Representan las tasas de cambio de las derivadas de primer orden. Permiten analizar la concavidad y curvatura de la superficie matemática en diferentes direcciones:

* **Derivadas Directas u Homogéneas:**
  $$
  \frac{\partial^2 u(x,y)}{\partial x^2} = \frac{\partial}{\partial x} \left( \frac{\partial u(x,y)}{\partial x} \right)
  $$
  $$
  \frac{\partial^2 u(x,y)}{\partial y^2} = \frac{\partial}{\partial y} \left( \frac{\partial u(x,y)}{\partial y} \right)
  $$
* **Derivadas Cruzadas o Mixtas:**
  $$
  \frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial}{\partial y} \left( \frac{\partial u(x,y)}{\partial x} \right)
  $$

> ### Teorema de Schwarz (Clairaut)
> Si las derivadas parciales cruzadas de una función existen y son continuas en un dominio abierto, el orden en el que se ejecutan las diferenciaciones no altera el resultado final:
> $$
> \frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial^2 u(x,y)}{\partial x \partial y}
> $$

---

### Ejemplo de Cálculo Completo

Considere la función analítica: $u(x,y) = x^2y + \sin(x)y^2 + x + y$

#### 1. Cálculo de Primer Orden
* Tratando a $y$ como constante para derivar respecto a $x$:
  $$
  \frac{\partial u(x,y)}{\partial x} = 2xy + \cos(x)y^2 + 1
  $$
* Tratando a $x$ como constante para derivar respecto a $y$:
  $$
  \frac{\partial u(x,y)}{\partial y} = x^2 + 2\sin(x)y + 1
  $$

#### 2. Cálculo de Segundo Orden
* **Segunda derivada respecto a $x$:**
  $$
  \frac{\partial^2 u(x,y)}{\partial x^2} = \frac{\partial}{\partial x} \left( 2xy + \cos(x)y^2 + 1 \right) = 2y - \sin(x)y^2
  $$
* **Segunda derivada respecto a $y$:**
  $$
  \frac{\partial^2 u(x,y)}{\partial y^2} = \frac{\partial}{\partial y} \left( x^2 + 2\sin(x)y + 1 \right) = 2\sin(x)
  $$
* **Derivada cruzada (cumpliendo el Teorema de Schwarz):**
  $$
  \frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial}{\partial y} \left( 2xy + \cos(x)y^2 + 1 \right) = 2x + 2\cos(x)y
  $$

---

## Operadores Diferenciales

En el análisis numérico de campos físicos y EDPs, es sumamente útil condensar las derivadas parciales individuales mediante operadores vectoriales diferenciales.

### El Operador Nabla
En un espacio bidimensional, el operador nabla se define como un vector cuyos componentes son los operadores de derivación parcial espacial en las direcciones de los vectores unitarios cartesianos $\hat{i}$ y $\hat{j}$:

$$
\vec{\nabla} = \frac{\partial}{\partial x}\hat{i} + \frac{\partial}{\partial y}\hat{j}
$$

Cuando este operador se aplica directamente sobre una función escalar $u(x,y)$, produce el **vector Gradiente** ($\vec{\nabla}u$), el cual apunta hacia la dirección de máximo crecimiento de la función.

> **Aplicación al ejemplo previo:**
> $$
> \vec{\nabla}u(x,y) = \left( 2xy + \cos(x)y^2 + 1 \right) \hat{i} + \left( x^2 + 2\sin(x)y + 1 \right) \hat{j}
> $$

### El Operador Laplaciano
Se define formalmente como el producto escalar del operador nabla consigo mismo ($\vec{\nabla} \cdot \vec{\nabla}$). Al ser un producto punto entre vectores, el Laplaciano es un **operador escalar** de segundo orden:

$$
\Delta = \nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2}
$$

Físicamente, el Laplaciano mide la divergencia del gradiente de un campo. En términos prácticos de ingeniería, representa la diferencia entre el valor de una función en un punto y su promedio en la vecindad circundante, siendo la base fundamental de las ecuaciones de onda, de calor y de Laplace-Poisson.

> **Aplicación al ejemplo previo:**
> Mediante la suma directa de las derivadas de segundo orden obtenidas con anterioridad:
> $$
> \nabla^2 u(x,y) = \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = \left(2y - \sin(x)y^2\right) + \left(2\sin(x)\right)
> $$
> $$
> \nabla^2 u(x,y) = 2y - \sin(x)y^2 + 2\sin(x)
> $$
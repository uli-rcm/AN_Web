---
number: 1
title: "Derivadas parciales y operadores diferenciales"
description: "Derivadas parciales de primer y segundo orden, y los operadores nabla y laplaciano."
hasVideo: true
videoLink: "https://www.youtube.com/embed/y1n1pF0F2-U"
---
## Derivadas parciales

### Derivadas parciales de primer orden

Sea una función de dos variables:

$$
u(x,y)
$$

Las derivadas parciales de la función se calculan de la siguiente forma:

$$
\frac{\partial u(x,y)}{\partial x} = \lim\limits_{\Delta x \rightarrow 0} \frac{u(x+\Delta x,y) - u(x,y)}{\Delta x}.
$$

$$
\frac{\partial u(x,y)}{\partial y} = \lim\limits_{\Delta y \rightarrow 0} \frac{u(x,y+\Delta y) - u(x,y)}{\Delta y}.
$$

Es decir, se realiza la derivación con respecto a la variable de interés, y las demás se toman como si fueran constantes.

### Derivadas parciales de primer orden (ejemplos)

Sea:

$$
u(x,y) = x^2y + \operatorname{sen}(x)y^2 + x + y
$$

Las derivadas parciales de la función son:

$$
\frac{\partial u(x,y)}{\partial x} = 2xy + \cos(x)y^2 + 1
$$

$$
\frac{\partial u(x,y)}{\partial y} = x^2 + 2\operatorname{sen}(x)y + 1
$$

### Derivadas parciales de segundo orden

Las derivadas parciales de segundo orden se definen como:

$$
\frac{\partial^2 u(x,y)}{\partial x^2} = \frac{\partial}{\partial x} \left(  \frac{\partial u(x,y)}{\partial x} \right).
$$

$$
\frac{\partial^2 u(x,y)}{\partial y^2} = \frac{\partial}{\partial y} \left(  \frac{\partial u(x,y)}{\partial y} \right).
$$

$$
\frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial}{\partial y} \left(  \frac{\partial u(x,y)}{\partial x} \right).
$$

> **Teorema (Schwarz).** Si las derivadas parciales cruzadas existen y son continuas, entonces son iguales: $\frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial^2 u(x,y)}{\partial x \partial y}$. [2]

### Derivadas parciales de segundo orden (ejemplos)

$$
u(x,y) = x^2y + \operatorname{sen}(x)y^2 + x + y
$$

$$
\frac{\partial u(x,y)}{\partial x} = 2xy + \cos(x)y^2 + 1
$$

$$
\frac{\partial u(x,y)}{\partial y} = x^2 + 2\operatorname{sen}(x)y + 1
$$

Las derivadas parciales de segundo orden son:

$$
\frac{\partial^2 u(x,y)}{\partial x^2} = 2y - \operatorname{sen}(x)y^2
$$

$$
\frac{\partial^2 u(x,y)}{\partial y^2} = 2\operatorname{sen}(x)
$$

$$
\frac{\partial^2 u(x,y)}{\partial y \partial x} = \frac{\partial^2 u(x,y)}{\partial x \partial y} = 2x + 2\cos(x)y
$$

## Operadores diferenciales

### Operador nabla

El operador nabla en dos dimensiones espaciales se define como:

$$
\vec{\nabla} = \frac{\partial}{\partial x}\hat{i} + \frac{\partial}{\partial y}\hat{j}.
$$

**Ejemplo:**

$$
u(x,y) = x^2y + \operatorname{sen}(x)y^2 + x + y
$$

$$
\vec{\nabla}u(x,y) = \left( 2xy + \cos(x)y^2 + 1 \right) \hat{i} + \left( x^2 + 2\operatorname{sen}(x)y + 1 \right) \hat{j}
$$

### Operador laplaciano

El operador laplaciano en dos dimensiones espaciales se define como:

$$
\nabla^2 = \vec{\nabla} \cdot \vec{\nabla} = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2}.
$$

**Ejemplo:**

$$
u(x,y) = x^2y + \operatorname{sen}(x)y^2 + x + y
$$

$$
\nabla^2 u(x,y) = 2y - \operatorname{sen}(x)y^2 + 2\operatorname{sen}(x)
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  J. Stewart, *Cálculo de varias variables. Trascendentes tempranas*. 7.<sup>a</sup> ed., Cengage Learning, México, 2012.

---
number: 5
title: Solución numérica de una EDP hiperbólica
description: Lorem ipsum dolor sit amet
---
## EDPs Hiperbólicas y la Ecuación de Onda

Las ecuaciones diferenciales parciales (EDP) hiperbólicas ($B^2 - 4AC > 0$) describen problemas transitorios de propagación donde la información viaja a una velocidad finita a través del dominio. A diferencia de las ecuaciones parabólicas, que disipan y suavizan las perturbaciones con el tiempo, los sistemas hiperbólicos conservan la energía, lo que da lugar a **soluciones oscilatorias, frentes de onda y transporte**.

El modelo hiperbólico fundamental es la **Ecuación de Onda unidimensional**, que describe la vibración de una cuerda tensa o la propagación de ondas acústicas:

$$
\frac{\partial^2 u(x,t)}{\partial t^2} - \alpha^2 \frac{\partial^2 u(x,t)}{\partial x^2} = 0, \quad 0 < x < l, \quad t > 0
$$

Donde $\alpha$ representa la velocidad de propagación de la onda. El sistema está acotado por las siguientes condiciones restrictivas:

* **Condiciones de Frontera (Extremos fijos):**
  $$
  u(0,t) = u(l,t) = 0, \quad t > 0
  $$
* **Condiciones Iniciales (Posición y velocidad de partida):**
  Al ser una ecuación de segundo orden en el tiempo, requiere dos condiciones en el instante $t = 0$:
  1. Perfil de desplazamiento inicial: $u(x,0) = f(x)$
  2. Perfil de velocidad inicial: $\frac{\partial u(x,0)}{\partial t} = g(x)$

---

## Discretización del Plano Espacio-Tiempo

Para aplicar el método de diferencias finitas, el plano continuo $(x, t)$ se discretiza mediante una malla uniforme:

* El eje espacial se divide en pasos de longitud $h = \frac{l}{n}$.
* El eje temporal progresa en pasos fijos de tamaño $k$ ($\Delta t$).
* Cada nodo se identifica como $(x_i, t_j) = (ih, jk)$ para $i = 0, 1, \dots, n$ y $j = 0, 1, \dots$



Para aproximar las segundas derivadas parciales de la ecuación continua, se emplean **fórmulas de diferencias finitas centrales de segundo orden** ($\mathcal{O}(h^2)$ y $\mathcal{O}(k^2)$):

$$
\frac{\partial^2 u(x,t)}{\partial x^2} \approx \frac{u(x_{i-1},t_j) - 2u(x_i,t_j) + u(x_{i+1},t_j)}{h^2}
$$

$$
\frac{\partial^2 u(x,t)}{\partial t^2} \approx \frac{u(x_i,t_{j-1}) - 2u(x_i,t_j) + u(x_i,t_{j+1})}{k^2}
$$

---

## Esquema Numérico Explícito y su Molécula Computacional

Al sustituir las aproximaciones de diferencias centrales en la ecuación de onda original, se obtiene el siguiente modelo algebraico:

$$
\frac{u(x_i,t_{j-1}) - 2u(x_i,t_j) + u(x_i,t_{j+1})}{k^2} - \alpha^2 \left[ \frac{u(x_{i-1},t_j) - 2u(x_i,t_j) + u(x_{i+1},t_j)}{h^2} \right] = 0
$$

Despejando el término del estado futuro $u(x_i,t_{j+1})$ y agrupando términos bajo el parámetro adimensional de emallado $\lambda = \frac{\alpha k}{h}$, se establece la relación de recurrencia explícita:

$$
u(x_i,t_{j+1}) = 2(1 - \lambda^2)u(x_i,t_j) + \lambda^2 \left[ u(x_{i-1},t_j) + u(x_{i+1},t_j) \right] - u(x_i,t_{j-1})
$$



Esta **molécula computacional** (conocida comúnmente como esquema *Leapfrog*) acopla tres niveles temporales distintos: para calcular el estado futuro en el nivel $j+1$, el algoritmo requiere la información del paso actual ($j$) y el paso inmediatamente anterior ($j-1$).

---

## El Problema del Primer Paso j = 0

Al intentar calcular el primer paso temporal del sistema ($j = 0 \rightarrow t_1$), la ecuación de recurrencia exige conocer el término $u(x_i, t_{-1})$, el cual no pertenece al dominio físico por ser un tiempo negativo:

$$
u(x_i,t_1) = 2(1 - \lambda^2)u(x_i,t_0) + \lambda^2 \left[ u(x_{i-1},t_0) + u(x_{i+1},t_0) \right] - u(x_i,t_{-1})
$$

Para arrancar el algoritmo sin perder el orden de precisión global, se utiliza la condición inicial de velocidad $g(x)$. Si se aproxima mediante una diferencia progresiva simple de primer orden:

$$
\frac{\partial u(x_i,0)}{\partial t} \approx \frac{u(x_i,t_1) - u(x_i,t_0)}{k} = g(x_i) \implies u(x_i,t_1) = f(x_i) + k g(x_i)
$$

> **Nota de optimización:** Aunque la fórmula anterior permite iniciar las iteraciones, introduce un error local de orden $\mathcal{O}(k)$ que degrada la precisión del esquema de segundo orden. En implementaciones avanzadas de ingeniería, se prefiere usar una diferencia temporal central ficticia para $t_0$, combinándola con la EDO para sustituir formalmente el término fantasma $u(x_i, t_{-1})$.

---

## Criterio de Estabilidad de Courant-Friedrichs-Lewy (CFL)

Debido al carácter explícito del esquema hiperbólico, el tamaño del paso temporal $k$ está severamente limitado por el tamaño del paso espacial $h$ a través de la **Condición CFL**. El método numérico es algebraicamente estable si y sólo si:

$$
\lambda = \frac{\alpha k}{h} \leq 1 \implies k \leq \frac{h}{\alpha}
$$



Físicamente, la condición CFL establece que el **dominio de dependencia numérico** del esquema de diferencias finitas debe contener por completo al **dominio de dependencia físico** de la ecuación diferencial diferencial. En otras palabras, la velocidad máxima a la que se transmite la información en la cuadrícula numérica ($h/k$) debe ser igual o mayor que la velocidad física real de la onda ($\alpha$); de lo contrario, el algoritmo omitirá información crucial del frente de onda, provocando una divergencia numérica catastrófica.
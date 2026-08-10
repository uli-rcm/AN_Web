---
number: 4
title: Solución numérica de una EDP parabólica
description: Lorem ipsum dolor sit amet
---
## EDPs Parabólicas y la Ecuación de Difusión

Las ecuaciones diferenciales parciales (EDP) parabólicas ($B^2 - 4AC = 0$) modelan procesos de **propagación disipativa o evolución transitoria**. A diferencia de los modelos elípticos, los sistemas parabólicos describen cómo una variable de estado evoluciona de manera asimétrica e irreversible tanto en el espacio como en el tiempo.

El modelo parabólico estándar por excelencia es la **Ecuación de Conducción del Calor (o de Difusión)** en una dimensión espacial:

$$
\frac{\partial u(x,t)}{\partial t} = \alpha^2 \frac{\partial^2 u(x,t)}{\partial x^2}, \quad 0 < x < l, \quad t > 0
$$

Donde $\alpha^2$ representa la difusividad térmica o el coeficiente de difusión del medio. Para que el problema esté bien planteado, requiere dos tipos de restricciones:

* **Condiciones de Frontera (Fijas en los extremos espaciales):**
  $$
  u(0,t) = u(l,t) = 0, \quad t > 0
  $$
* **Condiciones Iniciales (Estado de partida en el instante cero):**
  $$
  u(x,0) = f(x), \quad 0 \leq x \leq l
  $$

---

## Discretización del Dominio Espacio-Tiempo

Para transformar la ecuación continua en relaciones algebraicas operables, se construye una malla discreta sobre el plano coordenado $(x, t)$.

1. Se selecciona un entero $n$ para dividir el dominio espacial $l$ en pasos uniformes de longitud $h = \frac{l}{n}$.
2. Se define un tamaño de paso temporal arbitrario denotado por $k$ ($\Delta t$).
3. Los nodos fijos de la cuadrícula se denotan formalmente como $(x_i, t_j)$, donde:
   $$
   \begin{split}
   x_i = ih, \quad i = 0, 1, \dots, n \\
   t_j = jk, \quad j = 0, 1, \dots \ \ \ \ 
   \end{split}
   $$



---

## El Método de Diferencias Progresivas (Esquema Explícito)

El método clásico de diferencias progresivas (FTCS: *Forward-Time Central-Space*) reemplaza los operadores diferenciales continuos por aproximaciones algebraicas en un nodo de red interno $(x_i, t_j)$:

* **Derivada Temporal Progresiva ($\mathcal{O}(k)$):** Utiliza una aproximación de primer orden hacia adelante en el tiempo.
  $$
  \frac{\partial u(x,t)}{\partial t} \approx \frac{u(x_{i},t_{j+1}) - u(x_{i},t_{j})}{k}
  $$
* **Derivada Espacial Central ($\mathcal{O}(h^2)$):** Utiliza una aproximación simétrica de segundo orden en el espacio.
  $$
  \frac{\partial^2 u(x,t)}{\partial x^2} \approx \frac{u(x_{i-1},t_j) - 2u(x_i,t_j) + u(x_{i+1},t_j)}{h^2}
  $$

Sustituyendo ambos operadores en la EDO de calor:

$$
\frac{u(x_{i},t_{j+1}) - u(x_{i},t_{j})}{k} - \alpha^2 \left[ \frac{u(x_{i-1},t_j) - 2u(x_i,t_j) + u(x_{i+1},t_j)}{h^2} \right] = 0
$$

### Ecuación de Recurrencia Explícita
Despejando el término temporal futuro $u(x_{i},t_{j+1})$, el esquema permite calcular el nuevo estado directamente a partir de tres estados conocidos en el renglón temporal previo:

$$
u(x_{i},t_{j+1}) = \left( 1 - \frac{2 \alpha^2 k}{h^2} \right) u(x_{i},t_{j}) + \frac{\alpha^2 k}{h^2}\left[ u(x_{i-1},t_j) + u(x_{i+1},t_j) \right]
$$

## La Molécula Computacional FTCS

Al definir el parámetro de emallado adimensional como $\lambda = \frac{\alpha^2 k}{h^2}$, la expresión adopta su forma algorítmica canónica:

$$
u_{i, j+1} = \lambda u_{i-1, j} + (1 - 2\lambda)u_{i, j} + \lambda u_{i+1, j}
$$



Esta molécula computacional revela el carácter **explícito** del método: la solución avanzada en el tiempo ($j+1$) se calcula de forma directa y aislada mediante operaciones aritméticas sencillas sobre los nodos vecinos del paso actual ($j$), eliminando la necesidad de resolver sistemas matriciales acoplados en cada iteración temporal.

---

## Criterio de Estabilidad Numérica (Condición de Von Neumann)

A pesar de su simplicidad computacional, el método de diferencias progresivas es **condicionalmente estable**. Esto significa que si los tamaños de paso espaciales y temporales no se eligen con extrema rigurosidad, los errores de redondeo numérico se amplificarán exponencialmente, destruyendo la simulación.

Para asegurar la convergencia y estabilidad del algoritmo, el parámetro $\lambda$ debe satisfacer el siguiente criterio restrictivo:

$$
\lambda = \frac{\alpha^2 k}{h^2} \leq \frac{1}{2} \implies k \leq \frac{h^2}{2\alpha^2}
$$

> **Implicación en Ingeniería:** Si se desea aumentar la precisión espacial duplicando el número de nodos (reduciendo $h$ a la mitad), el paso temporal admisible $k$ debe reducirse a la cuarta parte ($\frac{1}{4}$), ralentizando significativamente el tiempo de cómputo global.

Para evadir esta fuerte restricción, en simulaciones industriales complejas se opta por métodos **implícitos** (como el de diferencias regresivas o el esquema de *Crank-Nicolson*). Estos métodos sustituyen la derivada espacial en el tiempo futuro ($j+1$), lo que genera sistemas de ecuaciones acoplados de matriz tridiagonal que, aunque requieren mayor costo de cómputo por paso, son algebraicamente **incondicionalmente estables** para cualquier magnitud de $k$.
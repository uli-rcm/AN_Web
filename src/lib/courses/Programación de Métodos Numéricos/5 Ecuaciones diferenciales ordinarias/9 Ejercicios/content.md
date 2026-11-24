---
number: 9
title: "Ejercicios de la clase 5"
description: "Ejercicios con RK2, RK3 y RK4, el atractor de Lorenz y el péndulo."
---
1. Modifique los programas de RK2 y RK4 escalares para resolver $y' = y - x^2 + 1$, $y(0) = 0.5$, en $x \in [0, 2]$ con $h = 0.2$, y compare con la solución analítica $y(x) = (x+1)^2 - 0.5e^{x}$.
2. Programe el método de **RK3** (escalar y vectorial) con las expresiones vistas en clase y repita la tabla de comparación del orden. ¿En cuánto se reduce el error al reducir $h$ a la mitad?
3. En el atractor de Lorenz, cambie el parámetro a $\rho = 14$ y simule hasta $t = 100$. ¿Qué le ocurre a la trayectoria? Compare con los puntos de equilibrio $C_{\pm}$.
4. En el péndulo:
   * Cambie la entrada por un par senoidal $\tau(t) = 20\sin(\omega t)$ con $\omega$ cercana a la frecuencia natural $\omega_n = \sqrt{g/l}$ y observe la amplitud de las oscilaciones. Repita con $\omega = 3\,\omega_n$.
   * Aplique un escalón $\tau_0 > m g l$. ¿Existe punto de equilibrio? ¿Qué hace el péndulo?

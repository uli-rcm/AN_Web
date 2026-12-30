---
number: 1
title: "¿Por qué estudiar métodos numéricos?"
description: "Motivación del curso: problemas sin solución analítica y el papel de los métodos numéricos en la ingeniería."
hasVideo: true
videoLink: "https://www.youtube.com/embed/HxdY3GV7K0U"
---
## Motivación del curso

### ¿Por qué estudiar métodos numéricos?

A lo largo de tu paso por la Facultad de Ingeniería, has tenido la oportunidad de aprender a resolver problemas de física y matemáticas de diversa índole; no obstante, es probable que únicamente hayas empleado métodos de solución exactos o analíticos.  
Este tipo de técnicas posee la ventaja de que, cuando son aplicables, permiten obtener soluciones generales que brindan un entendimiento profundo de los objetos matemáticos o fenómenos analizados.  
Algunos de los problemas que pueden resolverse analíticamente son:

- Obtención de las raíces de un polinomio de grado $n \leq 4$.

- Tiro parabólico.

- Cálculo de las corrientes que circulan por un circuito resistivo.

- Solución de ecuaciones diferenciales lineales de coeficientes constantes.

- Movimiento de traslación de la Tierra, considerando el sistema de dos cuerpos Sol-Tierra.

Por lo anterior, sería deseable que todos los problemas tuvieran solución analítica; sin embargo, la realidad es que en la práctica cotidiana de la ingeniería se presentan problemas que no poseen solución analítica, o no la tienen en términos de funciones elementales, ya sea porque aún no se han generado métodos analíticos (se desconoce la solución analítica), porque la gran cantidad de operaciones las vuelve imprácticas, o debido a la naturaleza no lineal de los problemas. Cabe mencionar que esto no implica que no tengan solución. Por ejemplo:

- Obtención de las raíces de un polinomio de grado $n \geq 5$.

- Movimiento de un péndulo simple.

- Perímetro de una elipse.

- Solución de ecuaciones diferenciales no lineales.

- Comportamiento dinámico del sistema Tierra-Sol-Luna (problema de los tres cuerpos).

<!-- -->

- Calcular cómo interactúan los líquidos o gases con objetos sólidos (por ejemplo, el diseño aerodinámico de un auto o un avión, o la resistencia del agua en el casco de un barco).

- Determinar la distribución de esfuerzos, deformaciones y vibraciones en un puente, rascacielos o pieza mecánica bajo distintas cargas (sismos, viento o peso).

- Predecir el estado del tiempo (temperatura, lluvia, vientos) para los próximos días.

- Determinar cómo se distribuye y disipa el calor dentro de un componente electrónico (como un procesador), el motor de un cohete o los muros de una casa.

- Calcular el momento y la posición exacta para poner un satélite en órbita o predecir la trayectoria de una nave espacial.

Una vez que se ha entendido que existen problemas sin solución analítica, la pregunta obligada es:

> **Pregunta clave**
>
> ¿Qué se puede hacer para resolver problemas que no tienen solución analítica?

**Se puede aproximar su solución mediante métodos numéricos**. Es decir, se pueden emplear algoritmos que, mediante la aplicación de reglas sencillas de recurrencia, proporcionen una estimación del valor numérico de la solución.  
Dada la naturaleza algorítmica de los métodos numéricos, poseen la ventaja de que son altamente programables y, por esta razón, permiten emplear sistemas computacionales para resolver problemas de ciencia e ingeniería.

## Ejemplos de métodos numéricos

Existen diversos métodos numéricos y, prácticamente, para cada tipo de problema matemático existe un abanico de métodos distintos que pueden aplicarse. A continuación, se muestran los métodos numéricos que se verán en el curso, agrupados por el tipo de problemas que resuelven:

![Ejemplos de métodos numéricos](/course-images/analisis-numerico/tema-1/1/diagrama_1.png)

El objetivo del curso es que el participante sea capaz de emplear métodos numéricos para resolver problemas ingenieriles, que seleccione el método adecuado en cada caso y que emplee equipo de cómputo para su implementación.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

3.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

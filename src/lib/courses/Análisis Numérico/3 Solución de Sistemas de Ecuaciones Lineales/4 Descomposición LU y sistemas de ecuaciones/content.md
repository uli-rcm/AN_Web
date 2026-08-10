---
number: 4
title: Descomposición LU y sistemas de ecuaciones lineales
description: Lorem ipsum dolor sit amet
---
## Motivación

### Sistemas de ecuaciones en ingeniería

En ciertas ocasiones pueden surgir sistemas de ecuaciones con la misma estructura, en donde únicamente cambia el vector de términos independientes.

**Ejemplo**: determine la corriente que circula por cada resistencia del siguiente circuito. Considerando distintos voltajes de alimentación $V_A$ y $V_B$.

![Circuito](/course-images/analisis-numerico/tema-3/4/circuito.JPG)

**Solución:** Utilizando las leyes de Kirchhoff en el circuito, se forma el siguiente sistema de ecuaciones:
$$
R_1i_1 + R_3i_3 = V_A,
$$
$$
R_2i_2 + R_3i_3 = V_B,
$$
$$
i_1 + i_2 - i_3 = 0,
$$
el cual se puede expresar matricialmente de la siguiente manera
$$
\begin{bmatrix}
	R_1 & 0 & R_3 & | & V_A \\
	0 & R_2 & R_3 & | & V_B \\
	1 & 1 & -1 & | & 0
	\end{bmatrix}.
$$
**Pregunta obligada:** ¿Existe alguna forma de realizar la eliminación gaussiana considerando únicamente la matriz de coeficientes?

## Descomposición LU

Como se describió anteriormente, la eliminación de Gauss sirve para resolver sistemas de ecuaciones algebraicas lineales, es decir, ecuaciones de la forma:
$$
A\vec{x}=\vec{b} \tag{1}
$$
Los métodos de descomposición LU separan el tiempo usado en las eliminaciones para la matriz $A$ de las manipulaciones en el lado derecho $\vec{b}$. Una vez que $A$ se ha *descompuesto*, los múltiples vectores del lado derecho $\vec{b}$ se pueden evaluar de manera eficiente.

### Deducción de la estrategia

Se ilustrará con el caso de un sistema de $3 \times 3$, pero los resultados pueden extenderse al caso $n$ dimensional.

El sistema $\text{(1)}$ se puede reordenar como
$$
A\vec{x}-\vec{b}=\vec{0}, \tag{2}
$$
y suponga que la expresión anterior se puede expresar como un sistema triangular superior:
$$
\begin{bmatrix}
	u_{11} & u_{12} & u_{13} \\
	0 & u_{22} & u_{23} \\
	0 & 0 & u_{33} \\
	\end{bmatrix}
	\begin{bmatrix}
	x_1 \\
	x_2 \\
	x_3
	\end{bmatrix}
	=
	\begin{bmatrix}
	d_1 \\
	d_2 \\
	d_3
	\end{bmatrix}.
	\tag{3}
$$
Observe que esto es similar a la manipulación que ocurre en el primer paso de la eliminación de Gauss. Es decir, se utiliza la eliminación para reducir el sistema a una forma triangular superior. La ecuación $\text{(3)}$ también se expresa en notación matricial y se reordena como
$$
U\vec{x} = \vec{d} \tag{4}
$$
$$
U\vec{x} - \vec{d} = \vec{0}  \tag{5}
$$
Ahora, suponga que existe una matriz triangular inferior
$$
L
	=
	\begin{bmatrix}
	l_{11} & 0 & 0 \\
	l_{21} & l_{22} & 0 \\
	l_{31} & l_{32} & l_{33} \\
	\end{bmatrix}
	\tag{6}
$$
que tiene la propiedad de que cuando se premultiplica por la ecuación $\text{(5)}$, el resultado
es la ecuación $\text{(2)}$. Es decir,
$$
L(U\vec{x} – \vec{d}) = A\vec{x} – \vec{b} \tag{7}
$$
Si esta ecuación se satisface, según las reglas de multiplicación entre matrices, se obtendrán
$$
LU = A \tag{8}
$$
y
$$
L\vec{d} = \vec{b} \tag{9}
$$
Una estrategia de dos pasos para obtener soluciones se basa en las ecuaciones $\text{(5)}$, $\text{(8)}$ y $\text{(9)}$.

1. **Paso de descomposición LU**. $A$ se factoriza o *descompone* en las matrices triangulares inferior $L$ y superior $U$.
2. **Paso de la sustitución**. $L$ y $U$ se usan para determinar una solución $\vec{x}$ para un
	lado derecho $\vec{b}$. Este paso, a su vez, se divide en dos. Primero, la ecuación $\text{(9)}$ se usa para generar un vector intermedio $\vec{d}$ mediante sustitución hacia adelante. Después, el resultado se sustituye en la ecuación $\text{(5)}$, la que se resuelve por sustitución hacia atrás para $\vec{x}$.

### Resumen de fórmulas

Se obtiene la descomposición $LU$ (para ello se puede optar por la versión de **Doolittle** o **Crout**), la cual es válida para cualquier vector $\vec{b}$.
$$
A = LU \tag{10}
$$
Para cada vector de términos independientes $\vec{b}$ se obtiene el vector $\vec{d}$ con sustitución hacia adelante.
$$
L\vec{d} = \vec{b} \tag{11}
$$
Después se obtiene la solución $\vec{x}$ con sustitución hacia atrás.
$$
U\vec{x} = \vec{d} \tag{12}
$$
### Resolución de sistemas de ecuaciones lineales

![dLU](/course-images/analisis-numerico/tema-3/4/dLU.JPG)
## Referencias

- R. L. Burden and J. D. Faires, Análisis numérico. 7a ed., Thomson, México, 2002.
- S. C. Chapra and R. P. Canale, Numerical Methods for Engineers. 7a ed., McGraw-Hill, USA, 2015.
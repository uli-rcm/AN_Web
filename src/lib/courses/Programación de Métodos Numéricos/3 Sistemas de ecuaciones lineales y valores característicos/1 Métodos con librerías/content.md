---
number: 1
title: "Métodos con librerías (numpy.linalg y scipy.linalg)"
description: "Solución de sistemas, descomposición LU y valores característicos con NumPy y SciPy."
---
## Objetivo de la clase
Estudiar y programar la solución de sistemas de ecuaciones lineales y el cálculo de valores característicos mediante descomposición LU (forma de Doolittle), métodos iterativos (Jacobi y Gauss-Seidel), el método de las potencias y el método de Krylov, contrastándolos primero con el uso de las librerías optimizadas de Python (`numpy` y `scipy`).

> Cada sección de esta clase es independiente: para reproducirla, copia sus celdas en un cuaderno nuevo (Jupyter o Colab) y ejecútalas en orden.

Antes de programar los algoritmos desde cero, es fundamental conocer las herramientas robustas que ofrecen las librerías estándar de Python para resolver problemas de álgebra lineal de manera eficiente.

```python
import numpy as np

# Definimos un sistema Ax = b de prueba, con matriz estrictamente diagonal dominante
A = np.array([[10.0, -1.0,  2.0,  0.0],
              [-1.0, 11.0, -1.0,  3.0],
              [ 2.0, -1.0, 10.0, -1.0],
              [ 0.0,  3.0, -1.0,  8.0]])
b = np.array([6.0, 25.0, -11.0, 15.0])

# 1. Solución directa de sistemas lineales
x_directo = np.linalg.solve(A, b)
print("Solución con numpy.linalg.solve:", x_directo)
```

```output
Solución con numpy.linalg.solve: [ 1.  2. -1.  1.]
```

```python
import scipy.linalg as la

# 2. Descomposición LU usando SciPy (con pivoteo parcial, A = PLU)
P, L, U = la.lu(A)
print("Matriz A:")
print(A)
print("\nMatriz de permutación P:")
print(P)
print("\nMatriz L (Lower):")
print(L)
print("\nMatriz U (Upper):")
print(U)
print("\nMultiplicación de P, L y U (debe ser igual a A):")
print(np.matmul(P, np.matmul(L, U)))
```

```output
Matriz A:
[[10. -1.  2.  0.]
 [-1. 11. -1.  3.]
 [ 2. -1. 10. -1.]
 [ 0.  3. -1.  8.]]

Matriz de permutación P:
[[1. 0. 0. 0.]
 [0. 1. 0. 0.]
 [0. 0. 1. 0.]
 [0. 0. 0. 1.]]

Matriz L (Lower):
[[ 1.          0.          0.          0.        ]
 [-0.1         1.          0.          0.        ]
 [ 0.2        -0.0733945   1.          0.        ]
 [ 0.          0.27522936 -0.08173077  1.        ]]

Matriz U (Upper):
[[10.         -1.          2.          0.        ]
 [ 0.         10.9        -0.8         3.        ]
 [ 0.          0.          9.5412844  -0.77981651]
 [ 0.          0.          0.          7.11057692]]

Multiplicación de P, L y U (debe ser igual a A):
[[10. -1.  2.  0.]
 [-1. 11. -1.  3.]
 [ 2. -1. 10. -1.]
 [ 0.  3. -1.  8.]]
```

```python
# 3. Cálculo de valores y vectores característicos
eigenvals, eigenvecs = np.linalg.eig(A)
print("Valores característicos:", eigenvals)
print("Vectores característicos:\n", eigenvecs)
print("Polinomio característico:\n", np.poly(A))
```

```output
Valores característicos: [14.07347775 10.81906092  8.14343525  5.96402608]
Vectores característicos:
 [[ 0.39347451 -0.62336111 -0.64042997 -0.21551839]
 [-0.6802077  -0.49129468  0.2267043  -0.49452217]
 [ 0.46130099 -0.50093271  0.70785201  0.18765222]
 [-0.41194258 -0.34513314 -0.19339116  0.82084486]]
Polinomio característico:
 [ 1.000e+00 -3.900e+01  5.520e+02 -3.357e+03  7.395e+03]
```

---
number: 2
title: "Descomposición LU de Doolittle"
description: "Programación de la descomposición LU de Doolittle y solución por sustitución hacia adelante y hacia atrás."
---
## Descomposición LU - Forma de Doolittle

La descomposición LU de una matriz $A$ consiste en encontrar dos matrices $L$ y $U$ tales que $A = LU$. En el método de Doolittle, la matriz $L$ es triangular inferior con unos en su diagonal principal y $U$ es triangular superior.

**Estructuras:**
$$L = \begin{bmatrix} 1 & 0 & 0 \\ l_{21} & 1 & 0 \\ l_{31} & l_{32} & 1 \end{bmatrix}, \quad U = \begin{bmatrix} u_{11} & u_{12} & u_{13} \\ 0 & u_{22} & u_{23} \\ 0 & 0 & u_{33} \end{bmatrix}$$

**Resolución del sistema $A\vec{x} = \vec{b}$:**
1. Sustitución hacia adelante para hallar $\vec{d}$ ($L\vec{d} = \vec{b}$):
   $$d_i = b_i - \sum_{k=1}^{i-1} l_{ik}d_k$$
2. Sustitución hacia atrás para hallar $\vec{x}$ ($U\vec{x} = \vec{d}$):
   $$x_i = \frac{d_i - \sum_{k=i+1}^n u_{ik}x_k}{u_{ii}}$$

```python
import numpy as np

#Definición de las matrices A y b
A = np.array([[10.0, -1.0,  2.0,  0.0],
              [-1.0, 11.0, -1.0,  3.0],
              [ 2.0, -1.0, 10.0, -1.0],
              [ 0.0,  3.0, -1.0,  8.0]])
b = np.array([6.0, 25.0, -11.0, 15.0])

#Descomposición LU
n = A.shape[0]
L = np.zeros((n,n))
U = np.zeros((n,n))

print(f"Matriz A:\n{A}")

#Unos en la diagonal principal de L
for i in range(n):
    L[i][i] = 1

#Renglón 1 de U
for j in range(n):
    U[0][j] = A[0][j]

#Columna 1 de L
for i in range(1,n):
    L[i][0] = A[i][0]/U[0][0]


for r in range(1,n-1):
    #Renglones de U
    for j in range(n):
        s = 0
        for k in range(0, r):
            s = s + L[r][k]*U[k][j]
        U[r][j] = A[r][j] - s
    
    #Columnas de L
    for i in range(1,n):
        s = 0
        for k in range(0,r):
            s = s + L[i][k]*U[k][r]
        L[i][r] = (A[i][r] - s)/U[r][r]

#Último renglón de U
s = 0
for k in range(0, n):
    s = s + L[n-1][k]*U[k][n-1]
U[n-1][n-1] = A[n-1][n-1] - s

#Sustitución hacia adelante
d = np.zeros(n)
for i in range(n):
    s = 0
    for k in range(0,i):
        s = s + L[i][k]*d[k]
    d[i] = b[i] - s
#Sustitución hacia atrás
x = np.zeros(n)
for i in range(n-1,-1,-1):
    s = 0
    for k in range(i+1,n):
        s = s + U[i][k]*x[k]
    x[i] = (d[i] - s)/U[i][i]

print(f"Matriz L:\n{L}")
print(f"Matriz U:\n{U}")
print(f"Vector d:\n{d}")
print(f"Vector x:\n{x}")
```

```output
Matriz A:
[[10. -1.  2.  0.]
 [-1. 11. -1.  3.]
 [ 2. -1. 10. -1.]
 [ 0.  3. -1.  8.]]
Matriz L:
[[ 1.          0.          0.          0.        ]
 [-0.1         1.          0.          0.        ]
 [ 0.2        -0.0733945   1.          0.        ]
 [ 0.          0.27522936 -0.08173077  1.        ]]
Matriz U:
[[10.         -1.          2.          0.        ]
 [ 0.         10.9        -0.8         3.        ]
 [ 0.          0.          9.5412844  -0.77981651]
 [ 0.          0.          0.          7.11057692]]
Vector d:
[  6.          25.6        -10.32110092   7.11057692]
Vector x:
[ 1.  2. -1.  1.]
```

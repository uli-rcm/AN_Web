---
number: 5
title: "Método de las potencias"
description: "Mayor valor característico con el método de las potencias y menor con el método inverso."
---
Permite calcular el valor característico dominante (mayor magnitud) y su vector asociado mediante iteraciones recursivas:
$$\lambda_{i+1}\vec{x}_{i+1} = A\vec{x}_i$$

Para el **menor valor característico**, se aplica el método inverso empleando $A^{-1}$:
$$A^{-1}\vec{x} = \frac{1}{\lambda}\vec{x}$$

## Mayor valor característico

```python
import numpy as np

#Matriz A
A = np.array([[10.0, -1.0,  2.0,  0.0],
              [-1.0, 11.0, -1.0,  3.0],
              [ 2.0, -1.0, 10.0, -1.0],
              [ 0.0,  3.0, -1.0,  8.0]])
n=len(A)
#Vector inicial
x0=np.zeros(n)
x0[0]=1
x0=x0.reshape(n,1) #Vector columna
#Elemento más grande (en valor absoluto) de un vector
def mayor(vector):
    mayorV=vector[0,0]
    for i in range(1,n):
        if abs(vector[i,0])>abs(mayorV):
            mayorV=vector[i,0]
    return mayorV
    
#Método de las potencias
maxIter=100
tol=1e-6
valCar0=-1000
for i in range(maxIter):
    x1=np.matmul(A,x0)
    valCar=mayor(x1)
    x1=(1/valCar)*x1
    e=abs(valCar0-valCar)
    print(f"{i+1}. lambda = {valCar:.6f}, e = {e:.2e}, x = {np.round(x1.T,4)}")
    if e<tol:
        break
    x0=x1
    valCar0=valCar
    

#Impresión de resultados
print(f"\nEl mayor valor característico es: {np.round(valCar,5)} y se obtuvo con {i+1} iteraciones")
print(f"Vector característico asociado: {np.round(x1.T,5)}^T")
```

```output
1. lambda = 10.000000, e = 1.01e+03, x = [[ 1.  -0.1  0.2  0. ]]
2. lambda = 10.500000, e = 5.00e-01, x = [[ 1.     -0.219   0.3905 -0.0476]]
3. lambda = 11.000000, e = 5.00e-01, x = [[ 1.     -0.3584  0.561  -0.1299]]
4. lambda = 11.480519, e = 4.81e-01, x = [[ 1.     -0.5133  0.7054 -0.233 ]]
5. lambda = 11.924208, e = 4.44e-01, x = [[ 1.     -0.6752  0.8219 -0.3447]]
6. lambda = 12.319040, e = 3.95e-01, x = [[ 1.     -0.8347  0.9123 -0.455 ]]
7. lambda = 12.659397, e = 3.40e-01, x = [[ 1.     -0.9842  0.9805 -0.5574]]
8. lambda = -14.478925, e = 2.71e+01, x = [[-0.8941  1.     -0.9218  0.5796]]
9. lambda = 14.554763, e = 2.90e+01, x = [[-0.8097  1.     -0.8647  0.588 ]]
10. lambda = 14.438515, e = 1.16e-01, x = [[-0.7498  1.     -0.821   0.5935]]
11. lambda = 14.351309, e = 8.72e-02, x = [[-0.7066  1.     -0.7876  0.5971]]
12. lambda = 14.285449, e = 6.59e-02, x = [[-0.6749  1.     -0.7621  0.5995]]
13. lambda = 14.235486, e = 5.00e-02, x = [[-0.6514  1.     -0.7425  0.6012]]
14. lambda = 14.197461, e = 3.80e-02, x = [[-0.6338  1.     -0.7275  0.6024]]
15. lambda = 14.168455, e = 2.90e-02, x = [[-0.6206  1.     -0.7161  0.6032]]
16. lambda = 14.146291, e = 2.22e-02, x = [[-0.6107  1.     -0.7073  0.6038]]
17. lambda = 14.129332, e = 1.70e-02, x = [[-0.6031  1.     -0.7005  0.6043]]
18. lambda = 14.116343, e = 1.30e-02, x = [[-0.5973  1.     -0.6953  0.6046]]
19. lambda = 14.106386, e = 9.96e-03, x = [[-0.5929  1.     -0.6913  0.6048]]
20. lambda = 14.098750, e = 7.64e-03, x = [[-0.5895  1.     -0.6883  0.605 ]]
21. lambda = 14.092890, e = 5.86e-03, x = [[-0.587   1.     -0.686   0.6052]]
22. lambda = 14.088391, e = 4.50e-03, x = [[-0.585   1.     -0.6842  0.6053]]
23. lambda = 14.084937, e = 3.45e-03, x = [[-0.5835  1.     -0.6828  0.6053]]
24. lambda = 14.082283, e = 2.65e-03, x = [[-0.5823  1.     -0.6817  0.6054]]
25. lambda = 14.080245, e = 2.04e-03, x = [[-0.5814  1.     -0.6809  0.6055]]
26. lambda = 14.078679, e = 1.57e-03, x = [[-0.5807  1.     -0.6803  0.6055]]
27. lambda = 14.077475, e = 1.20e-03, x = [[-0.5802  1.     -0.6798  0.6055]]
28. lambda = 14.076550, e = 9.25e-04, x = [[-0.5798  1.     -0.6794  0.6055]]
29. lambda = 14.075840, e = 7.11e-04, x = [[-0.5795  1.     -0.6791  0.6056]]
30. lambda = 14.075293, e = 5.46e-04, x = [[-0.5793  1.     -0.6789  0.6056]]
31. lambda = 14.074873, e = 4.20e-04, x = [[-0.5791  1.     -0.6787  0.6056]]
32. lambda = 14.074551, e = 3.23e-04, x = [[-0.5789  1.     -0.6786  0.6056]]
33. lambda = 14.074302, e = 2.48e-04, x = [[-0.5788  1.     -0.6785  0.6056]]
34. lambda = 14.074112, e = 1.91e-04, x = [[-0.5787  1.     -0.6784  0.6056]]
35. lambda = 14.073965, e = 1.47e-04, x = [[-0.5787  1.     -0.6784  0.6056]]
36. lambda = 14.073852, e = 1.13e-04, x = [[-0.5786  1.     -0.6783  0.6056]]
37. lambda = 14.073766, e = 8.66e-05, x = [[-0.5786  1.     -0.6783  0.6056]]
38. lambda = 14.073699, e = 6.66e-05, x = [[-0.5786  1.     -0.6783  0.6056]]
39. lambda = 14.073648, e = 5.12e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
40. lambda = 14.073609, e = 3.94e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
41. lambda = 14.073578, e = 3.03e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
42. lambda = 14.073555, e = 2.33e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
43. lambda = 14.073537, e = 1.79e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
44. lambda = 14.073523, e = 1.37e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
45. lambda = 14.073513, e = 1.06e-05, x = [[-0.5785  1.     -0.6782  0.6056]]
46. lambda = 14.073505, e = 8.12e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
47. lambda = 14.073499, e = 6.25e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
48. lambda = 14.073494, e = 4.80e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
49. lambda = 14.073490, e = 3.69e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
50. lambda = 14.073487, e = 2.84e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
51. lambda = 14.073485, e = 2.18e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
52. lambda = 14.073483, e = 1.68e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
53. lambda = 14.073482, e = 1.29e-06, x = [[-0.5785  1.     -0.6782  0.6056]]
54. lambda = 14.073481, e = 9.91e-07, x = [[-0.5785  1.     -0.6782  0.6056]]

El mayor valor característico es: 14.07348 y se obtuvo con 54 iteraciones
Vector característico asociado: [[-0.57846  1.      -0.67818  0.60561]]^T
```

Observe que en alguna iteración la estimación cambia de signo: ocurre cuando el componente de mayor magnitud del vector cambia de posición y de signo. Después de ese salto, el método sigue convergiendo.

## Menor valor característico

```python
#Método de las potencias inverso: se aplica el mismo método a la inversa de A,
#cuyo mayor valor característico es 1/lambda, con lambda el menor valor característico de A
A_inv=np.linalg.inv(A)

#Vector inicial
x0=np.zeros(n)
x0[0]=1
x0=x0.reshape(n,1) #Vector columna

maxIter=100
tol=1e-6
valCar0=-1000
for i in range(maxIter):
    x1=np.matmul(A_inv,x0)
    valCar=mayor(x1)
    x1=(1/valCar)*x1
    e=abs(valCar0-valCar)
    print(f"{i+1}. 1/lambda = {valCar:.6f}, e = {e:.2e}, x = {np.round(x1.T,4)}")
    if e<tol:
        break
    x0=x1
    valCar0=valCar

#Impresión de resultados
print(f"\nEl menor valor característico es: {np.round(1/valCar,5)} y se obtuvo con {i+1} iteraciones")
print(f"Vector característico asociado: {np.round(x1.T,5)}^T")

#Comprobación con numpy
print(f"\nValores característicos calculados con numpy: {np.round(np.sort(np.linalg.eigvals(A)),5)}")
```

```output
1. 1/lambda = 0.105071, e = 1.00e+03, x = [[ 1.      0.0888 -0.1969 -0.0579]]
2. 1/lambda = 0.110326, e = 5.26e-03, x = [[ 1.      0.1787 -0.3786 -0.18  ]]
3. 1/lambda = 0.115667, e = 5.34e-03, x = [[ 1.      0.2829 -0.5358 -0.3676]]
4. 1/lambda = 0.121033, e = 5.37e-03, x = [[ 1.      0.4113 -0.6632 -0.6168]]
5. 1/lambda = 0.126384, e = 5.35e-03, x = [[ 1.      0.5681 -0.7598 -0.918 ]]
6. 1/lambda = -0.165435, e = 2.92e-01, x = [[-0.7959 -0.5974  0.6587  1.    ]]
7. 1/lambda = 0.175669, e = 3.41e-01, x = [[-0.62   -0.5891  0.5401  1.    ]]
8. 1/lambda = 0.172923, e = 2.75e-03, x = [[-0.5083 -0.5873  0.4552  1.    ]]
9. 1/lambda = 0.171198, e = 1.73e-03, x = [[-0.4346 -0.5883  0.394   1.    ]]
10. 1/lambda = 0.170083, e = 1.12e-03, x = [[-0.3844 -0.5903  0.3495  1.    ]]
11. 1/lambda = 0.169344, e = 7.38e-04, x = [[-0.3497 -0.5926  0.3171  1.    ]]
12. 1/lambda = 0.168846, e = 4.98e-04, x = [[-0.3252 -0.5947  0.2934  1.    ]]
13. 1/lambda = 0.168504, e = 3.42e-04, x = [[-0.3079 -0.5965  0.276   1.    ]]
14. 1/lambda = 0.168266, e = 2.38e-04, x = [[-0.2954 -0.5979  0.2633  1.    ]]
15. 1/lambda = 0.168099, e = 1.67e-04, x = [[-0.2865 -0.599   0.254   1.    ]]
16. 1/lambda = 0.167980, e = 1.19e-04, x = [[-0.28   -0.5999  0.2472  1.    ]]
17. 1/lambda = 0.167895, e = 8.49e-05, x = [[-0.2753 -0.6005  0.2423  1.    ]]
18. 1/lambda = 0.167834, e = 6.10e-05, x = [[-0.2718 -0.601   0.2386  1.    ]]
19. 1/lambda = 0.167790, e = 4.41e-05, x = [[-0.2693 -0.6014  0.2359  1.    ]]
20. 1/lambda = 0.167758, e = 3.19e-05, x = [[-0.2675 -0.6017  0.234   1.    ]]
21. 1/lambda = 0.167735, e = 2.32e-05, x = [[-0.2662 -0.6019  0.2325  1.    ]]
22. 1/lambda = 0.167718, e = 1.69e-05, x = [[-0.2652 -0.602   0.2315  1.    ]]
23. 1/lambda = 0.167705, e = 1.23e-05, x = [[-0.2645 -0.6021  0.2307  1.    ]]
24. 1/lambda = 0.167696, e = 8.98e-06, x = [[-0.264  -0.6022  0.2302  1.    ]]
25. 1/lambda = 0.167690, e = 6.56e-06, x = [[-0.2636 -0.6023  0.2297  1.    ]]
26. 1/lambda = 0.167685, e = 4.80e-06, x = [[-0.2633 -0.6023  0.2294  1.    ]]
27. 1/lambda = 0.167682, e = 3.51e-06, x = [[-0.2631 -0.6024  0.2292  1.    ]]
28. 1/lambda = 0.167679, e = 2.57e-06, x = [[-0.263  -0.6024  0.2291  1.    ]]
29. 1/lambda = 0.167677, e = 1.88e-06, x = [[-0.2629 -0.6024  0.2289  1.    ]]
30. 1/lambda = 0.167676, e = 1.37e-06, x = [[-0.2628 -0.6024  0.2288  1.    ]]
31. 1/lambda = 0.167675, e = 1.01e-06, x = [[-0.2627 -0.6024  0.2288  1.    ]]
32. 1/lambda = 0.167674, e = 7.36e-07, x = [[-0.2627 -0.6024  0.2287  1.    ]]

El menor valor característico es: 5.96395 y se obtuvo con 32 iteraciones
Vector característico asociado: [[-0.26267 -0.60244  0.22874  1.     ]]^T

Valores característicos calculados con numpy: [ 5.96403  8.14344 10.81906 14.07348]
```

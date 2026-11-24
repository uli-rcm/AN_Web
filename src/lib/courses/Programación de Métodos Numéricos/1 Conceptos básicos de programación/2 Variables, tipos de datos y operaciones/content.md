---
number: 2
title: "Variables, tipos de datos y operaciones"
description: "Variables con tipado dinámico, tipos de datos, operaciones básicas y funciones matemáticas de NumPy."
---
El tipo de cada variable se define de forma dinámica, es decir, que se determina con las asignaciones que se hagan en ejecución. Así que una variable puede cambiar de tipo durante la ejecución. Para asignar se utiliza $\boxed{=}$. Ejemplo:

```python
x=10
print(x)
x="No soy un número"
print(x) #Es posible por el tipado dinámico
a=26
b="años"
print(f"Tengo {a} {b}")
```

```output
10
No soy un número
Tengo 26 años
```

## Tipos de datos

Los tipos de datos útiles para nuestros fines son los siguientes:

Tipo | Clase | Ejemplo
---|----|---
**str** | Cadena | 'Cadena'
**int** | Número entero | 42 o 456966786151987643
**float** | Número decimal | 3.1415927
**complex** | Número complejo | (4.5 + 3j)
**bool** | Booleano | True o False

En Python 3 los enteros (`int`) pueden ser tan grandes como se necesite, por lo que ya no existe el tipo `long` de Python 2. La función `type` indica el tipo de cualquier valor:

```python
print(type('Cadena'))
print(type(456966786151987643))
print(type(3.1415927))
print(type(4.5 + 3j))
print(type(True))
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'complex'>
<class 'bool'>
```

## Operaciones matemáticas básicas

```python
a=1
b=1+3j
c=7
d=1.5
e=15
print(a+b) #Suma
print(a-b) #Resta
print(c*d) #Producto
print(c/d) #Cociente
print(c**3) #Potencia
print(e%c) #Módulo
```

```output
(2+3j)
-3j
10.5
4.666666666666667
343
1
```

## Funciones matemáticas avanzadas

Para poder utilizar funciones matemáticas, como las funciones trigonométricas o trascendentes, se puede utilizar la librería numpy.

```python
import numpy as np
```

```python
np.sqrt(2)
```

```output
np.float64(1.4142135623730951)
```

```python
np.sin(np.pi/2)/5
```

```output
np.float64(0.2)
```

```python
np.pi
```

```output
3.141592653589793
```

```python
np.tan(0.5)
```

```output
np.float64(0.5463024898437905)
```

```python
np.sin(np.pi)
```

```output
np.float64(1.2246467991473532e-16)
```

```python
np.log(10)
```

```output
np.float64(2.302585092994046)
```

```python
np.e
```

```output
2.718281828459045
```

```python
np.log(np.e)
```

```output
np.float64(1.0)
```

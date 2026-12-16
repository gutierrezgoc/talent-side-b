# Side B - Taller práctico

## Ejercicio 1: Conociendo Side B

Siguiendo las instrucciones del [README.md](README.md), levanta la aplicación y explora sus funcionalidades:

- Catálogo de productos.
- Filtros por género y formato.
- Carrito de compra.
- Realización de pedidos.

Revisa la estructura del proyecto y explica cómo está organizada la arquitectura de la aplicación: componentes y sus responsabilidades.

## Ejercicio 2: Entorno y dependencias

Explora los archivos de configuración y construcción del proyecto.

1. Identifica las tecnologías necesarias para ejecutar Side B.
2. Explica cómo Docker permite reproducir este entorno en distintas máquinas sin necesidad de instalar todas estas herramientas localmente.


## Ejercicio 3: Separación entre código y configuración

Side B quiere realizar una promoción temporal con las siguientes condiciones:

- Gastos de envío de 2 €.
- Envío gratuito para pedidos iguales o superiores a 25 €.

1. Localiza dónde se definen estos valores y realiza los cambios sin modificar el código fuente.
2. Aplica la nueva configuración y comprueba su funcionamiento desde la tienda, explica qué cambios has realizado.
3. Explica por qué no ha sido necesario recompilar la aplicación.

## Ejercicio 4: Desarrollo vs. producción

Revisa la configuración actual de Side B y plantea qué aspectos deberían ser diferentes si la aplicación se ejecutara en producción:

- Credenciales y secretos.
- Niveles de logs.
- Seguridad.
- Configuración de los servicios.

Indica qué configuraciones deberían mantenerse fuera del código y qué información no debería versionarse en el repositorio de un proyecto real.

## Ejercicio 5: Modificación del código fuente

El equipo de marketing quiere renovar ligeramente la imagen de Side B.

Realiza los siguientes cambios:

1. Modifica el subtítulo de la cabecera de la tienda.
2. Cambia el color principal de la aplicación.
3. Aplica los cambios y comprueba el resultado en el navegador.

Explica qué archivos has modificado, qué ha sido necesario hacer para visualizar los cambios y en qué se diferencia este proceso del realizado al modificar las variables de entorno.


## Ejercicio 6: Persistencia de los datos

Realiza las siguientes comprobaciones:

1. Selecciona un disco del catálogo y anota su stock.
2. Realiza un pedido y comprueba que las existencias se han actualizado correctamente.
3. Detén y vuelve a levantar la aplicación:

   ```bash
   docker compose down
   docker compose up -d
   ```

4. Comprueba nuevamente el stock del producto.

A partir de los resultados obtenidos, explica:

- Por qué los datos se conservan a pesar de haber eliminado y recreado los contenedores.
- Cómo influye el archivo `data.sql` en la inicialización de los datos.
- Qué ocurriría si elimináramos también el volumen.
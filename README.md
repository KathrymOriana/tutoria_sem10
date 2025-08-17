# Obtener un Post y sus Comentarios

Este proyecto consiste en realizar peticiones asincrónicas utilizando `fetch` para obtener información de una API pública, de la cúal se **obtendrá un post específico** y luego se **listarán los comentarios relacionados con ese post**, simulando el estilo de una red social en consola.

## 🖥️ Preview

![Preview](./images/preview.png)

## 📌 ¿Qué hace el script?

1. Realiza una petición para obtener un post por su ID.
2. Muestra los datos del post en consola con formato legible.
3. Realiza una segunda petición para obtener los comentarios asociados al mismo post.
4. Muestra los comentarios en consola.

## 🔍 Estructura del código

### `ObtenerPost(postId)`

- La función recibe como parámetro el `postId`, que indica qué post se debe buscar.
- Utiliza `fetch` para hacer una solicitud a `https://jsonplaceholder.typicode.com/posts/${postId}` donde `${postId}` se reemplaza por el Id recibido.
- Realiza la petición, convierte la respuesta a formato JSON (`await respuesta.json()`) y extrae la información del post, que luego se muestra en consola con un formato legible.
- Finalmente, llama a la función `ObtenerComentarios(postId)` para obtener y mostrar los comentarios relacionados.

### `ObtenerComentarios(postId)`

- La función realiza una solicitud a `https://jsonplaceholder.typicode.com/comments?postId=${postId}`, donde se filtra los comentarios según el ID del post.
- Al recibir la respuesta, se convierte a JSON (`await respuesta.json()`), lo que da como resultado un array de objetos, donde cada objeto representa un comentario.
- Se utiliza forEach para iterar sobre cada comentario del array y mostrar cada uno en consola.

### ✅ Manejo de errores

Ambas funciones están envueltas en bloques `try/catch` para capturar errores de red o fallos en las peticiones, mostrando mensajes en consola.

## 📚 Fuente de datos

Este ejercicio utiliza datos de la API pública:
👉 [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)

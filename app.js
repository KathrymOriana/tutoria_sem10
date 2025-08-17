//Peticiones (fetch)

async function ObtenerPost(postId) {
    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        const post = await respuesta.json();
        console.log(`Post ${post.id}: `);
        console.log(`📝 Título: ${post.title}`);
        console.log(`📄 Contenido:\n    ${post.body.replace(/\n/g, '\n    ')}\n`);

        await ObtenerComentarios(postId);
    } catch (error) {
        console.error("Ocurrió un error al obtener el post: ",error.message)
    }
}

async function ObtenerComentarios(postId) {
    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comentarios = await respuesta.json();
        console.log("\nComentarios 🗨️: ");
        comentarios.forEach(comentario => {
            console.log(`  ${comentario.id}. Email: ${comentario.email}\n\t Nombre: ${comentario.name}`);
            console.log(`\t Contenido :\n     ${comentario.body.replace(/\n/g, '\n     ')}\n\n`);
        });
    } catch (error) {
        console.error("Ocurrió un error al obtener los comentarios: ",error.message)
    }
}

ObtenerPost(1);
export default function ContactoCard({ id,nombre, telefono, correo, etiqueta, eliminarContacto }) {
    return (
    <div className="card-contacto">;

        <h3 className="card-id">{id}</h3>
        <h3 className="card-nombre">{nombre}</h3>;
        {/* Teléfono */}
        <p className="card-linea">Telefono{telefono}</p>;
        {/* Correo */}
        <p className="card-linea">correo{correo}</p>
        {/* Etiqueta adicional, si existe (por ejemplo: &quot;Instructor&quot;, &quot;Cliente&quot;,
        &quot;Compañera&quot;) */}
        {etiqueta &&(
        <p className="card-etiqueta">{etiqueta}</p>

    )}

    <button onClick={() => eliminarContacto(id)}>Eliminar</button>
    
    </div>
);
}
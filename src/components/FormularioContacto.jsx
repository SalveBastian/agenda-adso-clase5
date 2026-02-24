import { useState } from "react";

function FormularioContacto({agregarContacto}){

    const [formulario, setFormulario] = useState({
        nombre: "",
        telefono: "",
        correo: "",
        etiqueta: ""
    });

    const handleChange = (e) => {
        const {name, value} = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    const handleSummit = (e) => {
        e.preventDefault();

        if (formulario.nombre.trim() === "" || formulario.telefono.trim() === "" || formulario.correo.trim() === "" || formulario.etiqueta.trim() === "" ) {
                alert("Todos los campos son obligatorios")
                return;
        }

        const nuevoContacto = {
            id: Date.now(),
            nombre: formulario.nombre,
            telefono: formulario.telefono,
            correo: formulario.correo,
            etiqueta: formulario.etiqueta
    
        };
       
        agregarContacto(nuevoContacto);

        setFormulario({
            nombre: "",
            telefono: "",
            correo: "",
            etiqueta: ""
        });
    };


    return(

        <form onSubmit={handleSummit} action="">

            <h2>Crear Contacto Nuevo</h2>

            <input type="text" name="nombre" placeholder="Nombre" value={formulario.nombre} onChange={handleChange} id="" />

            <input type="text" name="telefono" placeholder="Telefono" value={formulario.telefono} onChange={handleChange} id="" />

            <input type="text" name="correo" placeholder="Correo" value={formulario.correo}  onChange={handleChange} id="" />
            
            <input type="text" name="etiqueta" placeholder="Etiqueta" value={formulario.etiqueta} onChange={handleChange} id="" />

            <button type="submit">Agregar contacto</button>
        </form>

    );

}

export default FormularioContacto;
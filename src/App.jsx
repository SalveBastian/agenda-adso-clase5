import "./App.css"
import ContactoCard from "./components/ContactoCard";
import { useState, useEffect } from "react";
import FormularioContacto from "./components/FormularioContacto";


// export default function App() {
    
    
//     const [contacto, setContacto] = useState(() => {
//         const contactosGuardados = localStorage.getItem("contactos");

//         return contactosGuardados ? JSON.parse(contactosGuardados) : [];
    
    





//     });

//     useEffect(() => {
//     localStorage.setItem("contactos", JSON.stringify(contacto));
// }, [contacto]);

//     const agregarContacto = (contact) => {
//         setContacto([...contacto, contact]);
//     };

    
    

//     const contactos = [

//         {
//             id: 1,
//             nombre: "Carolina Pérez",
//             telefono: "3001234567",
//             correo: "carolina@sena.edu.co",
//             etiqueta: "Compañera"
//         },

//         {
//             id: 2,
//             nombre: "Juan Díaz",
//             telefono: "3019876543",
//             correo: "juan@sena.edu.co",
//             etiqueta: "Instructor"
//         },
        
//         {
//             id: 3,
//             nombre: "Luisa Martinez",
//             telefono: "3205557788",
//             correo: "luisa@sena.edu.co",
//             etiqueta: "Cliente"
//         },

//         {

//             id: 4,
//             nombre: "Nancy Ramos",
//             telefono: "3221116655",
//             correo: "nancyra@gmail.com",
//             etiqueta: "Familiar"
//         },

//         {
//             id: 5,
//             nombre: "coquito",
//             telefono: "3116547893",
//             correo: "coquito@sena.edu.co",
//             etiqueta: "Aprendiz"
//         }


//     ]

//     const eliminarContacto = (id) => {
//         setContacto(contacto.filter(c => c.id !== id));
//         };

//     return (
//         <main className="app-container">
//             <h1 className="app-title">AGENDA ADSO</h1>
//             <p className="app-subtitle">Contactos guardados</p>
//             {/* Recorremos el arreglo contactos y pintamos una tarjeta por cada uno */}

//             {contactos.map((c) => (
//                 <ContactoCard
//                 key={c.id}
//                 id={c.id}
//                 nombre={c.nombre}
//                 telefono={c.telefono}
//                 correo={c.correo}
//                 etiqueta={c.etiqueta}
//                 />
//             ))}

//             <p className="app-nota">
//             (Version 0.1 - solo lectura, sin agregar ni editar todavía)
//             </p>

//             <div>

//                 <FormularioContacto agregarContacto={agregarContacto}/>

//                 {contacto.map(contacto => (
//                     <ContactoCard
//                         key={contacto.id}
//                         id={contacto.id}
//                         nombre={contacto.nombre}
//                         telefono={contacto.telefono}
//                         correo={contacto.correo}
//                         etiqueta={contacto.etiqueta}
//                         eliminarContacto={eliminarContacto}
//                     />
//                 ))}
//             </div>
//         </main>
//     );

// }


export default function App() {

  
  const contactosIniciales = [
      {
        id: 1,
        nombre: "Carolina Pérez",
        telefono: "3001234567",
        correo: "carolina@sena.edu.co",
        etiqueta: "Compañera"
      },
      {
        id: 2,
        nombre: "Juan Díaz",
        telefono: "3019876543",
        correo: "juan@sena.edu.co",
        etiqueta: "Instructor"
      },
      {
        id: 3,
        nombre: "Luisa Martinez",
        telefono: "3205557788",
        correo: "luisa@sena.edu.co",
        etiqueta: "Cliente"
      },
      {
        id: 4,
        nombre: "Nancy Ramos",
        telefono: "3221116655",
        correo: "nancyra@gmail.com",
        etiqueta: "Familiar"
      },
      {
        id: 5,
        nombre: "Coquito",
        telefono: "3116547893",
        correo: "coquito@sena.edu.co",
        etiqueta: "Aprendiz"
      }
    ];
  
  
  
    const [contacto, setContacto] = useState(() => {
    const contactosGuardados = localStorage.getItem("contactos");

    if (contactosGuardados) {
      return JSON.parse(contactosGuardados);
    }

    // Contactos iniciales
    
  });

  // Guardar en localStorage cada vez que cambie contacto
  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(contacto));
  }, [contacto]);

  // Agregar contacto
  const agregarContacto = (contact) => {
    setContacto([...contacto, contact]);
  };

  // Eliminar contacto
  const eliminarContacto = (id) => {
    setContacto(contacto.filter(c => c.id !== id));
  };

  const resetearContactos = () => {
    setContacto(contactosIniciales);
    localStorage.removeItem("contactos");
    };

  return (
    <main className="app-container">
      <h1 className="app-title">AGENDA ADSO</h1>
      <p className="app-subtitle">Contactos guardados</p>

      {/* Formulario */}
      <FormularioContacto agregarContacto={agregarContacto} />

      {/* Lista de contactos */}
      {contacto.map((c) => (
        <ContactoCard
          key={c.id}
          id={c.id}
          nombre={c.nombre}
          telefono={c.telefono}
          correo={c.correo}
          etiqueta={c.etiqueta}
          eliminarContacto={eliminarContacto}
        />
      ))}

      <p className="app-nota">
        (Version 0.2 - ahora sí elimina correctamente)
      </p>

      <button onClick={resetearContactos}>
        Restablecer contactos
    </button>
    </main>
  );
}

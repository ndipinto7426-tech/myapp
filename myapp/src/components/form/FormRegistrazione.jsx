import { useState } from "react";

function FormRegistrazione() {
    const [form, setForm] = useState({
        nome: "",
        email: "",
        password: ""
    });

    const [errori, setErrori] = useState({});

    // aggiorna i campi
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // validazione
    const valida = () => {
        let nuoviErrori = {};

        if (!form.nome) {
            nuoviErrori.nome = "Nome obbligatorio";
        }

        if (!form.email.includes("@")) {
            nuoviErrori.email = "Email non valida";
        }

        if (form.password.length < 6) {
            nuoviErrori.password = "Minimo 6 caratteri";
        }

        return nuoviErrori;
    };

    // submit
    const handleSubmit = (e) => {
        e.preventDefault(); // blocca il refresh

        const err = valida();

        if (Object.keys(err).length > 0) {
            setErrori(err);
        } else {
            alert("Form inviato!");
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="nome"
                placeholder="Nome"
                value={form.nome}
                onChange={handleChange}
            />
            {errori.nome && <p>{errori.nome}</p>}

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
            />
            {errori.email && <p>{errori.email}</p>}

            <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
            />
            {errori.password && <p>{errori.password}</p>}

            <button type="submit">Invia</button>
        </form>
    );
}

export default FormRegistrazione;
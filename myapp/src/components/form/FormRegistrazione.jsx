import { useState } from "react";
import './FormRegistrazione.css';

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
        <form onSubmit={handleSubmit} className="registration-form">

            <div>
                <label htmlFor="nome">Nome</label>
                <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={form.nome}
                    onChange={handleChange}
                />
                {errori.nome && <p className="error">{errori.nome}</p>}
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                />
                {errori.email && <p className="error">{errori.email}</p>}
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                />
                {errori.password && <p className="error">{errori.password}</p>}
            </div>

            <button type="submit">Invia</button>
        </form>
    );
}

export default FormRegistrazione;
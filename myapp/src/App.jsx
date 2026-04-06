import './App.css'
import FormRegistrazione from "./components/form/FormRegistrazione.jsx";

function App() {

    return (
        <>
            <section id="center">

                <div>
                    <h1>Benvenuto nella nostra app</h1>
                    <p>
                        Registrati compilando il form sottostante
                    </p>
                </div>

                <FormRegistrazione/>
            </section>
        </>
    )
}

export default App

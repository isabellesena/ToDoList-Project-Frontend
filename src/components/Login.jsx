import { useState } from "react";
import { Link, useNavigate } from "react-router";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); 
    const navigate = useNavigate();

    async function handleSubmit(evento) {
        evento.preventDefault();
        setError("");

        try {
            const answer = await fetch("http://localhost:5174/login", {
                method: "POST",
                hearders: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!answer.ok) {
                throw new Error("Usuário ou senha inválidos");
            }

            const dados = await answer.json();
            localStorage.setItem("token", dados.access_token);
            navigate("/todos");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#D6E8F5] to-[#FADDE1] flex items-center justify-center">
            <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-sm text-center">
                <h1 className="text-[#F48FB1] font-bold text-2xl mb-5">Login</h1>

                {error && <div className="text-red-600 font-semibold mb-2">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300 outline-none"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300 outline-none"
                    />
                    <button
                        type="submit"
                        className="w-full py-3 mt-4 rounded-full bg-[#F48FB1] text-white font-semibold hover:bg-[#e87ca0] hover:scale-105 transition"
                        >
                            Login
                        </button>
                </form>

                <p className="mt-4 text-sm">
                    Ainda não possui uma conta?{" "}
                    <Link to="/register" className="text-[#F48FB1] font-semibold no underline">
                        Criar conta
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login; 
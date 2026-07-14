import { useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../services/api";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(evento) {
        evento.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("As senhas não coincidem");
            return;
        }

        try {
            await api.post("/register", { username, email, password });
            navigate("/login");
        } catch (erro) {
            const mensagem = erro.response?.data?.detail || "Não foi possível criar a sua conta";
            setError(mensagem);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#D6E8F5] to-[#FADDE1] flex items-center justify-center">
            <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-sm text-center">
                <h1 className="text-[#90CAF9] font-bold text-2xl mb-5">Criar conta</h1>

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
                            type="email"
                            placeholder="Email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                        <input
                            type="password"
                            placeholder="Confirme sua senha"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300"
                        />
                        <button
                            type="submit"
                            className="w-full py-3 px-5 mt-4 rounded-full bg-[#90CAF9] text-white font-semibold hover:bg-[#6fb3ec] hover:scale-105 transition"

                        >
                            Criar conta
                        </button>
                </form>

                <p className="mt-4 text-sm">
                    Já possui uma conta?{" "}
                    <Link to="/login" className="text-[#90CAF9] font-semibold no-underline">
                        Fazer login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;

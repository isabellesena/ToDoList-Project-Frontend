import { Link } from "react-router";

function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FADDE1] to-[#D6E8F5] flex flex-col">
            <header className="flex justify-end gap-4 p-6">
                <Link to="/login" className="px-6 py-2 rounded-full border border-[#F48FB1] font-semibold hover:bg-[#F48FB1] hover:text-white transition no-underline">
                Login
                </Link>
                <Link to="/register" className="px-6 py-2 rounded-full border border-[#F48FB1] font-bold bg-[#F48FB1] text-white transition no-underline">
                Crie uma conta
                </Link>
            </header>

            <main className="flex flex-1 items-center justify-between px-16">
                <div className="max-w-md">
                    <h1 className="text-6xl font-bold text-[#4A4A4A] mb-4">To-Do List</h1>
                    <p className="text-xl text-[#4A4A4A]">Ideal para organizar o seu dia a dia</p>
                </div>
                <div className="w-[420px] h-[320px] bg-white/50 border-2 border-dashed border-[#90CAF9] rounded-2xl flex items-center justify-center">
                    <span className="text-[#90CAF9] font-semibold">Imagem do projeto</span>
                </div>
            </main>
           </div> 
    );
}

export default Welcome;
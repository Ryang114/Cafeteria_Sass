import { useState } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

function Login() {

   const [MostrarSenha, SetMostrarSenha] = useState(false);

    function VerTipoSenha() {
        if (MostrarSenha === true) {
            return 'text';
        }
        return 'password';
    }

    function AlterarSenha() {
        if (MostrarSenha === true) {
            SetMostrarSenha(false)
        } else {
            SetMostrarSenha(true)
        }

    }

    const TipoSenha = VerTipoSenha();
    
    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-superficie border border-white/10 rounded-3xl p-10">
                <p className="font-titulo text-3xl font-bold text-dourado text-center">Cafena</p>
                <h1 className='font-titulo text-4xl font-bold text-center mt-6'>
                    Bem vindo {" "}
                    <span className='text-dourado'>de volta</span>k
                </h1>
                <p className='text-bege text-center mt-3'>
                    Entre para pedir seu cafe e retire no balcão.
                </p>
                <form className='flex flex-col gap-5 mt-10'>
                    <div>
                        <label htmlFor="Email" className='rotulo'>E-mail:</label>
                        <input id='Email' type="email" placeholder='voce@gmail.com' className='campo_texto' />
                    </div>

                                        <div>
                        <label htmlFor="Senha" className='rotulo'>Senha :</label>

                        <div className="relative">
                            <input id='Senha' type={TipoSenha} placeholder='Minimo 6 caracteres' className='campo_texto pr-12' />

                            <button type="button" onClick={AlterarSenha} className='absolute right-4 top-1/2 -translate-y-1/2 text-bege cursor-pointer'>
                                <Eye size={20} />
                            </button>
                        </div>
                    </div>

                    <button type="submit" className='botao_dourado'>Entrar</button>
                </form>
                <p className="text-bege text-center mt-8">Ainda não tem conta? {" "}
                    <Link to="/cadastro" className="font-bold text-dourado underline">Cadastre-se</Link>
                </p>
            </div>
        </main>
    );

}

export default Login
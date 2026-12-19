import { useState } from "react";
import { Eye } from "lucide-react";

function Cadastro() {

    const [MostrarSenha, SetMostrarSenha] = useState(false);
    const [MostrarConfirmacaoSenha, SetMostrarConfirmacaoSenha] = useState(false);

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

    function VerTipoConfirmacaoSenha() {
        if (MostrarConfirmacaoSenha === true) {
            return "text";
        }
        return "password";
    }

    function AlterarSenhaConfirmacao() {
        if (MostrarConfirmacaoSenha === false) {
            SetMostrarConfirmacaoSenha(true);
        } else {
            SetMostrarConfirmacaoSenha(false);
        }
    }

    const TipoSenha = VerTipoSenha();
    const TipoSenhaConfirmacao = VerTipoConfirmacaoSenha();

    return (
        <main className='min-h-screen flex items-center justify-center px-4 py-10'>
            <div className='w-full max-w-md bg-superficie border border-white/10 rounded-3xl p-10'>
                <p className='font-titulo text-3xl font-bold text-dourado text-center'>Cafena</p>
                <h1 className='font-titulo text-4xl font-bold text-center mt-6'>
                    Crie sua {" "}
                    <span className='text-dourado'>conta</span>
                </h1>

                <p className='text-bege text-center mt-3'>
                    Peça o seu cafe favorito e retire no balcão.
                </p>

                <form className='flex flex-col gap-5 mt-10'>
                    <div>
                        <label htmlFor="nome" className='rotulo'>Nome :</label>
                        <input id='nome' type="text" placeholder='Seu nome completo' className='campo_texto' />
                    </div>

                    <div>
                        <label htmlFor="Email" className='rotulo'>E-mail:</label>
                        <input id='Email' type="email" placeholder='voce@gmail.com' className='campo_texto' />
                    </div>

                    <div>
                        <label htmlFor="Senha" className='rotulo'>Senha :</label>
                        <div className="relative">
                            <input id='Senha' type={TipoSenha} placeholder='Minimo 6 caracteres' className='campo_texto pr-12' />

                            
                            <button type="button" onClick={AlterarSenha} className='absolute right-4 top-1/2 -translate-y-1/2 text-bege cursor-pointer pr-4'>
                                <Eye size={20} />
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="Confirmar_Senha" className='rotulo'>Confirmar sua senha :</label>
                        <div className="relative">
                            <input id='Confirmar_Senha' type={TipoSenhaConfirmacao} placeholder='Repita a sua senha' className='campo_texto' />

                            <button type="button" onClick={AlterarSenhaConfirmacao} className='absolute right-4 top-1/2 -translate-y-1/2 text-bege cursor-pointer pr-4'>
                                <Eye size={20} />
                            </button>
                        </div>
                    </div>

                    <button type="submit" className='botao_dourado'>Criar conta</button>
                </form>
                <p className="text-bege text-center mt-8">Já tem conta?{" "}
                    <a href="#" className="font-bold text-dourado underline">Entrar</a>
                </p>
            </div>
        </main>
    );
}

export default Cadastro;
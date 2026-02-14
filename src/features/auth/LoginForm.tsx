import { useNavigate } from "react-router";
import logoBussiness from "../../assets/Logo-ACEMA-2023-PNG-2.png.webp";
import { useState } from "react";
import { useNotification } from "../../hooks/useNotification";

const LoginForm = () => {
    const navigate = useNavigate();
    const { notify } = useNotification();

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [ email, setEmail] = useState("");
    const [ password, setPassword] = useState("");
    
    // useEffect(() => {
    //     const resposeFetch =  async () => {
    //         const response = await fetch("https://randomuser.me/api/0.8/?results=100", {
    //             method: "GET",
    //         })
    //         const data = await response.json();
    //         console.log("Respuesta del fetch:", data);
    //     }

    //     resposeFetch();
    // }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage(null);
        console.log("Intentando iniciar sesión con:", { email, password });
        try {

            const response = await fetch("https://randomuser.me/api/0.8/?results=100", {
                method: "GET",
            })

            if(!response.ok) {
                throw new Error(`Error en la API: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log("Respuesta del fetch:", data);

            const userFound = data.find(
            (user:unknown) => 
                (user as any).email === email &&
                (user as any).password === password
            )

            if(!userFound) {
                notify({
                    type: "error",
                    message: "Error al iniciar sesión",
                    description: "Credenciales incorrectas. Por favor, inténtalo de nuevo."
                })
            }

            notify({
                type: "success",
                message: "Inicio de sesión exitoso",
                description: "Has iniciado sesión correctamente. Redirigiendo al dashboard..."
            })
            setTimeout(() => {
                navigate("/dashboard");
            }, 1200);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            setErrorMessage("Error al iniciar sesión. Por favor, inténtalo de nuevo.");
            notify({
                type: "error",
                message: "Error al iniciar sesión",
                description: errorMessage || "Ocurrió un error inesperado. Por favor, inténtalo de nuevo."
            })
            setIsLoading(false);
        }
    }


    return (
        <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700 shadow-2xl rounded-2xl p-8">
            <div className="flex flex-col items-center mb-8">
                <div className="h-24 w-24 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg">
                   <img src={logoBussiness} alt="Logo de la empresa" className="mx-auto w-32 h-32 object-contain" />
                </div>
                <h2 className="text-center text-2xl font-bold text-blue-800">
                    Bienvenido
                </h2>
                <p className="text-slate-400 text-sm text-center mt-1">
                    Ingresa las credenciasles para continuar con el proceso de autenticación
                </p>
            </div>

            <form className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="correo@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg bg-slate-700 border border-slate-600 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                        Contraseña
                    </label>
                    <input
                        type="password"
                        placeholder="********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg bg-slate-700 border border-slate-600 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all duration-200 text-white font-semibold py-2 rounded-lg shadow-lg shadow-indigo-600/30 ${
                        isLoading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
                    }`}
                    >
                    {isLoading ? (
                        <>
                        <svg 
                            className="animate-spin h-5 w-5 text-white" 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            viewBox="0 0 24 24"
                        >
                            <circle 
                            className="opacity-25" 
                            cx="12" 
                            cy="12" 
                            r="10" 
                            stroke="currentColor" 
                            strokeWidth="4"
                            ></circle>
                            <path 
                            className="opacity-75" 
                            fill="currentColor" 
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                        </svg>
                        <span>Autenticando...</span>
                        </>
                    ) : (
                        "Iniciar sesión"
                    )}
                    </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
                ¿No tienes cuenta?{" "}
                <span className="text-indigo-400 hove:text-indigo-300 cursor-pointer transition">
                    Crear Cuenta
                </span>
            </p>
        </div>
    )
}

export default LoginForm;
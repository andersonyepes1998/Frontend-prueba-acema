import Navbar from "../../components/NavBar";
import DashboardCard from "./DashboardCard";

const DashboardPage = () => {
    return (
        <div className="min-h-screen bg-slate-900 transition-colors duration-300">
            <Navbar/>
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Usuarios
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Gestiona de todos los usuarios registrados
                        </p>
                    </div>
                </div>
                <DashboardCard/>
            </div>
        </div>
    )
}

export default DashboardPage;
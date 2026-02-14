import logoBussines from "../assets/Logo-ACEMA-2023-PNG-2.png.webp";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-indigo-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <div className=" flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-white flex items-center justify-center text-white font-bold shadow-md">
                        <img src={logoBussines} alt="ACEMA Logo"/>
                    </div>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                        Anderson Yepes
                    </span>
                </div>
                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <button className="bg-indigo-500 w-10 h-10 flex items-center justify-center rounded-lg hover:bg-blue-800 transition">
                        <svg className="w-5 h-5 text-gray-800 dark:text-white cursor-pointer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h11m0 0-4-4m4 4-4 4m-5 3H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h3"/>
                        </svg>
                    </button>
                </div>
            </div>
        </nav>

    );
}

export default Navbar;
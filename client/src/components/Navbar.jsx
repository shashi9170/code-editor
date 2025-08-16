function Navbar(){
    return (
        <nav className="bg-amber-100 px-6 py-4 flex justify-between items-center shadow-md">
            <h1 className="text-gray-700 text-xl font-bold">NeoIDE</h1>
            <div className="flex space-x-4">
                <button className="text-cyan-400 hover:text-black transition-colors">Home</button>
                <button className="text-cyan-400 hover:text-black transition-colors">About</button>
                <button className="text-cyan-400 hover:text-black transition-colors">Contact</button>
            </div>
        </nav>
    );
}
export default Navbar;
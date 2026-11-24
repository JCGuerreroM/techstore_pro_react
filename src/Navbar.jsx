function Navbar() {
return <nav>      
    <nav className='flex items-centrer justify-between px-8 py-4 bg-white border-b border-slate-200'>
        <div className="text-xl font-extrabold text-verde">
          TechStore Pro
        </div>
        <ul className="hidden md:flex gap-6 text-sm font-semibold text-text-dim">
          <li>Inicio</li>
          <li>Productos</li>
          <li>Nosotros</li>
          <li>Contacto</li>
        </ul>
        <button className="bg-verde text-white py-2 px-5 rounded-lg font-bold text-sm  transition-all duration-300 ease-in-out hover:scale-105 hover:bg-verde-dark active:scale-95 shadow-md animate-bounce">
          Login
        </button>
      </nav></nav>;
}
export default Navbar;
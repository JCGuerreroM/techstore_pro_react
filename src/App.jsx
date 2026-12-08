import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ProductCard from './ProductCard.jsx';
import Contador from './Contador.jsx';

const productos = [
  {
    nombre: "Mouse gamer",
    descripcion: "mouse caro, conexion de piedra, feo",
    precio: "99,900",
    imagen: "https://placehold.co/300x200",
    stock: 14
  },
  {
    nombre: "Teclado mecánico silencioso",
    descripcion: "suena como máquina de escribir de 1920, teclas duras, sin la letra E",
    precio: "145,000",
    imagen: "https://placehold.co/300x200",
    stock: 12
  },
  {
    nombre: "Monitor 4K curvo",
    descripcion: "resolución de calculadora, brillo que quema retinas, base de cartón",
    precio: "890,000",
    imagen: "https://placehold.co/300x200",
    stock: 11
  },
  {
    nombre: "Silla ergonómica pro",
    descripcion: "garantiza dolor de espalda en 5 minutos, rechina al respirar, color dudoso",
    precio: "420,500",
    imagen: "https://placehold.co/300x200",
    stock: 15
  },
  {
    nombre: "Audífonos inalámbricos",
    descripcion: "batería de 3 minutos, solo funciona el lado izquierdo, plástico barato",
    precio: "65,000",
    imagen: "https://placehold.co/300x200",
    stock: 34
  },
  {
    nombre: "Webcam Full HD",
    descripcion: "calidad de cámara de seguridad de banco, desenfoque permanente, sin micrófono",
    precio: "110,000",
    imagen: "https://placehold.co/300x200",
    stock: 78
  },
  {
    nombre: "Alfombrilla RGB XXL",
    descripcion: "luces que encandilan, bordes que raspan, olor a neumático nuevo",
    precio: "55,900",
    imagen: "https://placehold.co/300x200",
    stock: 53
  },
  {
    nombre: "Micrófono condensador estudio",
    descripcion: "capta hasta los pensamientos del vecino, cero filtro, cable de 10 centímetros",
    precio: "230,000",
    imagen: "https://placehold.co/300x200",
    stock: 23
  },
  {
    nombre: "Laptop ultra delgada",
    descripcion: "se calienta al abrir el bloc de notas, ventilador tipo turbina de avión",
    precio: "2,150,000",
    imagen: "https://placehold.co/300x200",
    stock: 25
  },
  {
    nombre: "Cargador carga rápida",
    descripcion: "carga 1% por hora, calienta lo suficiente para freír un huevo, gigante",
    precio: "49,900",
    imagen: "https://placehold.co/300x200",
    stock: 64
  },
  {
    nombre: "Memoria USB 1TB",
    descripcion: "capacidad real de 4MB, velocidad de transferencia de disquete, tapa perdida",
    precio: "75,000",
    imagen: "https://placehold.co/300x200",
    stock: 15
  }
]

function App() {

  const [busqueda, setBusqueda] = useState("")

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />
      {/*<Contador />*/}
      <div className="flex items-center gap-3">
        <input
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full max-w-md px-4 py-2 border-2 border-slate-200 rounded-lg"
        />
        <p className="text-sm text-texto-dim whitespace-nowrap">
          {productos.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase())).length} producto(s) encontrado(s)
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos
          .filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()))
          .map((p) => (
          <ProductCard key={p.nombre} nombre={p.nombre} descripcion={p.descripcion} precio={p.precio} imagen={p.imagen} stock={p.stock} />
        ))}
        
        {/*
        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ease-in-out hover:scale-105 ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXl9J1aETYr_pK771iPcVSTVBYaOJC8ZBVK4mth1CEhA&s=10" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Mouse Inalambrico</h3>
          <p className="text-texto-dim text-sm">Mouse ergonomico, conexion bluetooh</p>
          <p className="text-verde font-extrabold animate-pulse">$89.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white  transition-all duration-300 ease-in-out hover:scale-105 ">
          <img src="https://9to5google.com/wp-content/uploads/sites/4/2026/09/lenovo-yoga-pro-9n-3-copy.jpg?quality=82&strip=all" className="rounded-lg"/>
          <h3 className="font-bold text-lg">laptop yoga Lenovo</h3>
          <p className="text-texto-dim text-sm">Procesador sparck, 128gb Ram</p>
          <p className="text-verde font-extrabold animate-pulse">$1899.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ease-in-out hover:scale-105 ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQERGRSd1aVu6jtjg3vGAf_s1Rkrz5FMm4SDlsugRp2OW48aQIU7fjqQ79_&s=10" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Monitor 32"</h3>
          <p className="text-texto-dim text-sm">Full HD, 720Hz, panel MiniOled</p>
          <p className="text-verde font-extrabold animate-pulse">$1900.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white  transition-all duration-300 ease-in-out  hover:scale-105">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNE38mGmCcWAOVxri4twtG75IBDKkskA5sHU66N8ItMA&s=10" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Procesador </h3>
          <p className="text-texto-dim text-sm">Ryzen 99903dx</p>
          <p className="text-verde font-extrabold">$679.900</p>
        </div>
        
        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ease-in-out   hover:scale-105">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcPFMNSsx0MzK95dB9u7Tt5vq7ElrLL5PHHWnq5TW9Wg&s" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Grafica</h3>
          <p className="text-texto-dim text-sm">RTX 5090 ECO</p>
          <p className="text-verde font-extrabold">$99.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ease-in-out  hover:scale-105">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlR5u4JuQPnk76Erd91LyW9U8W0FZpyJ5TikPMW3QrMeEvOZho9kK8oVc&s=10" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Ram</h3>
          <p className="text-texto-dim text-sm">Ram 64gb Dr5 5600Mts</p>
          <p className="text-verde font-extrabold animate-pulse">$599.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ease-in-out   hover:scale-105">
          <img src="https://images.unsplash.com/photo-1794066171454-631d426ceeaf?w=400&h=300&fit=crop" className="rounded-lg"/>
          <h3 className="font-bold text-lg">audifonos</h3>
          <p className="text-texto-dim text-sm">auidifonos bluetooh</p>
          <p className="text-verde font-extrabold animate-pulse">$99.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105">
          <img src="https://images.unsplash.com/photo-1791394813075-f197f2337f9b?w=400&h=300&fit=crop" className="rounded-lg"/>
          <h3 className="font-bold text-lg">Ram</h3>
          <p className="text-texto-dim text-sm">Ram 64gb Dr5 5600Mts</p>
          <p className="text-verde font-extrabold animate-pulse">$599.900</p>
        </div> */}
        
      </section>
      {productos.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase())).length === 0 && (
        <p className="text-center text-texto-dim py-10">
          No se encontraron productos con ese nombre.
        </p>
      )}
      
      {/*<Footer/>*/}
      <footer className="flex justify-between items-center p-6 bg-texto text-white">
            <p>@ 2026 TechStore Pro</p>
            <p className="text-sm">Hecho con Tailwind CSS</p>
            <p className="text-sm">Hecho por JCGuerreroM</p>
      </footer>
    </main>
  )          
}

export default App

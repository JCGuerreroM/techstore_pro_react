import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

function App() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </div>
      </section>

      <Footer/>
    </main>
  )          
}

export default App

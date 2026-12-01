function ProductCard(props) {
    return (
        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105">
          <img src={props.imagen} className="rounded-lg"/>
          <h3 className="font-bold text-lg">{props.nombre}m</h3>
          <p className="text-texto-dim text-sm">{props.descripcion}</p>
          <p className="text-verde font-extrabold animate-pulse">{props.precio}</p>
          <p className="text-texto-dim text-xs">Stock: {props.stock} unidades</p>
        </div>
    );
}

export default ProductCard;
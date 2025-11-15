import { Link, useNavigate } from "react-router-dom"
import FiltroCategorias from "./FiltroCategorias"
import { useEffect, useState } from "react";
import { FaOpencart } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa";
import { formatCurrency, formatNumber } from "../util/funciones";


const Header = ({carrito, eliminarDelCarrito, vaciarCarrito, enviarPedido, actualizarCantidad}) => {
const [txtbuscar, setTxtbuscar] = useState('');

    const manejoTxt = (event) => {
        setTxtbuscar(event.target.value);
    };

    const navigate = useNavigate();
    const manejoEnvio = (event) => {
        event.preventDefault();
        if (!txtbuscar.trim()) {
            alert("Por favor, ingresa un término de búsqueda.");
            return;
        }
        navigate('/busquedas', {
             state: txtbuscar.trim(),
        });
        setTxtbuscar(''); // Opcional: limpiar el input después de enviar

    };
    const [total, setTotal] = useState(0);

    // Calcular total cada vez que cambia el carrito
    useEffect(() => {
        const suma = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
        setTotal(suma);
    }, [carrito]);
  return (
    <>
    <nav className="navbar NAVEGACION navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">GrandAxioma Conglomeration</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 p-2">
        <li className="nav-item">
          <Link to ={'/inicio'} className="nav-link active" aria-current="page" href="#">Inicio</Link>
        </li>
        <li className="nav-item">
          <Link to={'/movil'} className="nav-link" href="#">Movil</Link>
        </li>
        <li className="nav-item">
          <Link to={'/laptops'} className="nav-link" href="#">Laptops</Link>
        </li>
        <li className="nav-item">
          <Link to={'/comestibles'} className="nav-link" href="#">Comestibles</Link>
        </li>
       <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Dropdown
      </a>
      <ul className="dropdown-menu">
        <FiltroCategorias/>
      </ul>
    </li>

      </ul>
      <form className="d-flex" role="search" onSubmit={manejoEnvio}>
        <input value={txtbuscar} onChange={manejoTxt} className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
        <button className="btn btn-outline-success" type="submit">Buscar</button>
      </form>
      {carrito.length > 0 &&(
                        <button 
                            className="btn btn-outline-warning me-2" 
                            type="button" data-bs-toggle="offcanvas" 
                            data-bs-target="#offcanvasRight" 
                            aria-controls="offcanvasRight">
                            <div className="d-flex justify-content-between align-items-center gap-2">
                                <FaCartArrowDown /> <span className="badge bg-danger m-1">{carrito.length}</span>
                            </div>
                        </button>
                    )}
    </div>
  </div>
</nav>


<div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title" id="offcanvasRightLabel">Offcanvas right</h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div class="offcanvas-body">
    {carrito.length === 0 ? (
                    <p className="text-center">Tu carrito está vacío</p>
                ) : (
                    <>
                        {carrito.map((item, index) => (
                       
                            <div key={index} className='card mb-3'>
                                <div className='card-header p-0 text-center'>
                                    <img src={item.thumbnail} alt={item.title} className="img-fluid mb-2"  />
                                </div>
                                <div className='card-body text-center'>
                                    <p className='fs-4'><strong>{item.title}</strong></p> 
                                    <p className='text-warning fw-bold'>Precio: ${formatCurrency(item.price)} x {item.cantidad} = ${formatCurrency((item.price * item.cantidad).toFixed(2))}</p>
                                </div>
                                <div className='card-footer text-center'>
                                <div className="d-flex justify-content-center gap-3">
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                                    >
                                        + Agregar
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                                    >
                                        - Restar
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => eliminarDelCarrito(item.id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                                </div>
                            </div>


                     
                           
                        ))}
                        <hr />
                        <div className="text-end">
                            <p><strong>Total Productos:</strong> {formatNumber(carrito.reduce((acc, item) => acc + item.cantidad, 0))}</p>
                            <p><strong>Total a Pagar:</strong> ${formatCurrency(total.toFixed(2))}</p>
                        </div>
                        <div className="mt-3">
                            <button
                                className="btn btn-danger w-100 mb-2"
                                onClick={vaciarCarrito}
                            >
                                Vaciar Carrito
                            </button>
                            <button onClick={enviarPedido} className="btn btn-primary w-100">
                            📤 Enviar Pedido
                            </button>
                        </div>
                    </>
                )}
  </div>
</div>
</>


  )
}

export default Header

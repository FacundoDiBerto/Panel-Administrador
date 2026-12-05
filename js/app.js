import datos from "../data/data.json" with { type: "json" };
import { Producto } from "./clases.js";

const cuerpoTabla = document.querySelector("#cuerpo-tabla");

const cargarTabla = () => {
  datos.map((item) => {
    const fila = document.createElement("tr");

    const celdas = `<th>${item.nombre}</th>
      <td>$${item.precio}</td>
      <td>${item.categoria}</td>
      <td>
        <div>
          <button class="btn btn-warning"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-danger"><i class="bi bi-trash"></i></button>
        </div>
      </td>`;

    fila.innerHTML = celdas;
    cuerpoTabla.append(fila);
  });
};

cargarTabla();

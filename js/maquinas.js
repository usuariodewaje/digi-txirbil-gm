// Busca el lugar de la página donde aparecerán las máquinas.
var contenedorMaquinas = document.getElementById("lista-maquinas");
var estadoMaquinas = document.getElementById("estado-maquinas");

// Papaparse lee el archivo CSV como si fuera una hoja de pedidos.
Papa.parse("datos/maquinas.csv", {
  download: true,
  header: true,
  complete: function (resultado) {
    var maquinas = resultado.data;
    contenedorMaquinas.innerHTML = "";
    estadoMaquinas.textContent = "Hay " + maquinas.length + " máquinas en el taller.";

    maquinas.forEach(function (maquina) {
      if (!maquina.codigo) {
        return;
      }

      var tarjeta = document.createElement("article");
      tarjeta.className = "rounded-lg border border-slate-200 bg-white p-5 shadow-sm";

      var tipo = document.createElement("p");
      tipo.className = "text-sm font-bold text-amber-700";
      tipo.textContent = maquina.codigo + " · " + maquina.tipo;

      var nombre = document.createElement("h3");
      nombre.className = "mt-2 text-lg font-bold text-slate-900";
      nombre.textContent = maquina.nombre;

      var adquisicion = document.createElement("p");
      adquisicion.className = "mt-2 text-sm text-slate-600";
      adquisicion.textContent = "Adquisición: " + maquina.anio_adquisicion +
        " · " + maquina.turnos + " turnos";

      var coste = document.createElement("p");
      coste.className = "mt-1 text-sm text-slate-600";
      var costeFormateado = new Intl.NumberFormat("es-ES").format(
        Number(maquina.coste_hora_eur)
      );
      coste.textContent = "Coste: " + costeFormateado +
        " €/hora · Sección: " + maquina.seccion;

      tarjeta.appendChild(tipo);
      tarjeta.appendChild(nombre);
      tarjeta.appendChild(adquisicion);
      tarjeta.appendChild(coste);
      contenedorMaquinas.appendChild(tarjeta);
    });
  },
  error: function () {
    estadoMaquinas.textContent = "No se ha podido cargar el listado de máquinas.";
  }
});

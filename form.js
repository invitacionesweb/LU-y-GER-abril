// La URL de la planilla se toma del "action" del formulario en index.html
(function () {
  const form = document.forms['asistenciaform'];
  const boton = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (boton.disabled) return; // evita envíos dobles
    boton.disabled = true;

    Swal.fire({
      title: 'Enviando...',
      text: 'Por favor, esperá un momento',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: function () { Swal.showLoading(); }
    });

    fetch(form.action, { method: 'POST', body: new FormData(form) })
      .then(function (res) {
        if (!res.ok) throw new Error('Error de red');

        // Vuelve a dejar el formulario vacío y con un solo invitado
        const cantidad = document.getElementById('numeroPersonas');
        if (cantidad) {
          cantidad.value = '1';
          cantidad.dispatchEvent(new Event('change'));
        }
        form.reset();

        Swal.fire({
          icon: 'success',
          title: '¡Muchas gracias!',
          text: 'Recibimos tu respuesta.',
          confirmButtonText: 'Cerrar'
        });
      })
      .catch(function (error) {
        console.error(error);
        Swal.fire({
          icon: 'error',
          title: 'No se pudo enviar',
          text: 'Revisá tu conexión y probá de nuevo.',
          confirmButtonText: 'Cerrar'
        });
      })
      .finally(function () { boton.disabled = false; });
  });
})();
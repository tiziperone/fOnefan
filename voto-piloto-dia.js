// voto-piloto-dia.js
// Usa DRIVERS (de data.js) y recibe el cliente de Supabase como parámetro
/*controla la votacion de pilotos del dia, solo se puede votar si el usuario esta logueado
y haya pasado 45 minutos desde el inicio de la carrera y se cierra cuando termine la carrera*/
(function () {

const hora = ms => new Date(ms).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

async function iniciarVotoPiloto(sb, contenedor, carrera) {
    contenedor.innerHTML = '<p class="muted">Cargando votación…</p>';

    const { data: { session } } = await sb.auth.getSession();
    const { data: ventana } = await sb.from('ventanas_voto')
    .select('*').eq('carrera', carrera).maybeSingle();

    if (!ventana) {
        contenedor.innerHTML = '<p class="muted">La votación de esta carrera todavía no está disponible.</p>';
        return;
    }

    const abre = Date.parse(ventana.abre);
    const cierra = Date.parse(ventana.cierra);
    const estado = () => {
        const ahora = Date.now();
        if (ahora < abre) return 'antes';
        if (ahora <= cierra) return 'abierta';
        return 'cerrada';
    };

    // ¿Ya votó este usuario? Filtramos por user_id para no leer votos de otros usuarios
    let miVoto = null;
    if (session) {
      const { data } = await sb.from('votos_piloto_dia')
        .select('piloto')
        .eq('carrera', carrera)
        .eq('user_id', session.user.id)
        .maybeSingle();
      miVoto = data ? data.piloto : null;
    }

    async function mostrarConteo() {
      const { data: filas } = await sb.rpc('conteo_votos', { c: carrera });
      if (!filas || !filas.length) {
        return '<p class="muted">Todavía no hay votos.</p>';
      }
      // Solo agregados: nunca se muestra quién votó ni por quién votó cada usuario
      const total = filas.reduce((s, f) => s + Number(f.votos), 0);
      const top = filas.slice(0, 3);
      return `
        <p class="eyebrow">Podio provisorio</p>
        <ol class="votos-lista">
          ${top.map((f, i) => `
            <li><b>${i + 1}.</b> ${nombrePiloto(f.piloto)} · ${Math.round(Number(f.votos) / total * 100)}%</li>`).join('')}
        </ol>`;
    }

    async function render() {
      const e = estado();

      if (!session) {
        contenedor.innerHTML = e === 'abierta'
          ? '<p>Iniciá sesión para votar al piloto del día.</p>'
          : `<p class="muted">La votación abre a las ${hora(abre)} y cierra al terminar la carrera.</p>`;
        return;
      }

      if (e === 'antes') {
        contenedor.innerHTML = `<p class="muted">La votación abre a las ${hora(abre)}.</p>`;
        return;
      }

      if (e === 'cerrada' || miVoto) {
        const info = miVoto ? '<p class="muted">Tu voto ya está registrado.</p>' : '';
        contenedor.innerHTML = info + (await mostrarConteo());
        return;
      }

      // Ventana abierta y todavía no votó
      contenedor.innerHTML = `
        <p>Elegí tu piloto del día:</p>
        <div class="voto-grid">
          ${DRIVERS.map(d => `<button class="btn-sm" data-piloto="${d.id}">${d.name}</button>`).join('')}
        </div>
        <p class="voto-error" style="color:#fca5a5"></p>`;

      contenedor.querySelectorAll('[data-piloto]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const { error } = await sb.from('votos_piloto_dia').insert({
            carrera,
            piloto: btn.dataset.piloto,
            user_id: session.user.id
          });
          if (error) {
            contenedor.querySelector('.voto-error').textContent =
              'No se pudo registrar el voto. Revisá que la votación siga abierta.';
            return;
          }
          miVoto = btn.dataset.piloto;
          render();
        });
      });
    }

    function nombrePiloto(id) {
      const d = DRIVERS.find(x => x.id === id);
      return d ? d.name : id;
    }

    render();
  }

  window.iniciarVotoPiloto = iniciarVotoPiloto;
})();
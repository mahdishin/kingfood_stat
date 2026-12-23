/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

function getNowIsoLocal() {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 16);
    }

    document.addEventListener('DOMContentLoaded', () => {
      const start = document.getElementById('schedule_start');
      const end   = document.getElementById('schedule_end');

      if (start && !start.value) {
        start.value = getNowIsoLocal();
      }
      if (end && !end.value) {
        const d = new Date();
        d.setHours(d.getHours() + 1);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        end.value = d.toISOString().slice(0, 16);
      }
    });

/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

const defaultCenter = [45.4215, -75.6972];

  const EdmontonBounds = L.latLngBounds(
    [45.15, -76.20],
    [45.55, -75.30]
  );

  const map = L.map('map', {
    center: defaultCenter,
    zoom: 13,
    maxBounds: EdmontonBounds,
    maxBoundsViscosity: 0.8
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
  }).addTo(map);

  const latInput = document.getElementById('latitude');
  const lngInput = document.getElementById('longitude');
  const addrInput = document.getElementById('address_line');
  const postalInput = document.getElementById('postal_code');
  const houseInput = document.getElementById('house_number');

  let start = defaultCenter.slice();
  if(latInput.value && lngInput.value){
    start = [parseFloat(latInput.value), parseFloat(lngInput.value)];
    map.setView(start, 15);
  }

  const marker = L.marker(start, {draggable:true}).addTo(map);

  function unlock(){
    addrInput.disabled = false;
    postalInput.disabled = false;
    houseInput.disabled = false;
  }

  function lock(){
    addrInput.disabled = true;
    postalInput.disabled = true;
    houseInput.disabled = true;
  }

  function resetToDefault() {
    marker.setLatLng(defaultCenter);
    map.setView(defaultCenter, 13);
    latInput.value = '';
    lngInput.value = '';
    addrInput.value = '';
    lock();
  }

  async function validateLocation(lat, lng){
    const point = L.latLng(lat, lng);

    if (!EdmontonBounds.contains(point)) {
      alert('The selected location is outside Edmonton. Please choose a point within the city of Edmonton.');
      resetToDefault();
      return;
    }

    try {
      const res = await fetch(`/api/reverse-geocode?lat=${lat}&lon=${lng}`);
      const data = await res.json();
      const a = data.address || {};
      const displayName = data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;

      if (a.road || a.pedestrian || a.cycleway || a.footway) {
        latInput.value = lat.toFixed(6);
        lngInput.value = lng.toFixed(6);
        addrInput.value = displayName;
        unlock();
      } else {
        alert('This point does not appear to be a valid street address in Edmonton. Please select a location on a road or street.');
        resetToDefault();
      }
    } catch(e) {
      alert('Unable to verify the location. Please try again.');
      resetToDefault();
    }
  }

  marker.on('dragend', async e => {
    const {lat, lng} = e.target.getLatLng();
    await validateLocation(lat, lng);
  });

  map.on('click', async e => {
    const {lat, lng} = e.latlng;
    marker.setLatLng([lat, lng]);
    await validateLocation(lat, lng);
  });

  function onLocationFound(e) {
    const lat = e.latlng.lat;
    const lng = e.latlng.lng;
    marker.setLatLng([lat, lng]);
    map.setView([lat, lng], 15);
    validateLocation(lat, lng);
  }

  function onLocationError(e) {
    alert(e.message || "Could not get your location. Please allow location access in your browser settings.");
  }

  document.getElementById('btnFindLocation').addEventListener('click', function() {
    map.locate({
      setView: true,
      maxZoom: 16,
      enableHighAccuracy: true
    });
  });

  map.on('locationfound', onLocationFound);
  map.on('locationerror', onLocationError);

  const chk = document.getElementById('receiver_is_user');
  const rf = document.getElementById('receiverFields');
  rf.style.display = chk.checked ? 'none' : 'block';
  chk.addEventListener('change', () => {
    rf.style.display = chk.checked ? 'none' : 'block';
  });

  setTimeout(function() {
    map.invalidateSize();
  }, 400);

const roomForm = document.getElementById('roomForm');
const roomTableBody = document.querySelector('#roomTable tbody');

let roomData = JSON.parse(localStorage.getItem('roomData')) || {};

function renderTable() {
  roomTableBody.innerHTML = '';
  for (let i = 1; i <= 50; i++) {
    const data = roomData[i] || {
      guestName: '',
      status: 'Vacant',
      occupiedDate: '',
      leaveDate: '',
      guestPhoto: ''
    };

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${i}</td>
      <td>${data.guestName}</td>
      <td>${data.status}</td>
      <td>${data.occupiedDate}</td>
      <td>${data.leaveDate}</td>
      <td>${data.guestPhoto ? '<img src="' + data.guestPhoto + '" class="guest-img" />' : '-'}</td>
    `;
    roomTableBody.appendChild(row);
  }
}

roomForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const roomNumber = document.getElementById('roomNumber').value;
  const guestName = document.getElementById('guestName').value;
  const status = document.getElementById('roomStatus').value;
  const occupiedDate = document.getElementById('occupiedDate').value;
  const leaveDate = document.getElementById('leaveDate').value;
  const guestPhotoInput = document.getElementById('guestPhoto');

  const reader = new FileReader();
  reader.onload = function(event) {
    const guestPhoto = event.target.result;

    roomData[roomNumber] = {
      guestName,
      status,
      occupiedDate,
      leaveDate,
      guestPhoto
    };

    localStorage.setItem('roomData', JSON.stringify(roomData));
    renderTable();
    roomForm.reset();
  };

  if (guestPhotoInput.files[0]) {
    reader.readAsDataURL(guestPhotoInput.files[0]);
  } else {
    const guestPhoto = roomData[roomNumber]?.guestPhoto || '';
    roomData[roomNumber] = {
      guestName,
      status,
      occupiedDate,
      leaveDate,
      guestPhoto
    };
    localStorage.setItem('roomData', JSON.stringify(roomData));
    renderTable();
    roomForm.reset();
  }
});

window.onload = renderTable;
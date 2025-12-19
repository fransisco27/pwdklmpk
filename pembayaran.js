// Pembayaran Page Script

document.addEventListener('DOMContentLoaded', function() {
    console.log('Pembayaran page loaded');

    // Set current date
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        dateElement.textContent = 'Hari: ' + getCurrentDate();
    }

    // Populate kelas dropdown
    populateKelasDropdown('kelasFilterPembayaran');

    // Setup filter event
    const kelasFilterPembayaran = document.getElementById('kelasFilterPembayaran');
    if (kelasFilterPembayaran) {
        kelasFilterPembayaran.addEventListener('change', function() {
            const kelasId = this.value;
            console.log('Pembayaran kelas filter changed:', kelasId);
            if (kelasId) {
                displayPembayaranByKelas(kelasId);
            } else {
                document.getElementById('pembayaranTable').innerHTML = '<p>Pilih kelas terlebih dahulu</p>';
            }
        });
    }
});

function displayPembayaranByKelas(kelasId) {
    console.log('Displaying pembayaran for kelas:', kelasId);

    const siswa = dataSiswaPerKelas[kelasId];
    if (!siswa) {
        console.warn('Siswa data not found for:', kelasId);
        document.getElementById('pembayaranTable').innerHTML = '<p>Data pembayaran tidak ditemukan</p>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Nama Siswa</th>
                    <th>NISN</th>
                    <th>Kelas</th>
                    <th>SPP (Rp)</th>
                    <th>Status Pembayaran</th>
                </tr>
            </thead>
            <tbody>
    `;

    siswa.forEach((s, index) => {
        const pembayaran = Math.random();
        let status, statusClass;

        if (pembayaran > 0.6) {
            status = 'Lunas';
            statusClass = 'pembayaran-lunas';
        } else if (pembayaran > 0.3) {
            status = 'Sebagian';
            statusClass = 'pembayaran-sebagian';
        } else {
            status = 'Belum Bayar';
            statusClass = 'pembayaran-belum';
        }

        html += `
            <tr class="pembayaran-row" data-nisn="${s.nisn}" data-nama="${s.nama}" data-status="${status}">
                <td>${index + 1}</td>
                <td>${s.nama}</td>
                <td>${s.nisn}</td>
                <td>${s.kelas}</td>
                <td>Rp ${s.spk.toLocaleString('id-ID')}</td>
                <td><span class="pembayaran-badge ${statusClass}">${status}</span></td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    const pembayaranTable = document.getElementById('pembayaranTable');
    pembayaranTable.innerHTML = html;
    console.log('Pembayaran table displayed with', siswa.length, 'students');

    // Add click event to pembayaran rows
    document.querySelectorAll('.pembayaran-row').forEach(row => {
        row.addEventListener('click', function() {
            const nisn = this.getAttribute('data-nisn');
            const nama = this.getAttribute('data-nama');
            const status = this.getAttribute('data-status');
            console.log(`Klik pembayaran: ${nama} (${nisn}) - Status: ${status}`);
            
            // Highlight row
            document.querySelectorAll('.pembayaran-row').forEach(r => {
                r.style.backgroundColor = '';
            });
            this.style.backgroundColor = '#f0e5d8';
        });
    });
}

let dataCollection = JSON.parse(localStorage.getItem('mangroveData')) || [];
        dap: document.getElementById('dap').value,
        height: document.getElementById('height').value,
        offset: document.getElementById('offset').value,
        angle: document.getElementById('angle').value,
        direction: document.getElementById('direction').value,
        compartment: document.getElementById('compartment').value,
        notes: document.getElementById('notes').value,
        latitude: document.getElementById('latitude').value,
        longitude: document.getElementById('longitude').value,
        datetime: new Date().toLocaleString()
    };

    dataCollection.push(record);

    localStorage.setItem('mangroveData', JSON.stringify(dataCollection));

    counter++;

    localStorage.setItem('treeCounter', counter);

    updateTreeID();

    document.getElementById('status').innerText = 'Dados salvos com sucesso';

    clearForm();
}

function clearForm() {

    document.getElementById('dap').value = '';
    document.getElementById('offset').value = '';
    document.getElementById('angle').value = '';
    document.getElementById('notes').value = '';
    document.getElementById('latitude').value = '';
    document.getElementById('longitude').value = '';

    document.getElementById('height').value = '1.30';
}

function exportCSV() {

    if (dataCollection.length === 0) {
        alert('Nenhum dado salvo');
        return;
    }

    let csv = 'ID,Species,DAP,Height,Offset,Angle,Direction,Compartment,Notes,Latitude,Longitude,Datetime\n';

    dataCollection.forEach(item => {
        csv += `${item.id},${item.species},${item.dap},${item.height},${item.offset},${item.angle},${item.direction},${item.compartment},${item.notes},${item.latitude},${item.longitude},${item.datetime}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'mangrove_data.csv';
    a.click();
}

fetch('/records')
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById('table');

        table.innerHTML = `
            <tr>
                <th>ID</th>
                <th>First</th>
                <th>Last</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Eircode</th>
            </tr>
        `;

        if (data.length === 0) {
            table.innerHTML += `
                <tr>
                    <td colspan="6">No records found</td>
                </tr>
            `;
            return;
        }

        data.forEach(r => {
            table.innerHTML += `
                <tr>
                    <td>${r.id}</td>
                    <td>${r.first_name}</td>
                    <td>${r.last_name}</td>
                    <td>${r.email}</td>
                    <td>${r.phone}</td>
                    <td>${r.eircode}</td>
                </tr>
            `;
        });
    })
    .catch(err => {
        console.error('Fetch error:', err);
    });

const supabaseUrl = "https://vvrowirpuyrpqpnrsoih.supabase.co";

const supabaseKey = "sb_publishable_kDZyAjQpBCJdnTGsP48wkQ_JY4ibe9-";

const supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);
async function loadReservations() {

    const { data, error } = await supabaseClient
        .from("reservations")
        .select("*");

    if (error) {
        console.log(error);
        return;
    }

    const table = document.getElementById("reservationTable");

    table.innerHTML = "";

    data.forEach(item => {

        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.phone}</td>
                <td>${item.reservation_date}</td>
                <td>${item.reservation_time}</td>
                <td>${item.guests}</td>
                <td>${item.message}</td>
            </tr>
        `;

    });

}

loadReservations();
let travelData = null;

fetch("travel_recommendations_api.json")
.then(res => res.json())
.then(data => {
    travelData = data;
    console.log("Travel data loaded");
})
.catch(err => console.error(err));

function search() {

    const input = document.getElementById("search").value.toLowerCase();
    const results = document.getElementById("results");

    if (!travelData) {
        results.innerHTML = "<p>Loading data...</p>";
        return;
    }

    results.innerHTML = "";

    if (input.includes("beach")) {

        travelData.beaches.forEach(place => {
            showCard(place);
        });

    }

    else if (input.includes("temple")) {

        travelData.temples.forEach(place => {
            showCard(place);
        });

    }


    else if (input.includes("country")) {

        travelData.countries.forEach(country => {

            country.cities.forEach(city => {
                showCard(city);
            });

        });

    }

    else {
        results.innerHTML = "<p>No category matched. Try beach, temple or country.</p>";
    }

}

function showCard(place) {

    const results = document.getElementById("results");

    results.innerHTML += `
        <div class="card">
            <img src="images/${place.imageUrl}" width="250">
            <h3>${place.name}</h3>
            <p>${place.description}</p>
        </div>
    `;
}

function resetsearch() {
    document.getElementById("search").value = "";
    document.getElementById("results").innerHTML = "";
}

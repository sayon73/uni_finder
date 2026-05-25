// to process university lists from uni_info.json to uni_info.html

const univesity = [];

// gpt... 

const search = document.getElementById("search");
const result = document.getElementById("result");

fetch("uni_info.json")
    .then(response => response.json())

    .then(data => {
        universities = data;
        displayUniversities(universities);
    } );

function displayUniversities(data) {

    result.innerHTML = "";

    data.forEach(university => {

        result.innerHTML += `
            <div class="card">
                <div class="card_text">
                    <h2>${university.name}</h2>
                    <p><b>Country:</b> ${university.country}</p>
                    <p><b>Course:</b> ${university.course}</p>
                    <p><b>Fees:</b> ${university.fees}</p>

                    <a href="${university.link}" target="_blank">
                        Visit Website
                    </a>
                </div>
                <div class="card_image">
                    <img src="${university.image}">
                </div>
            </div>
        `;
    });
}

displayUniversities(univesity);

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const filtered = univesity.filter(u =>
        u.name.toLowerCase().includes(value) ||
        u.country.toLowerCase().includes(value) ||
        u.course.toLowerCase().includes(value)
    );

    displayUniversities(filtered);
});
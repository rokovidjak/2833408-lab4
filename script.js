const input = document.getElementById('country-input');
const button = document.getElementById('search-btn');
const spinner = document.getElementById('loading-spinner');
const countryInfo = document.getElementById('country-info');
const bordering = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');

async function searchCountry(countryName) {
    try {
        spinner.classList.remove('hidden');
        errorMessage.textContent = '';
        countryInfo.innerHTML = '';
        bordering.innerHTML = '';

        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        if (!response.ok) {
            throw new Error('Country not found');
        }

        const data = await response.json();
        const country = data[0];

        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;

        if (!country.borders) {
            bordering.innerHTML = `<p>No bordering countries</p>`;
        } else {
            for (let code of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
                const borderData = await borderResponse.json();
                const borderCountry = borderData[0];

                bordering.innerHTML += `
                    <div>
                        <p>${borderCountry.name.common}</p>
                        <img src="${borderCountry.flags.svg}" width="50">
                    </div>
                `;
            }
        }

    } catch (error) {
        errorMessage.textContent = 'Error: ' + error.message;
    } finally {
        spinner.classList.add('hidden');
    }
}

button.addEventListener('click', () => {
    searchCountry(input.value);
});

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        searchCountry(input.value);
    }
});
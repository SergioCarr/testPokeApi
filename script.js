document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('search-form');
    const input = document.getElementById('pokemon-input');
    const card = document.getElementById('pokemon-card');
    const errorMessage = document.getElementById('error-message');

    const imgElement = document.getElementById('poke-img');
    const idElement = document.getElementById('poke-id');
    const nameElement = document.getElementById('poke-name');
    const typesContainer = document.getElementById('poke-types');
    const heightElement = document.getElementById('poke-height');
    const weightElement = document.getElementById('poke-weight');
    const abilitiesContainer = document.getElementById('poke-abilities');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const query = input.value.trim().toLowerCase();
        if (!query) return;

        try {
            
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }

            const data = await response.json();
            updateUI(data);

        } catch (error) {
            card.classList.add('hidden');
            errorMessage.classList.remove('hidden');
        }
    });

    function updateUI(data) {
        
        errorMessage.classList.add('hidden');
        card.classList.remove('hidden');

        
        imgElement.src = data.sprites.other['official-artwork'].front_default;
        
        
        idElement.textContent = `#${String(data.id).padStart(3, '0')}`;
        
        nameElement.textContent = data.name;

        typesContainer.innerHTML = '';
        data.types.forEach(typeInfo => {
            const span = document.createElement('span');
            span.classList.add('type-badge');
            
            span.classList.add(`type-${typeInfo.type.name}`);
            
            span.textContent = typeInfo.type.name;
            typesContainer.appendChild(span);
        });
        
        heightElement.textContent = `${data.height / 10} m`;
        weightElement.textContent = `${data.weight / 10} kg`;

        abilitiesContainer.innerHTML = '';
        data.abilities.forEach(abilityInfo => {
            
            const abilityName = abilityInfo.ability.name.replace('-', ' '); 
            const span = document.createElement('span');
            span.classList.add('ability-badge');
            span.textContent = abilityName;
            abilitiesContainer.appendChild(span);
        });
    }
});
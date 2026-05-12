<script setup>
    import { ref } from "vue";
    import "../style.css";

    const API = import.meta.env.VITE_API_BASE_URL;

    const query = ref("");
    const results = ref([]);
    const finalAddress = ref(null);

    /**
     * search addresses
     */
    async function search() {
        finalAddress.value = null;
        if (query.value.length < 3) return;

        const res = await fetch(`${API}/api/inline?query=${query.value}`);
        const data = await res.json();
        results.value = data.addresses || [];
    }
</script>

<template>
    <h2>Inline Search</h2>

    <div class="autocomplete">
        <input v-model="query"
               placeholder="Street, city or postcode"
               @input="search" />

        <div class="autocomplete-list" v-if="results.length">
            <div class="autocomplete-item" 
                 v-for="r in results" 
                 :key="r.pac"
                 @click="finalAddress = r; results = []">
                <strong>{{ r.streetName }} {{ r.houseNumber }}</strong><br />
                {{ r.postCode }} {{ r.cityName }}
            </div>
        </div>
    </div>

    <pre v-if="finalAddress">Your selected address: {{ JSON.stringify(finalAddress, null, 2) }}</pre>
</template>
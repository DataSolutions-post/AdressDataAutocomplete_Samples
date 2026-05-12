<script setup>
    import { ref } from "vue";
    import "../style.css";

    const API = import.meta.env.VITE_API_BASE_URL;

    const postCode = ref("");
    const postResults = ref([]);
    const city = ref("");
    const cityResults = ref([]);
    const street = ref("");
    const streetResults = ref([]);
    const house = ref("");
    const houseResults = ref([]);
    const filterId = ref(null);
    const finalAddress = ref(null);

    /**
     * Fetch post codes
     */
    async function searchPostCode() {
        if (!postCode.value) return;

        const res = await fetch(`${API}/api/postcode?postCode=${postCode.value}`);
        const data = await res.json();
        postResults.value = data.addresses || [];
    }

    /**
     * Fetch city names
     */
    async function searchCities() {
        if (!city.value) return;

        const res = await fetch(`${API}/api/city?postCode=${postCode.value || 0}&city=${city.value}`);
        const data = await res.json();
        cityResults.value = data.addresses || [];
    }

    /**
     * Fetch streets
     */
    async function searchStreet() {
        if (!filterId.value) return;

        const res = await fetch(
            `${API}/api/street?streetName=${street.value}&filterId=${filterId.value}`
        );
        const data = await res.json();
        streetResults.value = data.addresses || [];
    }

    /**
     * Fetch house nubmers
     */
    async function searchHouse() {
        if (!filterId.value) return;

        const res = await fetch(
            `${API}/api/housenumber?houseNumber=${house.value}&filterId=${filterId.value}`
        );
        const data = await res.json();
        houseResults.value = data.addresses || [];
    }
</script>

<template>
    <h2>Hierarchical Search</h2>

    <div class="autocomplete">
        <input v-model="postCode"
               placeholder="Post code (e.g. 1010)"
               @input="searchPostCode" />

        <div class="autocomplete-list" v-if="postResults.length">
            <div class="autocomplete-item"
                 v-for="p in postResults"
                 :key="p.filterId"
                 @click="filterId = p.filterId; postCode = p.postCode; city = p.cityName; postResults = []">
                <strong>{{ p.postCode }}</strong> {{ p.cityName }}
            </div>
        </div>
    </div>

    <div class="autocomplete">
        <input v-model="city"
               placeholder="City (e.g. Wien)"
               @input="searchCities" />

        <div class="autocomplete-list" v-if="cityResults.length">
            <div class="autocomplete-item"
                 v-for="c in cityResults"
                 :key="c.filterId"
                 @click="filterId = c.filterId; postCode = c.postCode; city = c.cityName; cityResults = []">
                {{ c.postCode }} <strong>{{ c.cityName }}</strong>
            </div>
        </div>
    </div>

    <div class="autocomplete">
        <input v-model="street" placeholder="Street" @input="searchStreet" />
        <div class="autocomplete-list" v-if="streetResults.length">
            <div class="autocomplete-item"
                 v-for="s in streetResults"
                 :key="s.filterId"
                 @click="filterId = s.filterId; street = s.streetName; streetResults = []">
                {{ s.streetName }}
            </div>
        </div>
    </div>

    <div class="autocomplete">
        <input v-model="house" placeholder="House number" @input="searchHouse" />
        <div class="autocomplete-list" v-if="houseResults.length">
            <div class="autocomplete-item" 
                 v-for="h in houseResults" 
                 :key="h.pac"
                 @click="finalAddress = h; houseResults = []">
                {{ h.postCode }} {{ h.cityName }},
                {{ h.streetName }} {{ h.houseNumber }},
                PAC: {{ h.pac }}
            </div>
        </div>
    </div>

    <pre v-if="finalAddress">Your selected address: {{ JSON.stringify(finalAddress, null, 2) }}</pre>
</template>
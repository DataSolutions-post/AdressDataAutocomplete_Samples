<script setup>
    import "../style.css";
    import { ref } from "vue";

    const API = import.meta.env.VITE_API_BASE_URL;

    const form = ref({
        postCode: "",
        cityName: "",
        streetName: "",
        houseNumber: ""
    });

    const result = ref(null);
    const error = ref(null);

    /**
     * Execute validation
     */
    async function validate() {
        result.value = null;
        error.value = null;

        const res = await fetch(`${API}/api/validate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form.value)
        });

        if (res.ok) {
            const data = await res.json();
            result.value = data.addresses?.[0] || null;
        } else {
            error.value = `Validation failed: ${res.statusText}`;
        }
    }
</script>

<template>
    <h2>Validate Address</h2>

    <div class="validate-form">
        <input v-model="form.postCode" placeholder="Post code" />
        <input v-model="form.cityName" placeholder="City" />
        <input v-model="form.streetName" placeholder="Street" />
        <input v-model="form.houseNumber" placeholder="House number" />
    
        <button @click="validate">Validate</button>
    </div>


    <p v-if="result">
        ✅ {{ result.postCode }} {{ result.cityName }},
        {{ result.streetName }} {{ result.houseNumber }},
        PAC: {{result.pac}}

        <pre>Address details: {{ JSON.stringify(result, null, 2) }}</pre>
    </p>
    <p v-if="error" style="color: red">❌ {{ error }}</p>
</template>
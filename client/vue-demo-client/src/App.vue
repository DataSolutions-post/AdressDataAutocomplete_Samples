<script setup>
    import HierarchicalSearch from "./components/HierarchicalSearch.vue";
    import InlineSearch from "./components/InlineSearch.vue";
    import Validate from "./components/Validate.vue";

    import { ref } from "vue";

    const selectedMethod = ref("2");

</script>

<template>
    <main style="padding:2rem;font-family:Arial">
        <h1>ADA Demo</h1>

        <select v-model="selectedMethod" class="method-select">
            <option value="0">Hierarchical search</option>
            <option value="1">Inline search</option>
            <option value="2">Validation</option>
        </select>

        <HierarchicalSearch v-if="selectedMethod == 0" />
        <InlineSearch v-if="selectedMethod == 1" />
        <Validate v-if="selectedMethod == 2" />
    </main>
</template>

<style>
</style>
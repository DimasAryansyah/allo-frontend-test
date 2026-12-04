<template>
    <v-container class="py-8">
        <div class="d-flex justify-space-between align-center mb-6">
            <div>
                <h1 class="text-h4 font-weight-bold">SpaceX Rockets</h1>
                <p class="text-grey">Explore SpaceX rocket collections</p>
            </div>

            <v-btn color="primary" @click="dialog = true">
                Add Rocket
            </v-btn>
        </div>

        <v-row class="mb-4">
            <v-col cols="12" md="8">
                <v-text-field v-model="search" label="Search rocket" prepend-inner-icon="mdi-magnify" variant="outlined"
                    density="comfortable" hide-details />
            </v-col>

            <v-col cols="12" md="4">
                <v-select v-model="sortBy" :items="['Name A-Z', 'Name Z-A']" label="Sort by" variant="outlined"
                    density="comfortable" hide-details />
            </v-col>
        </v-row>

        <v-alert v-if="rocketStore.error" type="error" class="mb-4">
            {{ rocketStore . error }}
            <v-btn variant="text" @click="rocketStore.fetchRockets()">
                Retry
            </v-btn>
        </v-alert>

        <div v-if="rocketStore.loading" class="text-center pa-10">
            <v-progress-circular indeterminate color="primary" />
            <p class="mt-3">Loading rockets...</p>
        </div>

        <v-row v-else>
            <v-col v-for="rocket in filteredRockets" :key="rocket.id" cols="12" sm="6"
                md="4">
                <RocketCard :rocket="rocket" />
            </v-col>

            <v-col v-if="filteredRockets.length === 0" cols="12">
                <v-alert type="info">
                    No rockets found.
                </v-alert>
            </v-col>
        </v-row>


        <v-dialog v-model="dialog" max-width="500">
            <v-card>
                <v-card-title>Add New Rocket</v-card-title>

                <v-form ref="formRef" @submit.prevent="addRocket">
                    <v-card-text>
                        <v-text-field v-model="form.full_name" label="Rocket Name"
                            :rules="[
                                (value: string) => !!value?.trim() || 'Rocket name is required'
                            ]"
                            required />

                        <v-textarea v-model="form.description" label="Description" />

                        <v-text-field v-model="form.image_url" label="Image URL"
                            :rules="[
                                (value: string) =>
                                !value || /^https?:\/\/.+/i.test(value) || 'Enter a valid image URL'
                            ]" />

                        <v-text-field v-model.number="form.launch_cost" label="Launch Cost" type="number"
                            :rules="[
                                (value: number | null) =>
                                value === null || value >= 0 || 'Launch cost cannot be negative'
                            ]" />

                        <v-text-field v-model="form.maiden_flight" label="Maiden Flight" />

                        <v-text-field v-model="form.country_code" label="Country Code" />
                    </v-card-text>

                    <v-card-actions>
                        <v-spacer />
                        <v-btn @click="dialog = false">Cancel</v-btn>
                        <v-btn color="primary" type="submit">Save</v-btn>
                    </v-card-actions>
                </v-form>
            </v-card>
        </v-dialog>

        <v-snackbar v-model="snackbar" color="success" timeout="3000">
            {{ successMessage }}
        </v-snackbar>

    </v-container>
</template>

<script setup lang="ts">
    import {
        computed,
        onMounted,
        reactive,
        ref
    } from 'vue'
    import RocketCard from '@/components/RocketCard.vue'
    import {
        rocketStore
    } from '@/stores/rocketStore'
    import type {
        RocketForm
    } from '@/types/rocket'

    const search = ref('')
    const sortBy = ref('Name A-Z')
    const dialog = ref(false)

    const formRef = ref()
    const snackbar = ref(false)
    const successMessage = ref('')

    const form = reactive < RocketForm > ({
        full_name: '',
        description: '',
        image_url: '',
        launch_cost: null,
        maiden_flight: '',
        country_code: ''
    })

    const filteredRockets = computed(() => {
        const result = rocketStore.rockets.filter(rocket =>
            rocket.full_name.toLowerCase().includes(search.value.toLowerCase())
        )

        return result.sort((a, b) => {
            return sortBy.value === 'Name A-Z' ?
                a.full_name.localeCompare(b.full_name) :
                b.full_name.localeCompare(a.full_name)
        })
    })

    async function addRocket() {
        const {
            valid
        } = await formRef.value.validate()

        if (!valid) return

        rocketStore.addRocket({
            ...form
        })

        successMessage.value = 'Rocket successfully added!'
        snackbar.value = true

        Object.assign(form, {
            full_name: '',
            description: '',
            image_url: '',
            launch_cost: null,
            maiden_flight: '',
            country_code: ''
        })

        formRef.value.resetValidation()
        dialog.value = false
    }

    onMounted(() => {
        rocketStore.fetchRockets()
    })
</script>

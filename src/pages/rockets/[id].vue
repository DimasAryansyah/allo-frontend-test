
<template>
  <v-container class="py-8">
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-6"
      @click="$router.push('/')"
    >
      Back to Rockets
    </v-btn>

    <div v-if="loading" class="text-center pa-10">
      <v-progress-circular indeterminate color="primary" />
      <p class="mt-3">Loading rocket details...</p>
    </div>

    <v-alert v-else-if="error" type="error">
      {{ error }}
    </v-alert>

    <v-card v-else-if="rocket" rounded="lg" elevation="2">
      <v-img
        :src="rocket.image_url || 'https://placehold.co/1000x500?text=No+Image'"
        height="350"
        cover
      />

      <v-card-text class="pa-6">
        <h1 class="text-h4 font-weight-bold mb-4">
          {{ rocket.full_name }}
        </h1>

        <p class="text-body-1 mb-6">
          {{ rocket.description || 'No description available.' }}
        </p>

        <v-divider class="mb-4" />

        <h2 class="text-h6 font-weight-bold mb-4">
          Rocket Information
        </h2>

        <v-row>
          <v-col cols="12" sm="6">
            <p class="text-grey">Launch Cost</p>
            <p class="font-weight-medium">
              {{ formatCost(rocket.launch_cost) }}
            </p>
          </v-col>

          <v-col cols="12" sm="6">
            <p class="text-grey">Country</p>
            <p class="font-weight-medium">
              {{ rocket.manufacturer?.country_code || 'N/A' }}
            </p>
          </v-col>

          <v-col cols="12" sm="6">
            <p class="text-grey">Maiden Flight</p>
            <p class="font-weight-medium">
              {{ rocket.maiden_flight || 'N/A' }}
            </p>
          </v-col>

          <v-col cols="12" sm="6">
            <p class="text-grey">Rocket ID</p>
            <p class="font-weight-medium">
              {{ rocket.id }}
            </p>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { rocketStore } from '@/stores/rocketStore'
import type { Rocket } from '@/types/rocket'

const route = useRoute()

const rocket = ref<Rocket | null>(null)
const loading = ref(true)
const error = ref('')

function formatCost(cost: number | null) {
  if (cost === null) return 'N/A'

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(cost)
}

onMounted(async () => {
  try {
    const id = Number(route.params.id)

    if (Number.isNaN(id)) {
      throw new Error('Invalid rocket ID')
    }

    rocket.value = await rocketStore.fetchRocketDetail(id)

    if (!rocket.value) {
      throw new Error('Rocket not found')
    }
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Failed to load rocket details'
  } finally {
    loading.value = false
  }
})
</script>

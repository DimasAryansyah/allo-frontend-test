<template>
  <v-card class="h-100" rounded="lg" elevation="2">
    <v-img
      :src="rocket.image_url || 'https://placehold.co/600x400?text=No+Image'"
      height="200"
      cover
    />

    <v-card-title>
      {{ rocket.full_name }}
    </v-card-title>

    <v-card-text>
      {{ rocket.description || 'No description available.' }}
    </v-card-text>

    <v-card-actions>
      <v-btn
        color="primary"
        variant="flat"
        @click="$router.push(`/rockets/${rocket.id}`)"
      >
        View Details
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Rocket } from '@/types/rocket'

defineProps<{
  rocket: Rocket
}>()
</script>

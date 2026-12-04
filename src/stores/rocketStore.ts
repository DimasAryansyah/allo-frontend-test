import { reactive } from "vue";
import type { Rocket, RocketForm } from "@/types/rocket";
import { getRockets, getRocketDetail } from "@/services/rocketService";

const savedRockets = localStorage.getItem("localRockets");

export const rocketStore = reactive({
  rockets: [] as Rocket[],
  localRockets: savedRockets ? (JSON.parse(savedRockets) as Rocket[]) : [],
  loading: false,
  error: "",

  async fetchRockets() {
    this.loading = true;
    this.error = "";

    try {
      const apiRockets = await getRockets();
      this.rockets = [...this.localRockets, ...apiRockets];
    } catch (error) {
      this.error =
        error instanceof Error ? error.message : "Something went wrong";
    } finally {
      this.loading = false;
    }
  },

  async fetchRocketDetail(id: number) {
    const existingRocket = this.rockets.find((rocket) => rocket.id === id);

    if (existingRocket) {
      return existingRocket;
    }

    return await getRocketDetail(id);
  },

  addRocket(form: RocketForm) {
    const newRocket: Rocket = {
      id: -Date.now(),
      full_name: form.full_name,
      description: form.description,
      image_url: form.image_url || null,
      launch_cost: form.launch_cost,
      maiden_flight: form.maiden_flight || null,
      manufacturer: {
        country_code: form.country_code || null,
      },
    };

    this.localRockets.unshift(newRocket);
    this.rockets.unshift(newRocket);

    localStorage.setItem("localRockets", JSON.stringify(this.localRockets));
  },
});

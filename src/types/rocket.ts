export interface Rocket {
  id: number
  full_name: string
  image_url: string | null
  description: string | null
  launch_cost: number | null
  maiden_flight: string | null
  manufacturer?: {
    country_code?: string | null
  } | null
}

export interface RocketForm {
  full_name: string
  description: string
  image_url: string
  launch_cost: number | null
  maiden_flight: string
  country_code: string
}

export interface RocketApiResponse {
  results: Rocket[]
}

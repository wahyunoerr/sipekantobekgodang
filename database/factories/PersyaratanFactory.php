<?php

namespace Database\Factories;

use App\Models\Persyaratan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Persyaratan>
 */
class PersyaratanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->word(),
        ];
    }
}

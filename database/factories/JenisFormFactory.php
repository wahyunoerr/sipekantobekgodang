<?php

namespace Database\Factories;

use App\Models\JenisForm;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JenisForm>
 */
class JenisFormFactory extends Factory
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

<?php

namespace Database\Seeders;

use App\Models\Item;
use App\Models\User;
use Illuminate\Database\Seeder;

class ItemUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void {
        $items = Item::all();
        $ownedItems01 = $items->pluck('id')->values();
        $ownedItems02 = [];

         // ランダムに1000件生成
        User::findOrFail(1)->items()->attach(
            fake()->randomElements($ownedItems01, 1000, true)
        );
        User::findOrFail(2)->items()->sync($ownedItems02);
    }
}

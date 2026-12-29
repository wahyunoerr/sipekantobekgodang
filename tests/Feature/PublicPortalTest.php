<?php

use App\Support\FormulirPengantarRegistry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('public portal home renders village profile and submission services', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->has('jenisSurats')
            ->has('auth')
        );
});

test('public portal exposes login for letter submission', function () {
    $this->get('/login')->assertOk();
});

test('public village profile, news, and activity pages are available', function () {
    $this->get('/profil-kelurahan')->assertOk();
    $this->get('/berita')->assertOk();
    $this->get('/kegiatan')->assertOk();
});

test('public referral forms page renders all 6 downloadable docx templates', function () {
    $this->get('/formulir-pengantar')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('FormulirPengantar')
            ->has('forms', 6)
        );

    foreach (FormulirPengantarRegistry::all() as $form) {
        $filePath = public_path(ltrim($form['url'], '/'));
        expect(is_file($filePath))->toBeTrue();
    }
});

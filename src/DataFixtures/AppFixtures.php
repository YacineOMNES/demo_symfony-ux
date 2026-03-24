<?php

namespace App\DataFixtures;

use App\Entity\Etudiant;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class AppFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $etudiants = [
            ['Jean', 'Dupont'],
            ['Marie', 'Martin'],
            ['Pierre', 'Bernard'],
            ['Sophie', 'Petit'],
            ['Lucas', 'Robert'],
            ['Camille', 'Richard'],
            ['Thomas', 'Durand'],
            ['Julie', 'Moreau'],
            ['Nicolas', 'Simon'],
            ['Laura', 'Laurent'],
        ];

        foreach ($etudiants as $position => [$prenom, $nom]) {
            $etudiant = new Etudiant();
            $etudiant->setPrenom($prenom);
            $etudiant->setNom($nom);
            $etudiant->setEmail(strtolower($prenom . '.' . $nom . '@universite.fr'));
            $etudiant->setPosition($position);

            $manager->persist($etudiant);
        }

        $manager->flush();
    }
}

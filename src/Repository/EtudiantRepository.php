<?php

namespace App\Repository;

use App\Entity\Etudiant;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class EtudiantRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Etudiant::class);
    }

    /**
     * @return Etudiant[]
     */
    public function findAllOrderedByPosition(): array
    {
        return $this->createQueryBuilder('e')
            ->orderBy('e.position', 'ASC')
            ->getQuery()
            ->getResult();
    }
}

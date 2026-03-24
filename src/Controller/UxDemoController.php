<?php

namespace App\Controller;

use App\Entity\Etudiant;
use App\Repository\EtudiantRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class UxDemoController extends AbstractController
{
    #[Route('/', name: 'ux_demo_index')]
    public function index(): Response
    {
        return $this->render('ux_demo/index.html.twig');
    }

    #[Route('/etudiants', name: 'etudiant_index', methods: ['GET'])]
    public function etudiantIndex(Request $request, EtudiantRepository $etudiantRepository): Response
    {
        return $this->render('ux_demo/etudiant/index.html.twig', [
            'etudiants' => $etudiantRepository->findAllOrderedByPosition(),
            'selected_etudiant_id' => $request->getSession()->get('selected_etudiant_id'),
        ]);
    }

    #[Route('/etudiants/new', name: 'etudiant_new', methods: ['GET', 'POST'])]
    public function etudiantNew(Request $request, EntityManagerInterface $entityManager, EtudiantRepository $etudiantRepository): Response
    {
        if ($request->isMethod('POST')) {
            $nom = (string) $request->request->get('nom', '');
            $prenom = (string) $request->request->get('prenom', '');
            $email = (string) $request->request->get('email', '');

            $position = 0;
            $etudiants = $etudiantRepository->findAllOrderedByPosition();
            if ($etudiants !== []) {
                $lastEtudiant = $etudiants[count($etudiants) - 1];
                $position = $lastEtudiant->getPosition() + 1;
            }

            $etudiant = new Etudiant();
            $etudiant
                ->setNom($nom)
                ->setPrenom($prenom)
                ->setEmail($email)
                ->setPosition($position);

            $entityManager->persist($etudiant);
            $entityManager->flush();

            return $this->redirectToRoute('etudiant_index');
        }

        return $this->render('ux_demo/etudiant/new.html.twig');
    }

    #[Route('/etudiants/{id}/edit', name: 'etudiant_edit', methods: ['GET', 'POST'])]
    public function etudiantEdit(Request $request, Etudiant $etudiant, EntityManagerInterface $entityManager): Response
    {
        if ($request->isMethod('POST')) {
            $etudiant
                ->setNom((string) $request->request->get('nom', ''))
                ->setPrenom((string) $request->request->get('prenom', ''))
                ->setEmail((string) $request->request->get('email', ''));

            $entityManager->flush();

            return $this->redirectToRoute('etudiant_index');
        }

        return $this->render('ux_demo/etudiant/edit.html.twig', [
            'etudiant' => $etudiant,
        ]);
    }

    #[Route('/etudiants/{id}/delete', name: 'etudiant_delete', methods: ['POST'])]
    public function etudiantDelete(Etudiant $etudiant, EntityManagerInterface $entityManager): Response
    {
        $entityManager->remove($etudiant);
        $entityManager->flush();

        return $this->redirectToRoute('etudiant_index');
    }

    #[Route('/etudiants/{id}/select', name: 'etudiant_select', methods: ['GET'])]
    public function etudiantSelect(Request $request, Etudiant $etudiant): Response
    {
        $request->getSession()->set('selected_etudiant_id', $etudiant->getId());

        return $this->redirectToRoute('etudiant_index');
    }

    #[Route('/etudiants/reorder', name: 'etudiant_reorder', methods: ['POST'])]
    public function etudiantReorder(Request $request, EtudiantRepository $etudiantRepository, EntityManagerInterface $entityManager): JsonResponse
    {
        $data = json_decode((string) $request->getContent(), true);

        if (!is_array($data) || !isset($data['positions']) || !is_array($data['positions'])) {
            return new JsonResponse(['success' => false], Response::HTTP_BAD_REQUEST);
        }

        foreach ($data['positions'] as $positionData) {
            if (!isset($positionData['id'], $positionData['position'])) {
                continue;
            }

            $etudiant = $etudiantRepository->find((int) $positionData['id']);
            if ($etudiant instanceof Etudiant) {
                $etudiant->setPosition((int) $positionData['position']);
            }
        }

        $entityManager->flush();

        return new JsonResponse(['success' => true]);
    }
}

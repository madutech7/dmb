import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog {
  newsletterEmail = '';

  blogPosts = [
    {
      title: 'Comment Choisir le Bon Type de Ciment pour Votre Projet',
      excerpt: 'Guide complet pour sélectionner le ciment adapté à votre type de construction...',
      date: '15 Jan 2024',
      category: 'Conseils'
    },
    {
      title: 'Tendances 2024 en Matériaux de Construction au Sénégal',
      excerpt: 'Découvrez les dernières innovations et tendances dans le secteur de la construction...',
      date: '10 Jan 2024',
      category: 'Actualités'
    },
    {
      title: 'Isolation Thermique : Solutions Efficaces pour le Climat Sénégalais',
      excerpt: 'Comment bien isoler votre bâtiment pour réduire votre consommation énergétique...',
      date: '5 Jan 2024',
      category: 'Conseils'
    },
    {
      title: 'Les Avantages du Béton Prêt à l\'Emploi',
      excerpt: 'Pourquoi opter pour le béton préparé plutôt que le mélange sur chantier...',
      date: '28 Déc 2023',
      category: 'Produits'
    },
    {
      title: 'Normes de Construction au Sénégal : Ce Qu\'il Faut Savoir',
      excerpt: 'Guide des réglementations et normes à respecter pour vos projets de construction...',
      date: '20 Déc 2023',
      category: 'Réglementation'
    },
    {
      title: 'Maintenance et Entretien des Matériaux de Construction',
      excerpt: 'Conseils pratiques pour prolonger la durée de vie de vos matériaux...',
      date: '15 Déc 2023',
      category: 'Conseils'
    }
  ];

  subscribeNewsletter() {
    if (this.newsletterEmail) {
      alert('Merci pour votre abonnement !');
      this.newsletterEmail = '';
    }
  }
}

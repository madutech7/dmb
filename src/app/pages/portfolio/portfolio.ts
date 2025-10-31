import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  selectedFilter = 'all';

  projects = [
    {
      title: 'Résidence Prestige à Almadies',
      description: 'Villa moderne de 350m² avec matériaux haut de gamme',
      type: 'residential',
      location: 'Almadies, Dakar',
      year: '2024',
      image: '/assets/Résidence Almadies.webp'
    },
    {
      title: 'Complexe Commercial Sacré-Cœur',
      description: 'Centre commercial de 2000m² avec parking souterrain',
      type: 'commercial',
      location: 'Sacré-Cœur, Dakar',
      year: '2023',
      image: '/assets/Centre Commercial.jpg'
    },
    {
      title: 'Usine de Transformation',
      description: 'Installation industrielle de 5000m² avec structure métallique',
      type: 'industrial',
      location: 'Zone Industrielle, Dakar',
      year: '2023',
      image: '/assets/Usine de Production.jpeg'
    },
    {
      title: 'Appartements Sociaux à Pikine',
      description: 'Résidence de 120 logements sociaux',
      type: 'residential',
      location: 'Pikine, Dakar',
      year: '2022',
      image: '/assets/Résidence Almadies.webp'
    },
    {
      title: 'Hôtel 5 Étoiles',
      description: 'Hôtel de luxe avec piscine et spa',
      type: 'commercial',
      location: 'Corniche, Dakar',
      year: '2024',
      image: '/assets/Centre Commercial.jpg'
    },
    {
      title: 'Entrepôt Logistique',
      description: 'Entrepôt de 8000m² pour stockage de marchandises',
      type: 'industrial',
      location: 'Thiès',
      year: '2022',
      image: '/assets/Usine de Production.jpeg'
    }
  ];

  testimonials = [
    {
      text: 'Excellent service et matériaux de qualité. DMB nous a fourni tous les matériaux pour notre projet résidentiel dans les délais. Je recommande !',
      name: 'Amadou Diallo',
      role: 'Architecte',
      avatar: '👨‍💼'
    },
    {
      text: 'Prix compétitifs et livraison rapide. Leur équipe est professionnelle et à l\'écoute. Nous travaillons avec DMB depuis 5 ans.',
      name: 'Fatou Ndiaye',
      role: 'Entrepreneur',
      avatar: '👩‍💼'
    },
    {
      text: 'Matériaux de très bonne qualité et service client impeccable. Notre chantier s\'est déroulé sans problème grâce à leur fiabilité.',
      name: 'Ibrahima Sall',
      role: 'Chef de Projet',
      avatar: '👷'
    }
  ];

  get filteredProjects() {
    if (this.selectedFilter === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.type === this.selectedFilter);
  }

  filterProjects(type: string) {
    this.selectedFilter = type;
  }

  getTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      residential: 'Résidentiel',
      commercial: 'Commercial',
      industrial: 'Industriel'
    };
    return labels[type] || type;
  }
}

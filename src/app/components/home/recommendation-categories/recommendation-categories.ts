import { Component } from '@angular/core';

@Component({
  selector: 'app-recommendation-categories',
  imports: [],
  templateUrl: './recommendation-categories.html',
  styleUrl: './recommendation-categories.scss',
})
export class RecommendationCategories {
  categories: string[] = [
    'All',
    'Quran',
    'Survival',
    "Sports",
    "News",
    "Technology",
    "Entertainment",
    "Education",
    "Science",
    "Food_cooking",
    "Travel",
    "Comedy",
    "Lifestyle",
    "Health_fitness",
    "Finance_business",
    "Movies_tv",
    "Art_design",
    "History_culture",
    "How_to_diy",
    "Podcasts discussions",
    "Animation"
  ];
  activeCategoryIndex: number = 0; 
}

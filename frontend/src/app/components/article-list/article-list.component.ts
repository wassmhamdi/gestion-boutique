import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css'],
  standalone: false
})
export class ArticleListComponent implements OnInit {
  articles?: any[];
  categories?: any[];
  selectedCategoryId?: number;
  
  constructor(private articleService: ArticleService, private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.retrieveCategories();
    this.retrieveArticles();
  }

  retrieveCategories(): void {
      this.categoryService.getAll().subscribe({
          next: data => this.categories = data,
          error: e => console.error(e)
      });
  }

  retrieveArticles(): void {
    this.articleService.getAll(this.selectedCategoryId)
      .subscribe({
        next: (data) => {
          this.articles = data;
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }
  
  onCategoryChange(event: any): void {
      this.selectedCategoryId = event.target.value;
      this.retrieveArticles();
  }

  deleteArticle(id: any): void {
      if(confirm("Are you sure you want to delete this article?")) {
        this.articleService.delete(id)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.retrieveArticles();
            },
            error: (e) => console.error(e)
        });
      }
  }
}

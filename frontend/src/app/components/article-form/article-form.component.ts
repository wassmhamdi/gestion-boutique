import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { CategoryService } from '../../services/category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-article-form',
  templateUrl: './article-form.component.html',
  styleUrls: ['./article-form.component.css'],
  standalone: false
})
export class ArticleFormComponent implements OnInit {
  article: any = {
    title: '',
    content: '',
    logo: '',
    category: { id: null }
  };
  categories?: any[];
  submitted = false;
  isEdit = false;

  constructor(
      private articleService: ArticleService,
      private categoryService: CategoryService,
      private route: ActivatedRoute,
      private router: Router
  ) { }

  ngOnInit(): void {
      this.retrieveCategories();
      const id = this.route.snapshot.params['id'];
      if (id) {
          this.isEdit = true;
          this.getArticle(id);
      }
  }

  retrieveCategories(): void {
      this.categoryService.getAll().subscribe({
          next: data => this.categories = data,
          error: e => console.error(e)
      });
  }
  
  getArticle(id: string): void {
    this.articleService.get(id)
      .subscribe({
        next: (data) => {
          this.article = data;
          if(!this.article.category) {
              this.article.category = { id: null };
          }
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }

  onFileSelected(event: any): void {
      const file = event.target.files[0];
      if (file) {
          if (file.size > 5 * 1024 * 1024) { // 5MB limit
              alert("File is too large. Max 5MB.");
              return;
          }
          const reader = new FileReader();
          reader.onload = (e: any) => {
              this.article.logo = e.target.result;
          };
          reader.readAsDataURL(file);
      }
  }

  saveArticle(): void {
    const data = {
      title: this.article.title,
      content: this.article.content,
      logo: this.article.logo,
      category: { id: this.article.category.id }
    };

    if (this.isEdit) {
        this.articleService.update(this.article.id, data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            },
            error: (e) => console.error(e)
        });
    } else {
        this.articleService.create(data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            },
            error: (e) => console.error(e)
        });
    }
  }

  newArticle(): void {
    this.submitted = false;
    this.article = {
      title: '',
      content: '',
      logo: '',
      category: { id: null }
    };
    this.isEdit = false;
  }
}

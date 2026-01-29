import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css'],
  standalone: false
})
export class CategoryFormComponent implements OnInit {
  category: any = {
    name: '',
    description: ''
  };
  submitted = false;
  isEdit = false;

  constructor(
      private categoryService: CategoryService,
      private route: ActivatedRoute,
      private router: Router
      ) { }

  ngOnInit(): void {
      const id = this.route.snapshot.params['id'];
      if (id) {
          this.isEdit = true;
          this.getCategory(id);
      }
  }
  
  getCategory(id: string): void {
    this.categoryService.get(id)
      .subscribe({
        next: (data) => {
          this.category = data;
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }

  saveCategory(): void {
    const data = {
      name: this.category.name,
      description: this.category.description
    };

    if (this.isEdit) {
        this.categoryService.update(this.category.id, data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            },
            error: (e) => console.error(e)
        });
    } else {
        this.categoryService.create(data)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.submitted = true;
            },
            error: (e) => console.error(e)
        });
    }
  }

  newCategory(): void {
    this.submitted = false;
    this.category = {
      name: '',
      description: ''
    };
    this.isEdit = false;
  }
}

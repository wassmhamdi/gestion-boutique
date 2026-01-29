import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css'],
  standalone: false
})
export class CategoryListComponent implements OnInit {
  categories?: any[];
  
  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.retrieveCategories();
  }

  retrieveCategories(): void {
    this.categoryService.getAll()
      .subscribe({
        next: (data) => {
          this.categories = data;
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }
  
  deleteCategory(id: any): void {
      if(confirm("Are you sure you want to delete this category?")) {
        this.categoryService.delete(id)
        .subscribe({
            next: (res) => {
            console.log(res);
            this.retrieveCategories();
            },
            error: (e) => console.error(e)
        });
      }
  }
}

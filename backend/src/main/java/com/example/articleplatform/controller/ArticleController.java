package com.example.articleplatform.controller;

import com.example.articleplatform.model.Article;
import com.example.articleplatform.model.Category;
import com.example.articleplatform.service.ArticleService;
import com.example.articleplatform.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/articles")
public class ArticleController {
    @Autowired
    private ArticleService articleService;
    
    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public List<Article> getAllArticles(@RequestParam(required = false) Long categoryId) {
        if (categoryId != null) {
            return articleService.findByCategory(categoryId);
        }
        return articleService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Article> getArticleById(@PathVariable Long id) {
        return articleService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> createArticle(@RequestBody Article article) {
        if (article.getCategory() == null || article.getCategory().getId() == null) {
            return ResponseEntity.badRequest().body("Category is mandatory");
        }
        // Verify category exists
        return categoryService.findById(article.getCategory().getId())
                .map(category -> {
                    article.setCategory(category);
                    return ResponseEntity.ok(articleService.save(article));
                })
                .orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> updateArticle(@PathVariable Long id, @RequestBody Article articleDetails) {
        return articleService.findById(id)
                .map(article -> {
                    article.setTitle(articleDetails.getTitle());
                    article.setContent(articleDetails.getContent());
                    article.setLogo(articleDetails.getLogo());
                    
                    if (articleDetails.getCategory() != null && articleDetails.getCategory().getId() != null) {
                         categoryService.findById(articleDetails.getCategory().getId())
                                .ifPresent(article::setCategory);
                    }
                    
                    return ResponseEntity.ok(articleService.save(article));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> deleteArticle(@PathVariable Long id) {
        return articleService.findById(id)
                .map(article -> {
                    articleService.deleteById(id);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}

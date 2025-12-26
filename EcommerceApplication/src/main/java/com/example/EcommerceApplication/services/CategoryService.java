package com.example.EcommerceApplication.services;

// CategoryService.java


import com.example.EcommerceApplication.entities.CategoryEntity;
import java.util.List;

public interface CategoryService {
    CategoryEntity create(CategoryEntity category);
    CategoryEntity update(Long id, CategoryEntity category);
    void delete(Long id);
    CategoryEntity get(Long id);
    List<CategoryEntity> list();
}
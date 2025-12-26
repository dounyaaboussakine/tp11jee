package com.example.EcommerceApplication.services.impl;

// CategoryServiceImpl.java



import com.example.EcommerceApplication.entities.CategoryEntity;
import com.example.EcommerceApplication.repositories.CategoryRepository;
import com.example.EcommerceApplication.services.CategoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service

@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public CategoryEntity create(CategoryEntity category) {
        return categoryRepository.save(category);
    }

    @Override
    public CategoryEntity update(Long id, CategoryEntity categoryDetails) {
        CategoryEntity category = get(id);
        category.setName(categoryDetails.getName());
        category.setDescription(categoryDetails.getDescription());
        return categoryRepository.save(category);
    }

    @Override
    public void delete(Long id) {
        CategoryEntity category = get(id);
        categoryRepository.delete(category);
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryEntity get(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryEntity> list() {
        return categoryRepository.findAll();
    }
}
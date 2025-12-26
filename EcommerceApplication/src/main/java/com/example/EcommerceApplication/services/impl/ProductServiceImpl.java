package com.example.EcommerceApplication.services.impl;

import com.example.EcommerceApplication.dto.ProductRequest;
import com.example.EcommerceApplication.entities.CategoryEntity;
import com.example.EcommerceApplication.entities.ProductEntity;
import com.example.EcommerceApplication.repositories.ProductRepository;
import com.example.EcommerceApplication.services.CategoryService;
import com.example.EcommerceApplication.services.ProductService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryService categoryService;

    public ProductServiceImpl(ProductRepository productRepository, CategoryService categoryService) {
        this.productRepository = productRepository;
        this.categoryService = categoryService;
    }

    @Override
    public ProductEntity create(ProductRequest productRequest) {
        System.out.println("=== CREATE PRODUCT ===");
        System.out.println("Request: " + productRequest);

        // Validation
        if (productRequest.getCategoryId() == null) {
            throw new RuntimeException("Category ID is required");
        }

        // Get category
        CategoryEntity category = categoryService.get(productRequest.getCategoryId());
        System.out.println("Category found: " + category.getName());

        // Create product
        ProductEntity product = new ProductEntity();
        product.setName(productRequest.getName());
        product.setPrice(productRequest.getPrice());
        product.setStock(productRequest.getStock());
        product.setCategory(category);

        // Save
        ProductEntity savedProduct = productRepository.save(product);
        System.out.println("Product created with ID: " + savedProduct.getId());

        return savedProduct;
    }

    @Override
    public ProductEntity update(Long id, ProductRequest productRequest) {
        System.out.println("=== UPDATE PRODUCT ===");
        System.out.println("ID: " + id + ", Request: " + productRequest);

        ProductEntity product = get(id);
        product.setName(productRequest.getName());
        product.setPrice(productRequest.getPrice());
        product.setStock(productRequest.getStock());

        // Update category if needed
        if (productRequest.getCategoryId() != null &&
                (product.getCategory() == null ||
                        !product.getCategory().getId().equals(productRequest.getCategoryId()))) {
            CategoryEntity category = categoryService.get(productRequest.getCategoryId());
            product.setCategory(category);
        }

        return productRepository.save(product);
    }

    @Override
    public void delete(Long id) {
        ProductEntity product = get(id);
        productRepository.delete(product);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductEntity get(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductEntity> list() {
        return productRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductEntity> listByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
}
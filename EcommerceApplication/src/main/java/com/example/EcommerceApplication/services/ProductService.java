package com.example.EcommerceApplication.services;

import com.example.EcommerceApplication.dto.ProductRequest;
import com.example.EcommerceApplication.entities.ProductEntity;
import java.util.List;

public interface ProductService {
    ProductEntity create(ProductRequest productRequest);  // CHANGEZ ICI
    ProductEntity update(Long id, ProductRequest productRequest);  // CHANGEZ ICI
    void delete(Long id);
    ProductEntity get(Long id);
    List<ProductEntity> list();
    List<ProductEntity> listByCategory(Long categoryId);
}
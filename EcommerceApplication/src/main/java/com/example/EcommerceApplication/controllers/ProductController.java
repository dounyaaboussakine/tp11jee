package com.example.EcommerceApplication.controllers;

import com.example.EcommerceApplication.dto.ProductRequest;
import com.example.EcommerceApplication.entities.ProductEntity;
import com.example.EcommerceApplication.services.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<List<ProductEntity>> list() {
        List<ProductEntity> products = productService.list();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductEntity> get(@PathVariable Long id) {
        ProductEntity product = productService.get(id);
        return ResponseEntity.ok(product);
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<ProductEntity>> listByCategory(@PathVariable Long categoryId) {
        List<ProductEntity> products = productService.listByCategory(categoryId);
        return ResponseEntity.ok(products);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody ProductRequest productRequest) {
        System.out.println("=== API POST /products ===");
        System.out.println("Received: " + productRequest);

        try {
            ProductEntity createdProduct = productService.create(productRequest);
            System.out.println("Created product ID: " + createdProduct.getId());

            // Créez une réponse simple sans les relations circulaires
            Map<String, Object> response = new HashMap<>();
            response.put("id", createdProduct.getId());
            response.put("name", createdProduct.getName());
            response.put("price", createdProduct.getPrice());
            response.put("stock", createdProduct.getStock());
            response.put("categoryId", createdProduct.getCategory().getId());
            response.put("message", "Product created successfully");

            System.out.println("Response: " + response);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);

        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> update(
            @PathVariable Long id,
            @RequestBody ProductRequest productRequest) {
        System.out.println("=== API PUT /products/" + id + " ===");
        System.out.println("Received: " + productRequest);

        try {
            ProductEntity updatedProduct = productService.update(id, productRequest);

            Map<String, Object> response = new HashMap<>();
            response.put("id", updatedProduct.getId());
            response.put("name", updatedProduct.getName());
            response.put("price", updatedProduct.getPrice());
            response.put("stock", updatedProduct.getStock());
            response.put("categoryId", updatedProduct.getCategory().getId());
            response.put("message", "Product updated successfully");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        try {
            productService.delete(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Product deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}
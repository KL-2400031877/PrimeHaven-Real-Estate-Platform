package com.klu.propertyservice.controller;

import com.klu.propertyservice.entity.Property;
import com.klu.propertyservice.service.PropertyService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/properties")
@CrossOrigin
public class PropertyController {

    private final PropertyService service;

    public PropertyController(PropertyService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Property> createProperty(
            @RequestBody Property property) {

        return ResponseEntity.ok(
                service.createProperty(property)
        );
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<Property>> getAllProperties() {

        return ResponseEntity.ok(
                service.getAllProperties()
        );
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Property> getProperty(
            @PathVariable("id") Long id) {

        Property property = service.getPropertyById(id);

        if (property == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(property);
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Property> updateProperty(
            @PathVariable("id") Long id,
            @RequestBody Property property) {

        return ResponseEntity.ok(
                service.updateProperty(id, property)
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProperty(
            @PathVariable("id") Long id) {

        service.deleteProperty(id);

        return ResponseEntity.ok(
                "Property deleted successfully"
        );
    }

    // UPDATE STATUS
    @PatchMapping("/{id}/status")
    public ResponseEntity<Property> updateStatus(
            @PathVariable("id") Long id,
            @RequestParam("status") String status) {

        return ResponseEntity.ok(
                service.updateStatus(id, status)
        );
    }
}
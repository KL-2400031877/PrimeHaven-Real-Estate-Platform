package com.klu.visitservice.controller;

import com.klu.visitservice.entity.Visit;
import com.klu.visitservice.service.VisitService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/visits")
@CrossOrigin
public class VisitController {

    private final VisitService service;

    public VisitController(VisitService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Visit> createVisit(
            @RequestBody Visit visit) {

        return ResponseEntity.ok(
                service.createVisit(visit)
        );
    }

    @GetMapping
    public ResponseEntity<List<Visit>> getAllVisits() {

        return ResponseEntity.ok(
                service.getAllVisits()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Visit> getVisit(
            @PathVariable("id") Long id) {

        return ResponseEntity.ok(
                service.getVisitById(id)
        );
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<Visit>> getByClient(
            @PathVariable("clientId") Long clientId) {

        return ResponseEntity.ok(
                service.getVisitsByClient(clientId)
        );
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<Visit>> getByProperty(
            @PathVariable("propertyId") Long propertyId) {

        return ResponseEntity.ok(
                service.getVisitsByProperty(propertyId)
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Visit> updateStatus(
            @PathVariable("id") Long id,
            @RequestParam("status") String status) {

        return ResponseEntity.ok(
                service.updateVisitStatus(id, status)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVisit(
            @PathVariable("id") Long id) {

        service.deleteVisit(id);

        return ResponseEntity.ok(
                "Visit deleted successfully"
        );
    }
}
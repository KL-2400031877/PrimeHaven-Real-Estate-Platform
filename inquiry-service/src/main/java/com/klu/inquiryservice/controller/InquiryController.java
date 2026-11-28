package com.klu.inquiryservice.controller;

import com.klu.inquiryservice.entity.Inquiry;
import com.klu.inquiryservice.service.InquiryService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inquiries")
@CrossOrigin
public class InquiryController {

    private final InquiryService service;

    public InquiryController(InquiryService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Inquiry> createInquiry(
            @RequestBody Inquiry inquiry) {

        return ResponseEntity.ok(
                service.createInquiry(inquiry)
        );
    }

    @GetMapping
    public ResponseEntity<List<Inquiry>> getAllInquiries() {

        return ResponseEntity.ok(
                service.getAllInquiries()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Inquiry> getInquiry(
            @PathVariable("id") Long id) {

        return ResponseEntity.ok(
                service.getInquiryById(id)
        );
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<Inquiry>> getByProperty(
            @PathVariable("propertyId") Long propertyId) {

        return ResponseEntity.ok(
                service.getByProperty(propertyId)
        );
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<Inquiry>> getByClient(
            @PathVariable("clientId") Long clientId) {

        return ResponseEntity.ok(
                service.getByClient(clientId)
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Inquiry> updateStatus(
            @PathVariable("id") Long id,
            @RequestParam("status") String status) {

        return ResponseEntity.ok(
                service.updateStatus(id, status)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteInquiry(
            @PathVariable("id") Long id) {

        service.deleteInquiry(id);

        return ResponseEntity.ok(
                "Inquiry deleted successfully"
        );
    }
}

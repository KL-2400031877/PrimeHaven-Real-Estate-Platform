package com.klu.inquiryservice.service;

import com.klu.inquiryservice.entity.Inquiry;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.klu.inquiryservice.repository.InquiryRepository;
import com.klu.inquiryservice.client.PropertyClient;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InquiryService {

    private final InquiryRepository repository;
    private final PropertyClient propertyClient;

    public InquiryService(InquiryRepository repository,PropertyClient propertyClient) {
        this.repository = repository;
        this.propertyClient = propertyClient;
    }
    
    public Inquiry createInquiry(Inquiry inquiry) {

        System.out.println(">>> CREATE INQUIRY CALLED");
        System.out.println(">>> PROPERTY ID = " + inquiry.getPropertyId());

        try {

            System.out.println(">>> CALLING PROPERTY SERVICE");

            propertyClient.getProperty(inquiry.getPropertyId());

            System.out.println(">>> PROPERTY SERVICE RETURNED SUCCESSFULLY");

        } catch (Exception e) {

            System.out.println(">>> PROPERTY SERVICE FAILED");
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Property not found with id: "
                    + inquiry.getPropertyId()
            );
        }

        if (inquiry.getStatus() == null ||
            inquiry.getStatus().isBlank()) {

            inquiry.setStatus("OPEN");
        }

        return repository.save(inquiry);
    }
    public List<Inquiry> getAllInquiries() {

        return repository.findAll();
    }

    public Inquiry getInquiryById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Inquiry not found with id: " + id
                    )
                );
    }

    public List<Inquiry> getByProperty(Long propertyId) {

        return repository.findByPropertyId(propertyId);
    }

    public List<Inquiry> getByClient(Long clientId) {

        return repository.findByClientId(clientId);
    }

    public Inquiry updateStatus(
            Long id,
            String status) {

        Inquiry inquiry = getInquiryById(id);

        inquiry.setStatus(status);

        return repository.save(inquiry);
    }

    public void deleteInquiry(Long id) {

        Inquiry inquiry = getInquiryById(id);

        repository.delete(inquiry);
    }
}

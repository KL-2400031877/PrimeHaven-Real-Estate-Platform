package com.klu.visitservice.service;

import com.klu.visitservice.client.PropertyClient;
import com.klu.visitservice.entity.Visit;
import com.klu.visitservice.repository.VisitRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class VisitService {

    private final VisitRepository repository;
    private final PropertyClient propertyClient;

    public VisitService(
            VisitRepository repository,
            PropertyClient propertyClient) {

        this.repository = repository;
        this.propertyClient = propertyClient;
    }

    public Visit createVisit(Visit visit) {

        try {

            System.out.println(">>> Checking property: "
                    + visit.getPropertyId());

            propertyClient.getProperty(
                    visit.getPropertyId()
            );

            System.out.println(">>> Property exists");

        } catch (Exception e) {

            System.out.println(">>> Property does NOT exist");

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Property not found with id: "
                    + visit.getPropertyId()
            );
        }

        if (visit.getStatus() == null ||
            visit.getStatus().isBlank()) {

            visit.setStatus("SCHEDULED");
        }

        return repository.save(visit);
    }

    public List<Visit> getAllVisits() {

        return repository.findAll();
    }

    public Visit getVisitById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Visit not found with id: " + id
                    )
                );
    }

    public List<Visit> getVisitsByClient(Long clientId) {

        return repository.findByClientId(clientId);
    }

    public List<Visit> getVisitsByProperty(Long propertyId) {

        return repository.findByPropertyId(propertyId);
    }

    public Visit updateVisitStatus(
            Long id,
            String status) {

        Visit visit = getVisitById(id);

        visit.setStatus(status);

        return repository.save(visit);
    }

    public void deleteVisit(Long id) {

        Visit visit = getVisitById(id);

        repository.delete(visit);
    }
}
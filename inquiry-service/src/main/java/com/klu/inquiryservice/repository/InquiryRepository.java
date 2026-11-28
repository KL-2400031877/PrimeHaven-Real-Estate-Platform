package com.klu.inquiryservice.repository;

import com.klu.inquiryservice.entity.Inquiry;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InquiryRepository
        extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findByPropertyId(Long propertyId);

    List<Inquiry> findByClientId(Long clientId);
}
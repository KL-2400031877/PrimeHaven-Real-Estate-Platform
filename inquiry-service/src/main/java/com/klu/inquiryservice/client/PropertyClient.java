package com.klu.inquiryservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "PROPERTY-SERVICE")
public interface PropertyClient {

    @GetMapping("/properties/{id}")
    Object getProperty(
            @PathVariable("id") Long id
    );
}
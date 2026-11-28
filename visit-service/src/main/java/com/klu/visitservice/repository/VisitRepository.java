
	package com.klu.visitservice.repository;

	import com.klu.visitservice.entity.Visit;

	import org.springframework.data.jpa.repository.JpaRepository;

	import java.util.List;

	public interface VisitRepository
	        extends JpaRepository<Visit, Long> {

	    List<Visit> findByPropertyId(Long propertyId);

	    List<Visit> findByClientId(Long clientId);
	}


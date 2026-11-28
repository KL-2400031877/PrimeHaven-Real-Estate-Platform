
	package com.klu.propertyservice.repository;

	import com.klu.propertyservice.entity.Property;
	import org.springframework.data.jpa.repository.JpaRepository;

	import java.util.List;

	public interface PropertyRepository
	        extends JpaRepository<Property, Long> {

	    List<Property> findByLocationIgnoreCase(String location);

	    List<Property> findByPropertyTypeIgnoreCase(String propertyType);

	    List<Property> findByStatusIgnoreCase(String status);
	}

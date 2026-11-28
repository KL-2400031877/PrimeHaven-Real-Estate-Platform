
	package com.klu.propertyservice.service;

	import com.klu.propertyservice.entity.Property;
	import com.klu.propertyservice.repository.PropertyRepository;

	import org.springframework.stereotype.Service;

	import java.util.List;
	@Service
	public class PropertyService {

	    private final PropertyRepository repository;

	    public PropertyService(PropertyRepository repository) {
	        this.repository = repository;
	    }

	    public Property createProperty(Property property) {

	        if (property.getStatus() == null ||
	            property.getStatus().isBlank()) {

	            property.setStatus("AVAILABLE");
	        }

	        return repository.save(property);
	    }

	    public List<Property> getAllProperties() {

	        return repository.findAll();
	    }
 
	    public Property getPropertyById(Long id) {

	        return repository.findById(id)
	                .orElse(null);
	    }
	    public Property updateProperty(Long id, Property updatedProperty) {

	        Property existing = getPropertyById(id);

	        existing.setTitle(updatedProperty.getTitle());
	        existing.setDescription(updatedProperty.getDescription());
	        existing.setLocation(updatedProperty.getLocation());
	        existing.setPrice(updatedProperty.getPrice());
	        existing.setPropertyType(updatedProperty.getPropertyType());
	        existing.setBedrooms(updatedProperty.getBedrooms());
	        existing.setBathrooms(updatedProperty.getBathrooms());
	        existing.setArea(updatedProperty.getArea());
	        existing.setAgentId(updatedProperty.getAgentId());

	        if (updatedProperty.getStatus() != null) {
	            existing.setStatus(updatedProperty.getStatus());
	        }

	        return repository.save(existing);
	    }

	    public void deleteProperty(Long id) {

	        Property property = getPropertyById(id);

	        repository.delete(property);
	    }

	    public Property updateStatus(Long id, String status) {

	        Property property = getPropertyById(id);

	        property.setStatus(status);

	        return repository.save(property);
	    }
	}


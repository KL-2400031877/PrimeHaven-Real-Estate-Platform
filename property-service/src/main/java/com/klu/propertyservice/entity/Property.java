package com.klu.propertyservice.entity;

	import jakarta.persistence.*;

	@Entity
	@Table(name = "properties")
	public class Property {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    private String title;

	    @Column(length = 2000)
	    private String description;

	    private String location;

	    private Double price;

	    private String propertyType;

	    private Integer bedrooms;

	    private Integer bathrooms;

	    private Double area;

	    private String status;

	    private Long agentId;

	    public Property() {
	    }

	    public Property(Long id, String title, String description,
	                    String location, Double price,
	                    String propertyType, Integer bedrooms,
	                    Integer bathrooms, Double area,
	                    String status, Long agentId) {

	        this.id = id;
	        this.title = title;
	        this.description = description;
	        this.location = location;
	        this.price = price;
	        this.propertyType = propertyType;
	        this.bedrooms = bedrooms;
	        this.bathrooms = bathrooms;
	        this.area = area;
	        this.status = status;
	        this.agentId = agentId;
	    }

	    public Long getId() {
	        return id;
	    }

	    public void setId(Long id) {
	        this.id = id;
	    }

	    public String getTitle() {
	        return title;
	    }

	    public void setTitle(String title) {
	        this.title = title;
	    }

	    public String getDescription() {
	        return description;
	    }

	    public void setDescription(String description) {
	        this.description = description;
	    }

	    public String getLocation() {
	        return location;
	    }

	    public void setLocation(String location) {
	        this.location = location;
	    }

	    public Double getPrice() {
	        return price;
	    }

	    public void setPrice(Double price) {
	        this.price = price;
	    }

	    public String getPropertyType() {
	        return propertyType;
	    }

	    public void setPropertyType(String propertyType) {
	        this.propertyType = propertyType;
	    }

	    public Integer getBedrooms() {
	        return bedrooms;
	    }

	    public void setBedrooms(Integer bedrooms) {
	        this.bedrooms = bedrooms;
	    }

	    public Integer getBathrooms() {
	        return bathrooms;
	    }

	    public void setBathrooms(Integer bathrooms) {
	        this.bathrooms = bathrooms;
	    }

	    public Double getArea() {
	        return area;
	    }

	    public void setArea(Double area) {
	        this.area = area;
	    }

	    public String getStatus() {
	        return status;
	    }

	    public void setStatus(String status) {
	        this.status = status;
	    }

	    public Long getAgentId() {
	        return agentId;
	    }

	    public void setAgentId(Long agentId) {
	        this.agentId = agentId;
	    }
	}

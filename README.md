# PrimeHaven – Enterprise Real Estate Listings & Property Visit Scheduling Platform

## Project Overview
PrimeHaven is a microservices-based real estate platform developed to simplify property management, customer inquiries and property visit scheduling.

## Problem Statement
Traditional real estate management involves manual property searching, availability tracking, customer communication and visit scheduling. These processes are time-consuming and difficult to manage.

PrimeHaven provides a centralized digital platform to overcome these challenges.

## Key Features
- User Registration and Login
- JWT Authentication and Authorization
- Property Listing Management
- Property Search and Filtering
- Customer Inquiry Management
- Property Visit Scheduling
- Property Availability and Status Management
- Inter-Service Communication
- Eureka Service Discovery
- API Gateway and Load Balancing
- CRUD Operations

## Microservices Architecture
1. Auth Service – User registration, login and JWT generation.
2. Property Service – Property listing and management.
3. Visit Service – Property visit scheduling.
4. Inquiry Service – Customer inquiry management.
5. Eureka Server – Service registration and discovery.
6. API Gateway – Centralized routing and load balancing.

## Technology Stack
- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Java, Spring Boot
- Architecture: Microservices
- Database: PostgreSQL
- Security: JWT
- Service Discovery: Eureka Server
- API Gateway: Spring Cloud Gateway
- Testing: JUnit and Mockito
- API Testing: Postman

## System Architecture
The frontend communicates with backend services through API Gateway. Eureka provides service discovery, and microservices communicate using REST APIs and OpenFeign.

## Project Modules
- Authentication and Authorization
- Property Management
- Visit Scheduling
- Inquiry Management
- API Gateway Configuration
- Service Discovery and Load Balancing

## How to Run
Each Spring Boot microservice can be started independently using Spring Tool Suite or Maven.

The React frontend can be started using:

```bash
npm install
npm run dev
```

Configure database credentials and service URLs using environment-specific configuration before running.

## Conclusion
PrimeHaven demonstrates the implementation of a secure, modular and scalable real estate platform using Java, Spring Boot and Microservices Architecture.

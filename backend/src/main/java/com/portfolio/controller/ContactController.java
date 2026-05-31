package com.portfolio.controller;

import com.portfolio.model.ContactMessage;
import com.portfolio.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @GetMapping
    public ResponseEntity<Map<String, String>> contactInfo() {
        return ResponseEntity.ok(Map.of(
                "endpoint", "POST /api/contact",
                "description", "Send name, email, subject, and message as JSON from the portfolio contact form",
                "health", "/api/contact/health"
        ));
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> submitContactMessage(
            @Valid @RequestBody ContactMessage contactMessage
    ) {
        contactService.handleContactMessage(contactMessage);

        return ResponseEntity.status(HttpStatus.ACCEPTED)
                .body(Map.of("message", "Contact message accepted"));
    }

    @PostMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Portfolio API is running");
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Portfolio API is running");
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationException(
            MethodArgumentNotValidException exception
    ) {
        Map<String, String> errors = new HashMap<>();

        exception.getBindingResult().getFieldErrors().forEach(error ->
                errors.put(error.getField(), error.getDefaultMessage())
        );

        return ResponseEntity.badRequest().body(errors);
    }
}

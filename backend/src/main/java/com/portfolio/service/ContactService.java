package com.portfolio.service;

import com.portfolio.model.ContactMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContactService {

    private final ObjectProvider<JavaMailSender> mailSenderProvider;

    @Value("${portfolio.contact.to:}")
    private String recipient;

    @Value("${spring.mail.username:}")
    private String sender;

    public void handleContactMessage(ContactMessage contactMessage) {
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();

        if (mailSender == null || recipient.isBlank() || sender.isBlank()) {
            log.info(
                    "Contact message received from {} <{}> with subject: {}",
                    contactMessage.getName(),
                    contactMessage.getEmail(),
                    contactMessage.getSubject()
            );
            return;
        }

        SimpleMailMessage email = new SimpleMailMessage();
        email.setTo(recipient);
        email.setFrom(sender);
        email.setReplyTo(contactMessage.getEmail());
        email.setSubject("Portfolio contact: " + contactMessage.getSubject());
        email.setText("""
                Name: %s
                Email: %s

                %s
                """.formatted(
                contactMessage.getName(),
                contactMessage.getEmail(),
                contactMessage.getMessage()
        ));

        try {
            mailSender.send(email);
        } catch (MailException exception) {
            log.error("Unable to send portfolio contact email", exception);
            throw exception;
        }
    }
}

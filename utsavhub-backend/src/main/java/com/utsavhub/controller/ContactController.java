package com.utsavhub.controller;

import com.utsavhub.entity.Contact;
import com.utsavhub.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*") // Allow requests from frontend
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping
    public ResponseEntity<String> submitContact(@RequestBody Contact contact) {
        contactService.saveContact(contact);
        return ResponseEntity.ok("Message sent successfully!");
    }

    @GetMapping
    public List<Contact> getAllContacts() {
        return contactService.getAllContacts();
    }
}

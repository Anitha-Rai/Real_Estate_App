package com.example.demo.controller;
import jakarta.validation.Valid;

import java.util.List;

import com.example.demo.dto.ConversationDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.MessageDTO;
import com.example.demo.dto.MessageResponseDTO;
import com.example.demo.dto.MessageUserDTO;
import com.example.demo.service.MessageService;

@RestController
@RequestMapping("/messages")
@CrossOrigin(origins = "http://localhost:5173") 
public class MessageController {

    private final MessageService service;

    public MessageController(MessageService service) {
        this.service = service;
    }

    //  SEND MESSAGE
    @PostMapping("/send")
    public ResponseEntity<MessageResponseDTO> sendMessage(@Valid @RequestBody MessageDTO dto) {

        if (dto == null || dto.getSenderId() == null || dto.getReceiverId() == null) {
            throw new RuntimeException("Invalid message data");
        }

        return ResponseEntity.ok(service.sendMessage(dto));
    }

    //  GET CHAT
    @GetMapping("/chat")
    public ResponseEntity<List<MessageResponseDTO>> getChat(
            @RequestParam Long senderId,
            @RequestParam Long receiverId
    ) {
        return ResponseEntity.ok(service.getChat(senderId, receiverId));
    }

    // GET INBOX
    @GetMapping("/inbox/{userId}")
    public ResponseEntity<List<ConversationDTO>> getInbox(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getInbox(userId));
    }

    @GetMapping("/admins")
    public ResponseEntity<List<MessageUserDTO>> getAdmins() {
        return ResponseEntity.ok(service.getAdmins());
    }

    //  MARK AS READ
    @PutMapping("/read/{id}")
    public ResponseEntity<com.example.demo.entity.Message> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(service.markAsRead(id));
    }

    @PutMapping("/read/chat")
    public ResponseEntity<Integer> markChatAsRead(
            @RequestParam Long readerId,
            @RequestParam Long otherUserId
    ) {
        return ResponseEntity.ok(service.markChatAsRead(readerId, otherUserId));
    }

    //  DELETE SINGLE MESSAGE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> softDeleteMessage(@PathVariable Long id) {
        service.softDeleteMessage(id);
        return ResponseEntity.ok("Message deleted");
    }

    //  DELETE FULL CHAT
    @DeleteMapping("/allchat")
    public ResponseEntity<String> softDeleteChat(
            @RequestParam Long senderId,
            @RequestParam Long receiverId
    ) {
        service.softDeleteChat(senderId, receiverId);
        return ResponseEntity.ok("Chat deleted");
    }
}

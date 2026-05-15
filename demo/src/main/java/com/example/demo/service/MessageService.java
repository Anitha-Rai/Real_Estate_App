package com.example.demo.service;

import com.example.demo.dto.MessageDTO;
import com.example.demo.dto.MessageResponseDTO;
import com.example.demo.dto.ConversationDTO;
import com.example.demo.dto.MessageUserDTO;
import com.example.demo.entity.Message;

import java.util.List;

public interface MessageService {

    // ================= SEND =================
    MessageResponseDTO sendMessage(MessageDTO dto);

    // ================= CHAT =================
    List<MessageResponseDTO> getChat(Long senderId, Long receiverId);

    // ================= INBOX =================
    List<ConversationDTO> getInbox(Long userId);

    List<MessageUserDTO> getAdmins();

    // ================= READ =================
    Message markAsRead(Long messageId);
    int markChatAsRead(Long readerId, Long otherUserId);

    // ================= DELETE =================
    void softDeleteMessage(Long messageId);
    void softDeleteChat(Long senderId, Long receiverId);
}

package com.example.demo.service.serviceImpl;

import com.example.demo.dto.ConversationDTO;
import com.example.demo.repository.PropertyRepository;
import com.example.demo.dto.MessageDTO;
import com.example.demo.dto.MessageResponseDTO;
import com.example.demo.dto.MessageUserDTO;
import com.example.demo.entity.Message;
import com.example.demo.entity.Property;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.repository.MessageRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.EmailService;
import com.example.demo.service.MessageService;
import com.example.demo.service.NotificationService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class MessageServiceImpl implements MessageService {

    private final MessageRepository repo;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepo;
    private final EmailService emailService;
    private final NotificationService notificationService;

    public MessageServiceImpl(
            MessageRepository repo,
            UserRepository userRepository,
            PropertyRepository propertyRepo,
            EmailService emailService,
            NotificationService notificationService
    ) {
        this.repo = repo;
        this.userRepository = userRepository;
        this.propertyRepo = propertyRepo;
        this.emailService = emailService;
        this.notificationService = notificationService;
    }

    // ================= SEND MESSAGE =================
    @Override
    public MessageResponseDTO sendMessage(MessageDTO dto) {

        Message message = new Message();

        User sender = userRepository.findById(dto.getSenderId())
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        User receiver = userRepository.findById(dto.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        validateUserAdminConversation(sender, receiver);

        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(dto.getContent());

        //  Optional property handling (SAFE)
        Property property = null;

        if (dto.getPropertyId() != null) {
            property = propertyRepo.findById(dto.getPropertyId())
                    .orElseThrow(() -> new RuntimeException("Property not found"));

            message.setProperty(property);
        }

        Message saved = repo.save(message);

        // Notification
        notificationService.createNotification(
                dto.getReceiverId(),
                "New Message",
                "You received a message" +
                        (property != null ? " regarding property: " + property.getTitle() : ""),
                "MESSAGE"
        );

        //  Email
        emailService.sendEmail(
                receiver.getEmail(),
                "New Message Received",
                "Hi " + receiver.getName() +
                        ",\n\nYou have received a new message" +
                        (property != null ? " regarding property: " + property.getTitle() : "") +
                        "\n\nPlease check your inbox."
        );

        return toMessageResponse(saved);
    }

    // ================= GET CHAT =================
    @Override
    @Transactional(readOnly = true)
    public List<MessageResponseDTO> getChat(Long senderId, Long receiverId) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        validateUserAdminConversation(sender, receiver);

        return repo.getChat(senderId, receiverId).stream()
                .map(this::toMessageResponse)
                .toList();
    }

    // ================= INBOX =================
    @Override
    @Transactional(readOnly = true)
    public List<ConversationDTO> getInbox(Long userId) {
        List<Message> messages = repo.findAllForUser(userId);
        Map<Long, ConversationDTO> conversations = new LinkedHashMap<>();

        for (Message message : messages) {
            User otherUser = message.getSender().getId().equals(userId)
                    ? message.getReceiver()
                    : message.getSender();

            if (!conversations.containsKey(otherUser.getId())) {
                boolean unread = message.getReceiver().getId().equals(userId) && !message.isRead();

                conversations.put(
                        otherUser.getId(),
                        new ConversationDTO(
                                otherUser.getId(),
                                otherUser.getName(),
                                otherUser.getRole().name(),
                                message.getContent(),
                                message.getTimestamp(),
                                unread
                        )
                );
            }
        }

        return new ArrayList<>(conversations.values());
    }

    @Override
    @Transactional(readOnly = true)
    public List<MessageUserDTO> getAdmins() {
        return userRepository.findByRoleOrderByNameAsc(Role.ADMIN).stream()
                .map(this::toMessageUser)
                .toList();
    }

    // ================= MARK AS READ =================
    @Override
    public Message markAsRead(Long messageId) {

        Message msg = repo.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        msg.setRead(true);

        return repo.save(msg);
    }

    @Transactional
    @Override
    public int markChatAsRead(Long readerId, Long otherUserId) {
        User reader = userRepository.findById(readerId)
                .orElseThrow(() -> new RuntimeException("Reader not found"));

        User otherUser = userRepository.findById(otherUserId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        validateUserAdminConversation(reader, otherUser);

        return repo.markChatAsRead(readerId, otherUserId);
    }

    // ================= DELETE SINGLE =================
    @Transactional
    @Override
    public void softDeleteMessage(Long messageId) {

        Message msg = repo.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        msg.setDeleted(true);
    }

    // ================= DELETE CHAT =================
    @Transactional
    @Override
    public void softDeleteChat(Long senderId, Long receiverId) {

        List<Message> messages = repo.getFullChat(senderId, receiverId);

        messages.forEach(m -> m.setDeleted(true));
    }

    private MessageResponseDTO toMessageResponse(Message message) {
        Property property = message.getProperty();

        return new MessageResponseDTO(
                message.getId(),
                toMessageUser(message.getSender()),
                toMessageUser(message.getReceiver()),
                property != null ? property.getId() : null,
                property != null ? property.getTitle() : null,
                message.getContent(),
                message.getTimestamp(),
                message.isRead()
        );
    }

    private MessageUserDTO toMessageUser(User user) {
        return new MessageUserDTO(
                user.getId(),
                user.getName(),
                user.getRole().name()
        );
    }

    private void validateUserAdminConversation(User sender, User receiver) {
        boolean senderIsAdmin = sender.getRole() == Role.ADMIN;
        boolean receiverIsAdmin = receiver.getRole() == Role.ADMIN;

        if (senderIsAdmin == receiverIsAdmin) {
            throw new RuntimeException("Messages are only allowed between a user and an admin");
        }
    }
}

package com.example.demo.repository;

import com.example.demo.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("""
    SELECT m FROM Message m
    JOIN FETCH m.sender
    JOIN FETCH m.receiver
    LEFT JOIN FETCH m.property
    WHERE 
    (m.sender.id = :senderId AND m.receiver.id = :receiverId AND m.deleted = false)
    OR
    (m.sender.id = :receiverId AND m.receiver.id = :senderId AND m.deleted = false)
    ORDER BY m.timestamp ASC
    """)
    List<Message> getChat(@Param("senderId") Long senderId, @Param("receiverId") Long receiverId);

    @Query("""
    SELECT m FROM Message m
    JOIN FETCH m.sender
    JOIN FETCH m.receiver
    LEFT JOIN FETCH m.property
    WHERE (m.sender.id = :userId OR m.receiver.id = :userId)
    AND m.deleted = false
    ORDER BY m.timestamp DESC
    """)
    List<Message> findAllForUser(@Param("userId") Long userId);

    @Query("""
    SELECT m FROM Message m
    JOIN FETCH m.sender
    JOIN FETCH m.receiver
    WHERE 
    (m.sender.id = :senderId AND m.receiver.id = :receiverId)
    OR
    (m.sender.id = :receiverId AND m.receiver.id = :senderId)
    """)
    List<Message> getFullChat(@Param("senderId") Long senderId, @Param("receiverId") Long receiverId);

    @Query("""
    SELECT COUNT(m) FROM Message m
    WHERE m.receiver.role = :receiverRole
    AND m.sender.role = :senderRole
    AND m.read = false
    AND m.deleted = false
    """)
    long countUnreadMessagesByRoles(
            @Param("receiverRole") com.example.demo.entity.Role receiverRole,
            @Param("senderRole") com.example.demo.entity.Role senderRole
    );

    @Modifying
    @Query("""
    UPDATE Message m
    SET m.read = true
    WHERE m.receiver.id = :readerId
    AND m.sender.id = :otherUserId
    AND m.read = false
    AND m.deleted = false
    """)
    int markChatAsRead(
            @Param("readerId") Long readerId,
            @Param("otherUserId") Long otherUserId
    );

    // DELETE PROPERTY MESSAGES
    @Modifying
    @Query(value = "DELETE FROM messages WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}

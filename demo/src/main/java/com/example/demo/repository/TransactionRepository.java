package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.Transaction;
import com.example.demo.entity.TransactionStatus;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    Optional<Transaction> findByPaymentId(String paymentId);
    Optional<Transaction> findByPayerId(String payerId);

    long countByStatus(TransactionStatus status);

    List<Transaction> findByUser_Id(Long userId);

    @Query("""
    SELECT t FROM Transaction t
    JOIN FETCH t.user
    JOIN FETCH t.property
    WHERE t.user.id = :userId
    ORDER BY t.createdAt DESC
    """)
    List<Transaction> findDetailedHistoryByUserId(@Param("userId") Long userId);

    List<Transaction> findByProperty_Id(Long propertyId);

    @Modifying
    @Query(value = "DELETE FROM transactions WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}

package com.example.demo.repository;

import com.example.demo.entity.Report;
import com.example.demo.entity.ReportStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {

    List<Report> findByProperty_Id(Long propertyId);

    long countByStatus(ReportStatus status);

    long countByProperty_IdAndReportedByRole(Long propertyId, String reportedByRole);

    @Modifying
    @Query(value = "DELETE FROM reports WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}

package com.example.demo.repository;

import com.example.demo.entity.User;
import com.example.demo.entity.Role;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // LOGIN SUPPORT 
    Optional<User> findByEmail(String email);

    //ROLE FIX 
    long countByRole(Role role);

    List<User> findByRole(Role role);

    List<User> findByRoleOrderByNameAsc(Role role);
}

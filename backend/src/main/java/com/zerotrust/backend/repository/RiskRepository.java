package com.zerotrust.backend.repository;

import com.zerotrust.backend.entity.Risk;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RiskRepository extends JpaRepository<Risk, Long> {
}
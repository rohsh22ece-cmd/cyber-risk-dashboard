package com.zerotrust.backend.service;

import com.zerotrust.backend.entity.Risk;
import com.zerotrust.backend.repository.RiskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RiskService {

    private final RiskRepository riskRepository;

    public RiskService(RiskRepository riskRepository) {
        this.riskRepository = riskRepository;
    }

    public List<Risk> getAllRisks() {
        return riskRepository.findAll();
    }

    public Risk saveRisk(Risk risk) {
        return riskRepository.save(risk);
    }

    public void deleteRisk(Long id) {
        riskRepository.deleteById(id);
    }
}
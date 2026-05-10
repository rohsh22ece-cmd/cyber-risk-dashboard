package com.zerotrust.backend;

import com.zerotrust.backend.entity.Risk;
import com.zerotrust.backend.repository.RiskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final RiskRepository repository;

    public DataLoader(RiskRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        if(repository.count() == 0) {

            repository.save(
                new Risk(
                    null,
                    "Server",
                    "High",
                    "Database attack risk"
                )
            );

            repository.save(
                new Risk(
                    null,
                    "Firewall",
                    "Medium",
                    "Configuration vulnerability"
                )
            );

            repository.save(
                new Risk(
                    null,
                    "Cloud Storage",
                    "Low",
                    "Backup exposure risk"
                )
            );
        }
    }
}
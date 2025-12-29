package com.architecture.pfaproject;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class PfaprojectApplication {

    public static void main(String[] args) {
        SpringApplication.run(PfaprojectApplication.class, args);
    }

}

package com.SwimcoachPlatform.coach.repository;

import com.SwimcoachPlatform.coach.entity.Availability;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AvailabilityRepository extends JpaRepository<Availability, Long> {

    // Metodo esistente: ricerca per coach e corso
    List<Availability> findByCoachIdAndCourseIdAndActiveTrue(
            Long coachId,
            Long courseId
    );

    // Nuovo metodo: ricerca per coach, corso e piscina
    List<Availability> findByCoachIdAndCourseIdAndPoolIdAndActiveTrue(
            Long coachId,
            Long courseId,
            Long poolId
    );
}

package com.SwimcoachPlatform.coach.service;

import com.SwimcoachPlatform.coach.dto.AvailabilityDTO;
import com.SwimcoachPlatform.coach.entity.Availability;
import com.SwimcoachPlatform.coach.entity.Coach;
import com.SwimcoachPlatform.coach.entity.Course;
import com.SwimcoachPlatform.coach.entity.Pool;
import com.SwimcoachPlatform.coach.repository.AvailabilityRepository;
import com.SwimcoachPlatform.coach.repository.CoachRepository;
import com.SwimcoachPlatform.coach.repository.CourseRepository;
import com.SwimcoachPlatform.coach.repository.PoolRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AvailabilityService {

    private final AvailabilityRepository availabilityRepository;
    private final CoachRepository coachRepository;
    private final CourseRepository courseRepository;
    private final PoolRepository poolRepository;

    @Autowired
    public AvailabilityService(
            AvailabilityRepository availabilityRepository,
            CoachRepository coachRepository,
            CourseRepository courseRepository,
            PoolRepository poolRepository
    ) {
        this.availabilityRepository = availabilityRepository;
        this.coachRepository = coachRepository;
        this.courseRepository = courseRepository;
        this.poolRepository = poolRepository;
    }

    public List<Availability> getAllAvailability() {
        return availabilityRepository.findAll();
    }

    public Availability getAvailabilityById(Long id) {
        return availabilityRepository.findById(id).orElse(null);
    }

    public Availability addAvailability(AvailabilityDTO dto) {

        Coach coach = coachRepository.findById(dto.getCoachId())
                .orElseThrow(() -> new RuntimeException("Coach not found"));

        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Pool pool = poolRepository.findById(dto.getPoolId())
                .orElseThrow(() -> new RuntimeException("Pool not found"));

        Availability availability = new Availability();

        availability.setCoach(coach);
        availability.setCourse(course);
        availability.setPool(pool);
        availability.setDayOfWeek(dto.getDayOfWeek());
        availability.setStartTime(dto.getStartTime());
        availability.setEndTime(dto.getEndTime());
        availability.setActive(dto.isActive());

        return availabilityRepository.save(availability);
    }

    public void deleteAvailability(Long id) {
        availabilityRepository.deleteById(id);
    }

    public List<Availability> getAvailabilityByCoachAndCourse(
            Long coachId,
            Long courseId
    ) {
        return availabilityRepository
                .findByCoachIdAndCourseIdAndActiveTrue(coachId, courseId);
    }

    public List<Availability> getAvailabilityByCoachCourseAndPool(
            Long coachId,
            Long courseId,
            Long poolId
    ) {
        return availabilityRepository
                .findByCoachIdAndCourseIdAndPoolIdAndActiveTrue(
                        coachId,
                        courseId,
                        poolId
                );
    }

    public Availability updateAvailability(Long id, AvailabilityDTO dto) {

        Availability existingAvailability = availabilityRepository
                .findById(id)
                .orElseThrow(() -> new RuntimeException("Availability not found"));

        Coach coach = coachRepository.findById(dto.getCoachId())
                .orElseThrow(() -> new RuntimeException("Coach not found"));

        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Pool pool = poolRepository.findById(dto.getPoolId())
                .orElseThrow(() -> new RuntimeException("Pool not found"));

        existingAvailability.setCoach(coach);
        existingAvailability.setCourse(course);
        existingAvailability.setPool(pool);

        existingAvailability.setDayOfWeek(dto.getDayOfWeek());
        existingAvailability.setStartTime(dto.getStartTime());
        existingAvailability.setEndTime(dto.getEndTime());
        existingAvailability.setActive(dto.isActive());

        return availabilityRepository.save(existingAvailability);
    }

}

package com.example.eventservice.service;



import com.example.eventservice.model.Attendee;
import com.example.eventservice.model.Event;
import com.example.eventservice.repository.AttendeeRepository;
import com.example.eventservice.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendeeService {

    private final AttendeeRepository attendeeRepository;
    private final EventRepository eventRepository;

    public AttendeeService(AttendeeRepository attendeeRepository, EventRepository eventRepository) {
        this.attendeeRepository = attendeeRepository;
        this.eventRepository = eventRepository;
    }

//    public Attendee registerAttendee(Long eventId, Attendee attendee){
//
//        Event event = eventRepository.findById(eventId)
//                .orElseThrow(() -> new RuntimeException("Event not found"));
//
//        attendee.setEvent(event);
//
//        return attendeeRepository.save(attendee);
//    }
public Attendee registerAttendee(Long eventId, Attendee attendee){

    Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new RuntimeException("Event not found"));

    // 🔥 DEBUG PRINT
    System.out.println("Incoming Attendee: " + attendee.getName() + " " + attendee.getEmail());

    // ✅ Ensure values are not null
    if(attendee.getName() == null || attendee.getEmail() == null){
        throw new RuntimeException("Name or Email is missing!");
    }

    attendee.setEvent(event);

    return attendeeRepository.save(attendee);
}

    public List<Attendee> getAttendeesByEvent(Long eventId){
        return attendeeRepository.findByEventId(eventId);
    }


    public List<Attendee> getAllAttendees(){
        return attendeeRepository.findAll();
    }
}

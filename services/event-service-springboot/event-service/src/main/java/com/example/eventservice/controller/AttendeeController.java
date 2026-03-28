package com.example.eventservice.controller;



import com.example.eventservice.model.Attendee;
import com.example.eventservice.service.AttendeeService;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;
//@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/attendees")
public class AttendeeController {

    private final AttendeeService service;

    public AttendeeController(AttendeeService service){
        this.service = service;
    }

    // Register for event
//    @PostMapping("/{eventId}")
//    public Attendee registerAttendee(
//            @PathVariable Long eventId,
//            @RequestBody Attendee attendee,
//            HttpServletRequest request){
//
//        String role = (String) request.getAttribute("role");
//
////        if(!"user".equals(role)){
////            throw new RuntimeException("Only users can register");
////        }
//
//        return service.registerAttendee(eventId,attendee);
//    }
@PostMapping("/{eventId}")
public Attendee registerAttendee(
        @PathVariable Long eventId,
        @RequestBody Attendee attendee,
        HttpServletRequest request){

    // ✅ Get email from token instead of frontend
    String role = (String) request.getAttribute("role");
    Object userId = request.getAttribute("userId");

    System.out.println("UserId from token: " + userId);

    return service.registerAttendee(eventId, attendee);
}

    // Get attendees of event
    @GetMapping("/{eventId}")
    public List<Attendee> getAttendees(@PathVariable Long eventId){
        return service.getAttendeesByEvent(eventId);
    }

    @GetMapping("/")
    public List<Attendee> getAllAttendees(){
        return service.getAllAttendees();
    }

//    @PostMapping("/{eventId}")
//    public Attendee registerAttendee(
//            @PathVariable Long eventId,
//            @RequestBody Attendee attendee // ✅ THIS MUST BE PRESENT
//    ){
//        return service.registerAttendee(eventId, attendee);
//    }
}
package com.example.eventservice.controller;

import com.example.eventservice.model.Event;
import com.example.eventservice.service.EventService;

import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;

//@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService service;

    public EventController(EventService service){
        this.service = service;
    }

    @PostMapping
    public Event createEvent(
            @RequestBody Event event,
            HttpServletRequest request){

        String role = (String) request.getAttribute("role");

//        if(!"admin".equals(role)){
//            throw new RuntimeException("Only admin can create event");
//        }

        return service.createEvent(event);
    }

    @GetMapping
    public List<Event> getAllEvents(){
        return service.getAllEvents();
    }

    @GetMapping("/{id}")
    public Event getEvent(@PathVariable Long id){
        return service.getEventById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteEvent(@PathVariable Long id){
        service.deleteEvent(id);
    }


}
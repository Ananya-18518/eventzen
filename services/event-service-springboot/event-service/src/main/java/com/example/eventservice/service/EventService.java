package com.example.eventservice.service;

import com.example.eventservice.model.Event;
import com.example.eventservice.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    private final EventRepository repository;

    public EventService(EventRepository repository){
        this.repository = repository;
    }

    public Event createEvent(Event event){
        return repository.save(event);
    }

    public List<Event> getAllEvents(){
        return repository.findAll();
    }

    public Event getEventById(Long id){
        return repository.findById(id).orElse(null);
    }

    public void deleteEvent(Long id){
        repository.deleteById(id);
    }

}
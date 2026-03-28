package com.example.eventservice.controller;

import com.example.eventservice.model.Event;
import com.example.eventservice.model.Vendor;
import com.example.eventservice.service.VendorService;

import org.springframework.web.bind.annotation.*;
import java.util.List;
//@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class VendorController {

    private final VendorService service;

    public VendorController(VendorService service){
        this.service = service;
    }

    // Add vendor
    @PostMapping("/vendors")
    public Vendor addVendor(@RequestBody Vendor vendor){
        return service.addVendor(vendor);
    }

    // View all vendors
    @GetMapping("/vendors")
    public List<Vendor> getAllVendors(){
        return service.getAllVendors();
    }

    // Assign vendor to event
    @PostMapping("/events/{eventId}/vendors/{vendorId}")
    public Event assignVendor(
            @PathVariable Long eventId,
            @PathVariable Long vendorId){

        return service.assignVendor(eventId,vendorId);
    }

    // Get vendors of event
    @GetMapping("/events/{eventId}/vendors")
    public List<Vendor> getVendors(@PathVariable Long eventId){
        return service.getVendorsByEvent(eventId);
    }

    @DeleteMapping("/vendors/{id}")
    public void deleteVendor(@PathVariable Long id){
        service.deleteVendor(id);
    }

    // UPDATE vendor
    @PutMapping("/vendors/{id}")
    public Vendor updateVendor(@PathVariable Long id, @RequestBody Vendor vendor){
        return service.updateVendor(id, vendor);
    }
}
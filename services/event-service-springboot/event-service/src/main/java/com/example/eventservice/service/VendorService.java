//package com.example.eventservice.service;
//
//import com.example.eventservice.model.Event;
//import com.example.eventservice.model.Vendor;
//import com.example.eventservice.repository.EventRepository;
//import com.example.eventservice.repository.VendorRepository;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//
//@Service
//public class VendorService {
//
//    private final VendorRepository vendorRepository;
//    private final EventRepository eventRepository;
//
//    public VendorService(VendorRepository vendorRepository, EventRepository eventRepository) {
//        this.vendorRepository = vendorRepository;
//        this.eventRepository = eventRepository;
//    }
//
//    // Add vendor
//    public Vendor addVendor(Vendor vendor){
//        return vendorRepository.save(vendor);
//    }
//
//    // Get all vendors
//    public List<Vendor> getAllVendors(){
//        return vendorRepository.findAll();
//    }
//
//    // Assign vendor to event
//    public Event assignVendor(Long eventId, Long vendorId){
//
//        Event event = eventRepository.findById(eventId)
//                .orElseThrow(() -> new RuntimeException("Event not found"));
//
//        Vendor vendor = vendorRepository.findById(vendorId)
//                .orElseThrow(() -> new RuntimeException("Vendor not found"));
//
//        event.getVendors().add(vendor);
//
//        return eventRepository.save(event);
//    }
//
//    // Get vendors of event
//    public List<Vendor> getVendorsByEvent(Long eventId){
//
//        Event event = eventRepository.findById(eventId)
//                .orElseThrow(() -> new RuntimeException("Event not found"));
//
//        return event.getVendors();
//    }
//
//}

package com.example.eventservice.service;

import com.example.eventservice.model.Event;
import com.example.eventservice.model.Vendor;
import com.example.eventservice.repository.EventRepository;
import com.example.eventservice.repository.VendorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;
    private final EventRepository eventRepository;

    public VendorService(VendorRepository vendorRepository, EventRepository eventRepository) {
        this.vendorRepository = vendorRepository;
        this.eventRepository = eventRepository;
    }

    // ✅ Add vendor
    public Vendor addVendor(Vendor vendor){
        return vendorRepository.save(vendor);
    }

    // ✅ Get all vendors
    public List<Vendor> getAllVendors(){
        return vendorRepository.findAll();
    }

    // ✅ DELETE vendor
    public void deleteVendor(Long id){
        if(!vendorRepository.existsById(id)){
            throw new RuntimeException("Vendor not found");
        }
        vendorRepository.deleteById(id);
    }

    // ✅ UPDATE vendor
    public Vendor updateVendor(Long id, Vendor vendor){

        Vendor existing = vendorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        // 👉 fields update karo (apne Vendor model ke hisaab se)
        existing.setName(vendor.getName());
        existing.setServiceType(vendor.getServiceType());

        return vendorRepository.save(existing);
    }

    // ✅ Assign vendor to event
    public Event assignVendor(Long eventId, Long vendorId){

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        event.getVendors().add(vendor);

        return eventRepository.save(event);
    }

    // ✅ Get vendors of event
    public List<Vendor> getVendorsByEvent(Long eventId){

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        return event.getVendors();
    }
}
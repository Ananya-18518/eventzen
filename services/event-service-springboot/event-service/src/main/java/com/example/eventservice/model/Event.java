//package com.example.eventservice.model;
//
//import jakarta.persistence.*;
//import lombok.*;
//
//import java.time.LocalDate;
//import java.util.List;
//
//@Entity
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//public class Event {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String title;
//
//    private String description;
//
//    private String location;
//
//    private LocalDate date;
//
//    private Double budget;
//
//    private String organizer;
//
//    @OneToMany(mappedBy = "event", cascade = CascadeType.ALL)
//    private List<Attendee> attendees;
//
//    @ManyToMany
//    @JoinTable(
//            name = "event_vendors",
//            joinColumns = @JoinColumn(name = "event_id"),
//            inverseJoinColumns = @JoinColumn(name = "vendor_id")
//    )
//    private List<Vendor> vendors;
//
//}

package com.example.eventservice.model;

import com.fasterxml.jackson.annotation.JsonIgnore; // ✅ ADD THIS
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String description;

    private String location;

    private LocalDate date;

    private Double budget;


    private String organizer;

    // ✅ IMPORTANT FIX (add @JsonIgnore here)
    @OneToMany(mappedBy = "event", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Attendee> attendees;

    @ManyToMany
    @JoinTable(
            name = "event_vendors",
            joinColumns = @JoinColumn(name = "event_id"),
            inverseJoinColumns = @JoinColumn(name = "vendor_id")
    )
    private List<Vendor> vendors;
}
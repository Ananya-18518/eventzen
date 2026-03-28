//package com.example.eventservice.model;
//import com.fasterxml.jackson.annotation.JsonIgnore;
//import jakarta.persistence.*;
//import lombok.*;
//
//@Entity
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//public class Attendee {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String name;
//
//    private String email;
//
////    @ManyToOne
////    @JoinColumn(name = "event_id")
////    private Event event;
//@ManyToOne
//@JoinColumn(name = "event_id")
//@JsonIgnore
//private Event event;
//}

package com.example.eventservice.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
//@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Attendee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String email;

    // ✅ REMOVE @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "event_id")
    private Event event;
}
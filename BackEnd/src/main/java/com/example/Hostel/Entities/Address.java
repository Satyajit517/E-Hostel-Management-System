package com.example.Hostel.Entities;

import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Embeddable
public class Address {
    private String HouseNo;
    private String city;
    private String state;
    private String pipCode;
}

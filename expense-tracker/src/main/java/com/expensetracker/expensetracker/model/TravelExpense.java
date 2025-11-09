package com.expensetracker.expensetracker.model;


import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Setter
@Getter
@Entity
public class TravelExpense extends Expense {

    private String destination;

    public TravelExpense() {}

    public TravelExpense(double amount, String description, LocalDate date, String destination) {
        super(amount, "Travel", description, date);
        this.destination = destination;
    }


    public String getDetails() {
        return super.getDetails() + " | Destination: " + destination;
    }

}

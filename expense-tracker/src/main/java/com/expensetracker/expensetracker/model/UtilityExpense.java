package com.expensetracker.expensetracker.model;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Setter
@Getter
@Entity
public class UtilityExpense extends Expense {

    private String provider;

    public UtilityExpense() {}

    public UtilityExpense(double amount, String description, LocalDate date, String provider) {
        super(amount, "Utility", description, date);
        this.provider = provider;
    }

    @Override
    public String getDetails() {
        return super.getDetails() + " | Provider: " + provider;
    }
}

package com.expensetracker.expensetracker.model;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Setter
@Getter
@Entity
public class FoodExpense extends Expense {

    private String restaurant;

    public FoodExpense() {}

    public FoodExpense(double amount, String description, LocalDate date, String restaurantName) {
        super(amount, "Food", description, date);
        this.restaurant = restaurantName;
    }

    @Override
    public String getDetails() {
        return super.getDetails() + " | Restaurant: " + restaurant;
    }
}

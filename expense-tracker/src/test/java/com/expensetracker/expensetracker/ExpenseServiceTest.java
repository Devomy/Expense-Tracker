package com.expensetracker.expensetracker;

import com.expensetracker.expensetracker.model.Expense;
import com.expensetracker.expensetracker.repository.ExpenseRepository;
import com.expensetracker.expensetracker.service.ExpenseService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class ExpenseServiceTest {

    @Mock
    private ExpenseRepository expenseRepository;

    @InjectMocks
    private ExpenseService expenseService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetAllExpenses() {
        Expense e1 = new Expense();
        e1.setId(1L);
        e1.setDescription("Coffee");
        e1.setAmount(5.0);

        Expense e2 = new Expense();
        e2.setId(2L);
        e2.setDescription("Lunch");
        e2.setAmount(10.0);

        when(expenseRepository.findAll()).thenReturn(Arrays.asList(e1, e2));

        List<Expense> expenses = expenseService.getAllExpenses();
        assertEquals(2, expenses.size());
        verify(expenseRepository, times(1)).findAll();
    }

    @Test
    void testAddExpense() {
        Expense expense = new Expense();
        expense.setDescription("Groceries");
        expense.setAmount(20.0);

        when(expenseRepository.save(any(Expense.class))).thenReturn(expense);

        Expense result = expenseService.addExpense(expense);
        assertEquals("Groceries", result.getDescription());
        verify(expenseRepository, times(1)).save(expense);
    }
}
